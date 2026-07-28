"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { privateRequestSchema } from "@/lib/validation";
import { sendMail, emailLayout, adminEmail } from "@/lib/mail";

export type RequestState = { ok?: boolean; error?: string } | undefined;

/**
 * Submit a private / custom trek request. Saves to the DB and emails the admin
 * (and a confirmation to the requester). Requires the user to be signed in —
 * the booking UI gates this behind login, and this is the server-side guard.
 */
export async function submitPrivateRequest(_state: RequestState, formData: FormData): Promise<RequestState> {
  const session = await auth();
  if (!session?.user?.id) {
    return { error: "Please log in to send a request." };
  }

  const parsed = privateRequestSchema.safeParse({
    slug: formData.get("slug") || "",
    name: formData.get("name"),
    email: formData.get("email"),
    phone: formData.get("phone") || "",
    preferredDate: formData.get("preferredDate") || "",
    groupSize: formData.get("groupSize") || 1,
    budgetUSD: formData.get("budgetUSD") || undefined,
    message: formData.get("message"),
    agree: formData.get("agree"),
  });
  if (!parsed.success) {
    const first = Object.values(parsed.error.flatten().fieldErrors)[0]?.[0];
    return { error: first ?? "Please check the form." };
  }

  const { slug, name, email, phone, preferredDate, groupSize, budgetUSD, message } = parsed.data;

  const exp = slug
    ? await prisma.expedition.findUnique({ where: { slug }, select: { id: true, name: true } })
    : null;

  await prisma.privateTrekRequest.create({
    data: {
      userId: session?.user?.id ?? null,
      expeditionId: exp?.id ?? null,
      name,
      email,
      phone: phone || null,
      preferredDate: preferredDate || null,
      groupSize,
      budgetUSD: budgetUSD ?? null,
      message,
      status: "NEW",
    },
  });

  // Notify the admin (best-effort — never blocks the request).
  const rows = [
    ["Trek", exp?.name ?? "Not specified"],
    ["Name", name],
    ["Email", email],
    ["Phone / WhatsApp", phone || "—"],
    ["Preferred date", preferredDate || "Flexible"],
    ["Group size", String(groupSize)],
    ["Budget / person", budgetUSD ? `$${budgetUSD.toLocaleString("en-US")}` : "—"],
  ]
    .map(
      ([k, v]) =>
        `<tr><td style="padding:4px 12px 4px 0;color:#6b7a85;font-size:13px">${k}</td><td style="padding:4px 0;font-size:13px"><strong>${v}</strong></td></tr>`,
    )
    .join("");

  await sendMail({
    to: adminEmail(),
    replyTo: email,
    subject: `New private trek request — ${exp?.name ?? name}`,
    html: emailLayout(
      "New private trek request",
      `<table style="border-collapse:collapse">${rows}</table>
       <p style="margin-top:16px;font-size:13px;color:#43515c"><strong>Message</strong><br/>${message.replace(/\n/g, "<br/>")}</p>
       <p style="margin-top:16px;font-size:12px;color:#6b7a85">Manage this in the admin panel → Requests.</p>`,
    ),
  });

  // Confirmation to the requester (best-effort).
  await sendMail({
    to: email,
    subject: "We've received your trek request — Paradise Adventure",
    html: emailLayout(
      `Thanks, ${name.split(" ")[0]}!`,
      `<p style="font-size:14px;color:#43515c;line-height:1.6">We've received your ${
        exp ? `<strong>${exp.name}</strong> ` : ""
      }private trek request and a member of our team will be in touch shortly to shape an itinerary around you.</p>
       <p style="font-size:13px;color:#6b7a85;margin-top:16px">— The Paradise Adventure team</p>`,
    ),
  });

  revalidatePath("/admin/requests");
  return { ok: true };
}

/* ----------------------------------------------------------------- */
/*  Admin — manage private trek requests                             */
/* ----------------------------------------------------------------- */

async function assertAdmin() {
  const session = await auth();
  if (!session?.user || session.user.role !== "ADMIN") throw new Error("Not authorized");
  return session.user;
}

/** Admin: change a request's status. */
export async function setRequestStatus(
  id: string,
  status: "NEW" | "IN_PROGRESS" | "CONVERTED" | "CLOSED",
): Promise<void> {
  await assertAdmin();
  await prisma.privateTrekRequest.update({ where: { id }, data: { status } });
  revalidatePath("/admin/requests");
}

/** Admin: delete a request. */
export async function deleteRequest(id: string): Promise<void> {
  await assertAdmin();
  await prisma.privateTrekRequest.delete({ where: { id } });
  revalidatePath("/admin/requests");
}

/**
 * Admin: convert a request into a PENDING booking. Requires the request to
 * reference a trek and a user account (matched by the request's userId, else by
 * the request email). The booking is priced at the trek price × group size.
 */
export async function convertRequestToBooking(id: string): Promise<{ ok: boolean; error?: string }> {
  await assertAdmin();

  const req = await prisma.privateTrekRequest.findUnique({ where: { id } });
  if (!req) return { ok: false, error: "Request not found." };
  if (req.status === "CONVERTED" || req.bookingId) return { ok: false, error: "This request is already converted." };

  // resolve the expedition
  if (!req.expeditionId) {
    return { ok: false, error: "This request isn't linked to a trek, so it can't be auto-converted. Handle it manually." };
  }
  const exp = await prisma.expedition.findUnique({ where: { id: req.expeditionId }, select: { id: true, priceUSD: true, slug: true } });
  if (!exp) return { ok: false, error: "The requested trek no longer exists." };

  // resolve the user (linked, else by email)
  let userId = req.userId ?? null;
  if (!userId) {
    const user = await prisma.user.findUnique({ where: { email: req.email }, select: { id: true } });
    userId = user?.id ?? null;
  }
  if (!userId) {
    return { ok: false, error: "No account matches this requester's email — ask them to register first, then convert." };
  }

  const travellers = Math.max(1, req.groupSize);
  const booking = await prisma.booking.create({
    data: {
      userId,
      expeditionId: exp.id,
      travellers,
      departureDate: req.preferredDate || "To be confirmed",
      totalUSD: exp.priceUSD * travellers,
      status: "PENDING",
      note: `Converted from private request #${req.id}. ${req.message}`.slice(0, 500),
    },
    select: { id: true },
  });

  await prisma.privateTrekRequest.update({
    where: { id },
    data: { status: "CONVERTED", bookingId: booking.id, userId },
  });

  revalidatePath("/admin/requests");
  revalidatePath("/admin/bookings");
  return { ok: true };
}
