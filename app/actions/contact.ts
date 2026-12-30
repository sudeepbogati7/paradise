"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { sendMail, emailLayout, adminEmail, escapeHtml } from "@/lib/mail";

export type ContactState = { ok?: boolean; error?: string } | undefined;

/**
 * Contact-page enquiry (multi-step form). Saves to the DB and emails the admin
 * (best-effort). No account needed.
 */
export async function submitContact(_state: ContactState, formData: FormData): Promise<ContactState> {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const trek = String(formData.get("trek") ?? "").trim();
  const preferredMonth = String(formData.get("month") ?? "").trim();
  const groupSize = Math.max(1, parseInt(String(formData.get("group") ?? "1"), 10) || 1);
  const details: [string, string][] = [
    ["Destination", "destination"],
    ["Kind of trip", "style"],
    ["Trip length", "duration"],
    ["Budget per person", "budget"],
    ["Phone / WhatsApp", "phone"],
    ["Country", "country"],
    ["Prefers contact by", "contactBy"],
  ].map(([title, key]) => [title, String(formData.get(key) ?? "").trim().slice(0, 120) || "—"]);
  const message = String(formData.get("message") ?? "").trim().slice(0, 2000);

  if (!name) return { error: "Please enter your name." };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { error: "Please enter a valid email address." };

  const session = await auth();
  // Resolve a referenced expedition by slug when the picker sent one.
  const exp =
    trek && trek !== "mountaineering"
      ? await prisma.expedition.findUnique({ where: { slug: trek }, select: { id: true, name: true } })
      : null;
  const trekLabel = exp?.name ?? (trek === "mountaineering" ? "Mountaineering / a specific peak" : "Not sure yet / bespoke");

  await prisma.contactMessage.create({
    data: {
      userId: session?.user?.id ?? null,
      expeditionId: exp?.id ?? null,
      name,
      email,
      trek: trek || null,
      preferredMonth: preferredMonth || null,
      groupSize,
      // Everything without its own column is kept readable at the top of the message.
      message: [...details.map(([k, v]) => `${k}: ${v}`), ...(message ? ["", message] : [])].join("\n"),
      status: "NEW",
    },
  });

  // Notify the admin (best-effort — never blocks the enquiry).
  const rows = [
    ["Name", name],
    ["Email", email],
    ["Trek", trekLabel],
    ...details,
    ["Preferred month", preferredMonth || "Flexible"],
    ["Group size", String(groupSize)],
  ]
    .map(
      ([k, v]) =>
        `<tr><td style="padding:4px 12px 4px 0;color:#6b7a85;font-size:13px">${k}</td><td style="padding:4px 0;font-size:13px"><strong>${escapeHtml(v)}</strong></td></tr>`,
    )
    .join("");

  await sendMail({
    to: adminEmail(),
    replyTo: email,
    subject: `New enquiry from ${name} — Paradise Adventure`,
    html: emailLayout(
      "New contact enquiry",
      `<table style="border-collapse:collapse">${rows}</table>
       ${message ? `<p style="margin-top:16px;font-size:13px;color:#43515c"><strong>Message</strong><br/>${escapeHtml(message).replace(/\n/g, "<br/>")}</p>` : ""}
       <p style="margin-top:16px;font-size:12px;color:#6b7a85">Manage this in the admin panel → Enquiries.</p>`,
    ),
  });

  revalidatePath("/admin/enquiries");
  return { ok: true };
}

/* ----------------------------------------------------------------- */
/*  Admin — manage contact enquiries                                 */
/* ----------------------------------------------------------------- */

async function assertAdmin() {
  const session = await auth();
  if (!session?.user || session.user.role !== "ADMIN") throw new Error("Not authorized");
  return session.user;
}

/** Admin: change an enquiry's status. */
export async function setContactStatus(
  id: string,
  status: "NEW" | "READ" | "REPLIED" | "ARCHIVED",
): Promise<void> {
  await assertAdmin();
  await prisma.contactMessage.update({ where: { id }, data: { status } });
  revalidatePath("/admin/enquiries");
}

/** Admin: delete an enquiry. */
export async function deleteContact(id: string): Promise<void> {
  await assertAdmin();
  await prisma.contactMessage.delete({ where: { id } });
  revalidatePath("/admin/enquiries");
}
