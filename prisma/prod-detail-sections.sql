-- ============================================================================
--  HUX EXPED — add the rich detail-page columns to production.
--  Paste into Neon → SQL Editor → Run. Idempotent & safe to run once.
--  These columns power the Approach, Permits, Safety and "When to go" sections.
--  Without them the treks query errors and the treks go empty (as before), so
--  run this before deploying the code that reads them.
-- ============================================================================

ALTER TABLE "Expedition" ADD COLUMN IF NOT EXISTS "approach" TEXT[] DEFAULT ARRAY[]::TEXT[];
ALTER TABLE "Expedition" ADD COLUMN IF NOT EXISTS "permits" JSONB;
ALTER TABLE "Expedition" ADD COLUMN IF NOT EXISTS "safety" JSONB;
ALTER TABLE "Expedition" ADD COLUMN IF NOT EXISTS "seasons" JSONB;

-- Record the migration as applied (keeps prisma migrate deploy consistent).
INSERT INTO "_prisma_migrations" (id, checksum, migration_name, finished_at, applied_steps_count)
VALUES (gen_random_uuid()::text, '', '20260706160529_expedition_detail_sections', now(), 1)
ON CONFLICT DO NOTHING;
