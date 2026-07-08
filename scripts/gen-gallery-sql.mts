import { writeFileSync } from "fs";
import { galleryPhotos } from "../lib/data";

const esc = (s: string) => s.replace(/'/g, "''");

const values = galleryPhotos
  .map((g, i) => `  (gen_random_uuid()::text, '${esc(g.src)}', '${esc(g.alt)}', ${g.tall ? "true" : "false"}, ${i}, true, now(), now())`)
  .join(",\n");

const sql = `-- ============================================================================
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
${values}
) AS v(id, src, alt, tall, "order", published, "createdAt", "updatedAt")
WHERE NOT EXISTS (SELECT 1 FROM "GalleryImage");

-- 3. Record the migration as applied (keeps prisma migrate deploy consistent).
INSERT INTO "_prisma_migrations" (id, checksum, migration_name, finished_at, applied_steps_count)
VALUES (gen_random_uuid()::text, '', '${process.argv[2] ?? "GALLERY_MIGRATION_DIR"}', now(), 1)
ON CONFLICT DO NOTHING;
`;

writeFileSync("prisma/prod-gallery.sql", sql);
console.log("wrote prisma/prod-gallery.sql with", galleryPhotos.length, "images");
