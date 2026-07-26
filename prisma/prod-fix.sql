-- ============================================================================
--  HUX EXPED — production DB catch-up (paste into Neon → SQL Editor → Run)
--  Applies the 4 migrations prod is missing. Idempotent & safe to run once.
--  The Expedition column adds are what bring the treks back immediately.
-- ============================================================================

-- ---- enums (guarded: CREATE TYPE has no IF NOT EXISTS) --------------------
DO $$ BEGIN
  CREATE TYPE "ReviewStatus" AS ENUM ('PENDING', 'PUBLISHED', 'HIDDEN');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE TYPE "RequestStatus" AS ENUM ('NEW', 'IN_PROGRESS', 'CONVERTED', 'CLOSED');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

-- ---- Expedition: new columns (THIS fixes the empty treks) -----------------
ALTER TABLE "Expedition" ADD COLUMN IF NOT EXISTS "mapImage" TEXT;
ALTER TABLE "Expedition" ADD COLUMN IF NOT EXISTS "mapNote" TEXT;
ALTER TABLE "Expedition" ADD COLUMN IF NOT EXISTS "featured" BOOLEAN NOT NULL DEFAULT false;

-- ---- ItineraryDay: new columns --------------------------------------------
ALTER TABLE "ItineraryDay" ADD COLUMN IF NOT EXISTS "dayImage" TEXT;
ALTER TABLE "ItineraryDay" ADD COLUMN IF NOT EXISTS "points" TEXT[] DEFAULT ARRAY[]::TEXT[];
ALTER TABLE "ItineraryDay" ADD COLUMN IF NOT EXISTS "note" TEXT;

-- ---- Review table ----------------------------------------------------------
CREATE TABLE IF NOT EXISTS "Review" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "expeditionId" TEXT NOT NULL,
    "rating" INTEGER NOT NULL DEFAULT 5,
    "title" TEXT,
    "body" TEXT NOT NULL,
    "status" "ReviewStatus" NOT NULL DEFAULT 'PENDING',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "Review_pkey" PRIMARY KEY ("id")
);
CREATE INDEX IF NOT EXISTS "Review_expeditionId_idx" ON "Review"("expeditionId");
CREATE INDEX IF NOT EXISTS "Review_userId_idx" ON "Review"("userId");
CREATE UNIQUE INDEX IF NOT EXISTS "Review_userId_expeditionId_key" ON "Review"("userId", "expeditionId");

DO $$ BEGIN
  ALTER TABLE "Review" ADD CONSTRAINT "Review_userId_fkey"
    FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  ALTER TABLE "Review" ADD CONSTRAINT "Review_expeditionId_fkey"
    FOREIGN KEY ("expeditionId") REFERENCES "Expedition"("id") ON DELETE CASCADE ON UPDATE CASCADE;
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

-- ---- PrivateTrekRequest table ---------------------------------------------
CREATE TABLE IF NOT EXISTS "PrivateTrekRequest" (
    "id" TEXT NOT NULL,
    "userId" TEXT,
    "expeditionId" TEXT,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "phone" TEXT,
    "preferredDate" TEXT,
    "groupSize" INTEGER NOT NULL DEFAULT 1,
    "budgetUSD" INTEGER,
    "message" TEXT NOT NULL,
    "status" "RequestStatus" NOT NULL DEFAULT 'NEW',
    "bookingId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "PrivateTrekRequest_pkey" PRIMARY KEY ("id")
);
CREATE INDEX IF NOT EXISTS "PrivateTrekRequest_status_idx" ON "PrivateTrekRequest"("status");

-- ---- BlogPost table --------------------------------------------------------
CREATE TABLE IF NOT EXISTS "BlogPost" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "readTime" TEXT NOT NULL,
    "image" TEXT NOT NULL,
    "excerpt" TEXT NOT NULL,
    "content" JSONB NOT NULL,
    "published" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "BlogPost_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX IF NOT EXISTS "BlogPost_slug_key" ON "BlogPost"("slug");
CREATE INDEX IF NOT EXISTS "BlogPost_published_idx" ON "BlogPost"("published");

-- ---- Record these migrations as applied (keeps `prisma migrate deploy`
--       consistent later; harmless if the table/rows already exist) ---------
INSERT INTO "_prisma_migrations" (id, checksum, migration_name, finished_at, applied_steps_count)
VALUES
  (gen_random_uuid()::text, '', '20260705175706_reviews_map_itinerary_detail', now(), 1),
  (gen_random_uuid()::text, '', '20260705183413_expedition_featured',          now(), 1),
  (gen_random_uuid()::text, '', '20260705185317_private_trek_requests',        now(), 1),
  (gen_random_uuid()::text, '', '20260706025916_blog_posts',                   now(), 1)
ON CONFLICT DO NOTHING;
