import "server-only";
import nodemailer from "nodemailer";

/**
 * Custom SMTP mailer. Configure via env:
 *   SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_FROM (optional), SMTP_SECURE ("true"/"false")
 *   ADMIN_EMAIL  — where admin notifications go (falls back to SMTP_USER)
 *
 * If SMTP isn't configured the helpers no-op gracefully (log + return false) so
 * the app keeps working locally / before creds are added — nothing throws.
 */

const host = process.env.SMTP_HOST;
const port = Number(process.env.SMTP_PORT ?? 587);
const user = process.env.SMTP_USER;
const pass = process.env.SMTP_PASS;
const secure = process.env.SMTP_SECURE === "true" || port === 465;

export const mailConfigured = Boolean(host && user && pass);

let transporter: nodemailer.Transporter | null = null;
function getTransporter() {
  if (!mailConfigured) return null;
  if (!transporter) {
    transporter = nodemailer.createTransport({ host, port, secure, auth: { user: user!, pass: pass! } });
  }
  return transporter;
}

const fromAddress = () => process.env.SMTP_FROM || user || "no-reply@paradiseadventurenepal.com";
export const adminEmail = () => process.env.ADMIN_EMAIL || user || "";

export type MailInput = {
  to: string;
  subject: string;
  html: string;
  text?: string;
  replyTo?: string;
};

/** Send an email. Returns true if sent, false if SMTP isn't configured or it fails. */
export async function sendMail({ to, subject, html, text, replyTo }: MailInput): Promise<boolean> {
  const tx = getTransporter();
  if (!tx || !to) {
    console.warn(`[mail] SMTP not configured — skipping email "${subject}" to ${to || "(no recipient)"}`);
    return false;
  }
  try {
    await tx.sendMail({
      from: `Paradise Adventure <${fromAddress()}>`,
      to,
      subject,
      html,
      text: text ?? html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim(),
      replyTo,
    });
    return true;
  } catch (e) {
    console.error("[mail] send failed:", e instanceof Error ? e.message : e);
    return false;
  }
}

/** Escape visitor-supplied text before placing it in an email's HTML. */
export function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
}

/** Minimal branded HTML wrapper for transactional emails. */
export function emailLayout(title: string, bodyHtml: string): string {
  return `
  <div style="font-family:Arial,Helvetica,sans-serif;max-width:560px;margin:0 auto;color:#1a1a18">
    <div style="background:#1a1a18;color:#fff;padding:20px 24px;border-radius:12px 12px 0 0">
      <div style="font-weight:800;letter-spacing:.02em">Paradise Adventure</div>
      <div style="font-size:12px;color:#9db3c4;margin-top:2px">Luxury Himalayan Journeys · Nepal</div>
    </div>
    <div style="border:1px solid #d9e2e8;border-top:none;border-radius:0 0 12px 12px;padding:24px">
      <h1 style="font-size:18px;margin:0 0 12px">${title}</h1>
      ${bodyHtml}
    </div>
  </div>`;
}
