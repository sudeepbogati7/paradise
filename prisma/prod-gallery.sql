-- ============================================================================
--  HUX EXPED — gallery: create table + seed images in production.
--  Paste into Neon SQL Editor and Run. Idempotent & safe to run once.
-- ============================================================================

-- 1. Table (from the gallery_images migration)
CREATE TABLE IF NOT EXISTS "GalleryImage" (
    "id" TEXT NOT NULL,
    "src" TEXT NOT NULL,
    "alt" TEXT NOT NULL DEFAULT '',
    "tall" BOOLEAN NOT NULL DEFAULT false,
    "order" INTEGER NOT NULL DEFAULT 0,
    "published" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "GalleryImage_pkey" PRIMARY KEY ("id")
);
CREATE INDEX IF NOT EXISTS "GalleryImage_published_idx" ON "GalleryImage"("published");

-- 2. Seed images ONLY if the table is currently empty (avoids duplicates).
INSERT INTO "GalleryImage" (id, src, alt, tall, "order", published, "createdAt", "updatedAt")
SELECT * FROM (VALUES
  (gen_random_uuid()::text, '/gallery/Himalayas.jpg', 'The Himalaya stretching to the horizon', true, 0, true, now(), now()),
  (gen_random_uuid()::text, '/gallery/Carries%20on%20Ama.jpg', 'Carrying loads high on Ama Dablam', false, 1, true, now(), now()),
  (gen_random_uuid()::text, '/gallery/Khumbu%20Night%20Sky.jpg', 'Night sky over the Khumbu', true, 2, true, now(), now()),
  (gen_random_uuid()::text, '/gallery/Base%20Camp.jpg', 'Expedition base camp under the peaks', false, 3, true, now(), now()),
  (gen_random_uuid()::text, '/gallery/Walking%20Khumbu.jpg', 'Walking out through the Khumbu', false, 4, true, now(), now()),
  (gen_random_uuid()::text, '/gallery/Demali%20Summit%20Ridge.jpg', 'On the Demali summit ridge', true, 5, true, now(), now()),
  (gen_random_uuid()::text, '/gallery/Snowed%20IN.jpg', 'Snowed in at high camp', false, 6, true, now(), now()),
  (gen_random_uuid()::text, '/gallery/Mt%20Cook.JPG', 'Aoraki / Mt Cook', false, 7, true, now(), now()),
  (gen_random_uuid()::text, '/gallery/C2%20Ama.png', 'Camp 2 on Ama Dablam', true, 8, true, now(), now()),
  (gen_random_uuid()::text, '/gallery/Mountain%20Accomodation.jpg', 'Mountain accommodation on the trail', false, 9, true, now(), now()),
  (gen_random_uuid()::text, '/gallery/Mt%20Aspiring-67.jpg', 'Mt Aspiring, New Zealand', false, 10, true, now(), now()),
  (gen_random_uuid()::text, '/gallery/Prepping%20Sysytems.jpg', 'Prepping systems before a climb', false, 11, true, now(), now()),
  (gen_random_uuid()::text, '/gallery/Nepal.jpg', 'Deep in the Nepal Himalaya', true, 12, true, now(), now()),
  (gen_random_uuid()::text, '/gallery/Ama%20Base%20Camp.jpg.jpeg', 'Ama Dablam base camp', false, 13, true, now(), now()),
  (gen_random_uuid()::text, '/gallery/Khumbu.jpg', 'The Khumbu valley', false, 14, true, now(), now()),
  (gen_random_uuid()::text, '/gallery/Weather%20updates.jpg', 'Checking weather updates at camp', false, 15, true, now(), now()),
  (gen_random_uuid()::text, '/gallery/Mt%20Aspiring-86%20(3).jpg', 'High on Mt Aspiring', false, 16, true, now(), now()),
  (gen_random_uuid()::text, '/gallery/Mt%20Aspiring-90%20(1).jpg', 'Ridgeline on Mt Aspiring', false, 17, true, now(), now())
) AS v(id, src, alt, tall, "order", published, "createdAt", "updatedAt")
WHERE NOT EXISTS (SELECT 1 FROM "GalleryImage");

-- 3. Record the migration as applied (keeps prisma migrate deploy consistent).
INSERT INTO "_prisma_migrations" (id, checksum, migration_name, finished_at, applied_steps_count)
VALUES (gen_random_uuid()::text, '', '20260706042752_gallery_images', now(), 1)
ON CONFLICT DO NOTHING;
