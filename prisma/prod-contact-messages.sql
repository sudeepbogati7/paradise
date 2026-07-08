-- ============================================================================
--  HUX EXPED — add the ContactMessage table to production.
--  Paste into Neon → SQL Editor → Run. Idempotent & safe to run once.
--  Backs the homepage contact form (admin panel → Enquiries).
--  Run this BEFORE deploying the code that reads/writes it.
-- ============================================================================

-- Enum (guarded — CREATE TYPE has no IF NOT EXISTS).
DO $$
BEGIN
  CREATE TYPE "ContactStatus" AS ENUM ('NEW', 'READ', 'REPLIED', 'ARCHIVED');
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;

CREATE TABLE IF NOT EXISTS "ContactMessage" (
    "id" TEXT NOT NULL,
    "userId" TEXT,
    "expeditionId" TEXT,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "trek" TEXT,
    "preferredMonth" TEXT,
    "groupSize" INTEGER NOT NULL DEFAULT 1,
    "message" TEXT NOT NULL,
    "status" "ContactStatus" NOT NULL DEFAULT 'NEW',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "ContactMessage_pkey" PRIMARY KEY ("id")
);

CREATE INDEX IF NOT EXISTS "ContactMessage_status_idx" ON "ContactMessage"("status");

-- Record the migration as applied (keeps prisma migrate deploy consistent).
INSERT INTO "_prisma_migrations" (id, checksum, migration_name, finished_at, applied_steps_count)
VALUES (gen_random_uuid()::text, '', '20260706170958_contact_messages', now(), 1)
ON CONFLICT DO NOTHING;
