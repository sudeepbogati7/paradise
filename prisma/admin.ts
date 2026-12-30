import type { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const MIN_LENGTH = 14;

/**
 * Create the portal admin from ADMIN_EMAIL / ADMIN_PASSWORD. An existing
 * account is promoted; its password only changes when `resetPassword` is set.
 */
export async function ensureAdmin(prisma: PrismaClient, { resetPassword = false } = {}) {
  const email = (process.env.ADMIN_EMAIL ?? "admin@paradiseadventurenepal.com").toLowerCase();
  const password = process.env.ADMIN_PASSWORD ?? "";
  if (password.length < MIN_LENGTH) {
    throw new Error(`Set ADMIN_PASSWORD (${MIN_LENGTH}+ characters) in .env before seeding the admin.`);
  }

  const passwordHash = await bcrypt.hash(password, 12);
  const existing = await prisma.user.findUnique({ where: { email }, select: { passwordHash: true } });
  const setPassword = resetPassword || !existing?.passwordHash;

  await prisma.user.upsert({
    where: { email },
    update: { role: "ADMIN", ...(setPassword ? { passwordHash } : {}) },
    create: { name: "Paradise Admin", email, passwordHash, role: "ADMIN" },
  });

  console.log(`Admin ready: ${email} (password ${setPassword ? "set from ADMIN_PASSWORD" : "left unchanged"}).`);
}
