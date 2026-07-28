-- ============================================================================
-- Paradise Adventure — add the `luxury` flag + mark the 3 luxury EBC treks.
-- Run this in the Neon SQL Editor (or psql) against the SAME database your app
-- uses (DATABASE_URL / the one shown in the dev-server logs).
--
-- Idempotent: safe to run more than once.
-- ============================================================================

-- 1) Add the column the app queries (getLuxuryTreks → WHERE luxury = true).
--    IF NOT EXISTS keeps this safe if a partial migration already added it.
ALTER TABLE "Expedition"
  ADD COLUMN IF NOT EXISTS "luxury" BOOLEAN NOT NULL DEFAULT false;

-- 2) Flag the three luxury treks shown on the landing page (EBCOptions).
--    Only affects rows that already exist; missing slugs are simply skipped.
UPDATE "Expedition"
SET "luxury" = true
WHERE "slug" IN (
  'everest-base-camp-luxury',
  'everest-base-camp-heli-return',
  'everest-base-camp-classic-luxury'
);

-- 3) (Optional) If those three treks were never seeded into THIS database,
--    run `npm run db:seed` after applying this file so the rows get created
--    with luxury = true. The UPDATE above then becomes a no-op.

-- 4) Verify — should return 3 rows.
SELECT "slug", "name", "luxury"
FROM "Expedition"
WHERE "luxury" = true
ORDER BY "priceUSD";
