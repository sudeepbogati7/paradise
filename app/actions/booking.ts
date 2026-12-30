"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { getStripe, stripeEnabled } from "@/lib/stripe";
import { bookingSchema } from "@/lib/validation";
import { bookingQuery, verifyBookingToken } from "@/lib/bookingAccess";
import { ensureCustomer } from "@/lib/customers";
import { sendMail, emailLayout, adminEmail, escapeHtml } from "@/lib/mail";

export type BookingState =
  | {
      error?: string;
      // echoed back so the form re-populates after a failed submit
      values?: { name: string; email: string; phone: string; country: string; note: string };
    }
  | undefined;

const appUrl = () => process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

/**
 * Create a booking (status PENDING) from the guest's contact details — no
 * account needed. Redirects to the payment step with a signed link.
 */
export async function createBooking(_state: BookingState, formData: FormData): Promise<BookingState> {
  const text = (key: string) => String(formData.get(key) ?? "");
  const values = {
    name: text("name"),
    email: text("email"),
    phone: text("phone"),
    country: text("country"),
    note: text("note"),
  };

  if (formData.get("agree") !== "on") {
    return { error: "Please accept the Terms & Conditions to continue.", values };
  }

  const parsed = bookingSchema.safeParse({
    ...values,
    slug: formData.get("slug"),
    travellers: formData.get("travellers"),
    departureDate: formData.get("departureDate"),
    note: values.note || undefined,
  });
  if (!parsed.success) {
    const first = Object.values(parsed.error.flatten().fieldErrors)[0]?.[0];
    return { error: first ?? "Please check your booking details.", values };
  }

  const { slug, name, email, phone, country, travellers, departureDate, note } = parsed.data;

  const exp = await prisma.expedition.findFirst({
    where: { slug, published: true },
    select: { id: true, name: true, priceUSD: true },
  });
  if (!exp) return { error: "That expedition is no longer available.", values };

  const totalUSD = exp.priceUSD * travellers;
  const booking = await prisma.booking.create({
    data: {
      userId: await ensureCustomer({ email, name }),
      expeditionId: exp.id,
      travellers,
      departureDate,
      totalUSD,
      status: "PENDING",
      // The contact details belong to this booking, not to the customer record,
      // which may already exist under another name.
      note: [`Name: ${name}`, `Phone: ${phone}`, `Country: ${country}`, ...(note ? ["", note] : [])].join("\n"),
    },
    select: { id: true },
  });

  const payPath = `/book/${slug}/pay?${bookingQuery(booking.id)}`;

  // With no account to return to, the emailed link is the guest's way back.
  // Best-effort: a mail failure never blocks the booking.
  const rows: [string, string][] = [
    ["Trip", exp.name],
    ["Departure", departureDate],
    ["Travellers", String(travellers)],
    ["Total", `USD ${totalUSD.toLocaleString("en-US")}`],
    ["Name", name],
    ["Email", email],
    ["Phone / WhatsApp", phone],
    ["Country", country],
    ["Note", note || "—"],
  ];
  const table = `<table style="border-collapse:collapse">${rows
    .map(
      ([k, v]) =>
        `<tr><td style="padding:4px 12px 4px 0;color:#6b7a85;font-size:13px">${k}</td><td style="padding:4px 0;font-size:13px"><strong>${escapeHtml(v)}</strong></td></tr>`,
    )
    .join("")}</table>`;
  await Promise.all([
    sendMail({
      to: adminEmail(),
      replyTo: email,
      subject: `New booking — ${exp.name}`,
      html: emailLayout("New booking", `${table}<p style="margin-top:16px;font-size:12px;color:#6b7a85">Manage this in the admin panel → Bookings.</p>`),
    }),
    sendMail({
      to: email,
      subject: `Your ${exp.name} booking — Paradise Adventure`,
      html: emailLayout(
        "We've reserved your spot",
        `${table}<p style="margin-top:16px;font-size:14px"><a href="${appUrl()}${payPath}">Complete your payment</a> to confirm the booking. Keep this email — the link is how you get back to your booking.</p>`,
      ),
    }),
  ]);

  revalidatePath("/admin/bookings");
  redirect(payPath);
}

