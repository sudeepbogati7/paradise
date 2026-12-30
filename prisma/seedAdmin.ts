/** Create the admin, or reset its password to ADMIN_PASSWORD: `npm run db:seed:admin`. */
import { PrismaClient } from "@prisma/client";
import { ensureAdmin } from "./admin";

const prisma = new PrismaClient();

ensureAdmin(prisma, { resetPassword: true })
  .catch((e) => {
    console.error(e instanceof Error ? e.message : e);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
