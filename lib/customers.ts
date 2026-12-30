import "server-only";
import { prisma } from "@/lib/prisma";

/**
 * Find or create the customer record a guest booking hangs off. These records
 * have no password and can never sign in — only admins can.
 */
export async function ensureCustomer({ email, name }: { email: string; name: string }): Promise<string> {
  const normalized = email.trim().toLowerCase();
  const existing = await prisma.user.findFirst({
    where: { email: { equals: normalized, mode: "insensitive" } },
    select: { id: true },
  });
  if (existing) return existing.id;

  const created = await prisma.user.upsert({
    where: { email: normalized },
    update: {},
    create: { email: normalized, name },
    select: { id: true },
  });
  return created.id;
}