/**
 * Start a Stripe Checkout Session for a booking. Sets the method + session id,
 * then redirects to Stripe. Returns an error string on failure.
 */
export async function startStripeCheckout(bookingId: string, token: string): Promise<{ error: string } | void> {
  if (!verifyBookingToken(bookingId, token)) return { error: "Booking not found." };
  if (!stripeEnabled) return { error: "Card payments aren't configured yet. Please use bank transfer." };

  const booking = await prisma.booking.findUnique({
    where: { id: bookingId },
    select: {
      status: true,
      totalUSD: true,
      user: { select: { email: true } },
      expedition: { select: { name: true, slug: true, image: true } },
    },
  });
  if (!booking) return { error: "Booking not found." };
  if (booking.status === "CONFIRMED") return { error: "This booking is already paid." };
  if (booking.status === "CANCELLED") return { error: "This booking was cancelled." };

  const base = appUrl();
  const query = bookingQuery(bookingId);
  const stripe = getStripe();
  const checkout = await stripe.checkout.sessions.create({
    mode: "payment",
    line_items: [
      {
        quantity: 1,
        price_data: {
          currency: "usd",
          unit_amount: booking.totalUSD * 100,
          product_data: {
            name: `${booking.expedition.name} — Paradise Adventure`,
            images: booking.expedition.image?.startsWith("http") ? [booking.expedition.image] : undefined,
          },
        },
      },
    ],
    metadata: { bookingId },
    customer_email: booking.user.email,
    success_url: `${base}/book/${booking.expedition.slug}/success?${query}`,
    cancel_url: `${base}/book/${booking.expedition.slug}/pay?${query}&canceled=1`,
  });

  await prisma.booking.update({
    where: { id: bookingId },
    data: { paymentMethod: "STRIPE", stripeSessionId: checkout.id },
  });

  if (!checkout.url) return { error: "Could not start checkout. Please try again." };
  redirect(checkout.url);
}

/**
 * Submit a bank-transfer proof. Moves the booking to AWAITING_VERIFICATION for
 * an admin to review.
 */
export async function submitBankTransfer(
  bookingId: string,
  token: string,
  proofUrl: string,
): Promise<{ error: string } | void> {
  if (!verifyBookingToken(bookingId, token)) return { error: "Booking not found." };
  // Admins open this link, so only accept files our own uploader produced.
  if (!/^\/uploads\/proofs\/[\w-]+\.\w+$/.test(proofUrl)) return { error: "Please upload your payment proof first." };

  const booking = await prisma.booking.findUnique({
    where: { id: bookingId },
    select: { status: true },
  });
  if (!booking) return { error: "Booking not found." };
  if (booking.status === "CONFIRMED") return { error: "This booking is already paid." };
  if (booking.status === "CANCELLED") return { error: "This booking was cancelled." };

  await prisma.booking.update({
    where: { id: bookingId },
    data: { paymentMethod: "BANK_TRANSFER", paymentProof: proofUrl, status: "AWAITING_VERIFICATION" },
  });
  revalidatePath("/admin/bookings");
}

/** Cancel a booking the user owns. */
export async function cancelBooking(bookingId: string): Promise<void> {
  const session = await auth();
  if (!session?.user) return;

  const booking = await prisma.booking.findUnique({
    where: { id: bookingId },
    select: { userId: true, status: true },
  });
  if (!booking || booking.userId !== session.user.id) return;
  // Don't let users cancel an already-paid booking from the account page.
  if (booking.status === "CONFIRMED") return;

  await prisma.booking.update({
    where: { id: bookingId },
    data: { status: "CANCELLED" },
  });
  revalidatePath("/account/bookings");
}
