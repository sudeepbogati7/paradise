-- ==========================================================================
--  HUX EXPED — PRODUCTION CATCH-UP  (single paste)
--  Paste this whole file into Neon → SQL Editor → Run. Fully idempotent.
--
--  Order:
--    1. schema  (fix → detail-sections → contact-messages)
--    2. data    (blog posts, gallery images)
--    3. images  (sync every existing expedition's image/hero/gallery)
--    4. peaks   (upsert ALL 11 mountaineering peaks + itinerary + images)
--
--  Section 4 makes the peak image UPDATEs in section 3 redundant for peaks,
--  but both are idempotent so running the whole file is safe.
-- ==========================================================================


-- ####################################################################
-- ## prisma/prod-fix.sql
-- ####################################################################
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


-- ####################################################################
-- ## prisma/prod-detail-sections.sql
-- ####################################################################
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


-- ####################################################################
-- ## prisma/prod-contact-messages.sql
-- ####################################################################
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


-- ####################################################################
-- ## prisma/prod-blogs.sql
-- ####################################################################
-- ============================================================================
--  HUX EXPED — seed blog posts into production (paste into Neon SQL Editor).
--  Safe to run once; ON CONFLICT (slug) DO NOTHING skips any that already exist.
-- ============================================================================
INSERT INTO "BlogPost" (id, slug, title, category, "readTime", image, excerpt, content, published, "createdAt", "updatedAt")
VALUES
  (gen_random_uuid()::text, 'upper-dolpo-forbidden-kingdom', 'Upper Dolpo: Inside Nepal''s Last Forbidden Kingdom', 'Destinations', '7 min read', '/gallery/Nepal.jpg', 'Beyond the Dhaulagiri massif lies a roadless Buddhist kingdom that stayed closed to outsiders until 1989. Here''s what it''s really like to walk it.', '[{"heading":"A kingdom out of time","paragraphs":["Tucked behind the Himalaya in Nepal''s remote north-west, Upper Dolpo feels less like a trek and more like time travel. The landscape is high desert — ochre cliffs, turquoise lakes and whitewashed gompas that have looked the same for six centuries. This is the land made famous by Peter Matthiessen''s The Snow Leopard, and it still rewards patience the way it did then.","Because the region sits in the rain shadow of the Dhaulagiri and Kanjiroba massifs, the culture here is Tibetan to the core. Villages like Saldang and Shimen keep the old Bon and Buddhist traditions alive, and the rhythm of yak caravans and barley harvests sets the pace of every day on the trail."]},{"heading":"Permits and access","paragraphs":["Upper Dolpo is a restricted area. You''ll need a special permit (currently USD 500 for the first 10 days, plus the Shey Phoksundo National Park fee), and you must travel with a registered agency and a licensed guide — solo trekking isn''t allowed. We handle the paperwork end to end.","Access is part of the adventure. Most itineraries fly Kathmandu–Nepalgunj–Juphal, then walk from there. There are no roads into the upper valleys, which is exactly why they remain so untouched."]},{"heading":"When to go and what to expect","paragraphs":["The rain shadow makes Dolpo one of the few Nepal regions trekkable through the monsoon (June–August), when the rest of the country is socked in. Spring and autumn are reliable too, though high passes like the Kang La and Saldang La can hold snow.","Expect long days, basic camping (there are few teahouses up high), and altitudes above 5,000 m. Come fit, come acclimatised, and come ready for one of the last genuinely wild treks left in the Himalaya."]}]'::jsonb, true, now(), now()),
  (gen_random_uuid()::text, 'kanchenjunga-base-camp-guide', 'Kanchenjunga Base Camp: A Complete Trekking Guide', 'Trek guides', '9 min read', '/gallery/Himalayas.jpg', 'The world''s third-highest peak guards Nepal''s far east — remote, restricted and gloriously uncrowded. Everything you need to plan the trek.', '[{"heading":"Why Kanchenjunga","paragraphs":["At 8,586 m, Kanchenjunga is the third-highest mountain on Earth and the highest in India''s and Nepal''s eastern Himalaya. Yet a fraction of the trekkers who queue for Everest Base Camp ever make it here. The reward for the extra effort is solitude, raw scenery and a corridor of villages largely untouched by mass tourism.","The trek threads through subtropical forest, terraced Limbu and Rai farmland, and finally up into glacial moraine beneath a wall of 7,000- and 8,000-metre peaks."]},{"heading":"The route — north and south","paragraphs":["There are two base camps. Pangpema (North Base Camp, 5,143 m) sits beneath Kanchenjunga''s vast north face; Oktang (South Base Camp) looks up at the Yalung Glacier. The classic circuit links both over the Sele La passes, making a full loop of roughly three weeks.","Most departures start from Taplejung after a flight to Bhadrapur. From there it''s a steady, scenic build through Ghunsa and Khambachen before the final push to the moraine."]},{"heading":"Fitness, altitude and timing","paragraphs":["This is a committing trek — long days, real remoteness and limited evacuation options, so good fitness and proper acclimatisation matter. Kanchenjunga is a restricted area requiring a permit and a minimum of two trekkers with a registered guide.","Spring (March–May) brings rhododendron forests in bloom; autumn (October–November) delivers the clearest mountain views. We avoid the monsoon here — the eastern hills get the brunt of it."]}]'::jsonb, true, now(), now()),
  (gen_random_uuid()::text, 'altitude-sickness-high-passes', 'Altitude Sickness on Nepal''s High Passes: How to Stay Safe', 'Trek smart', '6 min read', '/gallery/Weather%20updates.jpg', 'Acute Mountain Sickness is the single biggest risk above 3,500 m — and it''s almost entirely preventable. Here''s how we manage it.', '[{"heading":"What actually happens at altitude","paragraphs":["As you climb, the air thins and every breath carries less oxygen. Your body adapts — breathing faster, making more red blood cells — but that adaptation takes time. Push up too quickly and you risk Acute Mountain Sickness (AMS): headache, nausea, poor sleep and fatigue.","Left unchecked, AMS can progress to the serious, life-threatening forms — HACE (brain) and HAPE (lungs). The single most important thing to understand is that altitude illness is about the rate of ascent, not your fitness. Strong, young trekkers get it too."]},{"heading":"The golden rules of acclimatisation","paragraphs":["Climb high, sleep low. Above 3,000 m, we limit the gain in sleeping altitude to roughly 300–500 m per night and build in rest days. Hydrate hard, walk at a conversational pace, and never ignore a headache that won''t shift.","Our itineraries are deliberately unhurried for exactly this reason — extra nights above 3,500 m aren''t padding, they''re safety. Diamox can help, but it''s a supplement to good pacing, not a substitute."]},{"heading":"Knowing when to descend","paragraphs":["The rule is simple and absolute: if symptoms are worsening, you go down. A few hundred metres of descent often resolves AMS completely. Our guides are trained to spot the warning signs early and carry the means to respond.","Every trip runs with comprehensive medical cover and a clear evacuation plan. Respect the mountain''s timeline and the high passes will reward you."]}]'::jsonb, true, now(), now()),
  (gen_random_uuid()::text, 'beyond-everest-base-camp', 'Why We Skip Everest Base Camp — and Where We Go Instead', 'Offbeat Nepal', '5 min read', '/gallery/Demali%20Summit%20Ridge.jpg', 'Everest Base Camp sees thousands of trekkers a season. We walk the other way — into valleys that still feel like discovery.', '[{"heading":"The cost of the crowds","paragraphs":["There''s nothing wrong with wanting to see Everest. But the classic Base Camp trail now carries enormous foot traffic in peak season — busy lodges, queues on the trail and a wilderness experience that can feel anything but wild.","We built Hux Exped around the opposite idea: the corners of Nepal most travellers never see, where the trail is yours and the welcome in each village is genuine."]},{"heading":"Our five favourite alternatives","paragraphs":["Kanchenjunga for raw 8,000 m drama in the far east. Upper and Lower Dolpo for high-desert Tibetan culture. Nar Phu for hidden medieval villages off the Annapurna Circuit. Makalu-Barun for pristine cloud forest and the Barun valley. And Tsum, a sacred hidden valley on the Manaslu side.","Every one of these delivers the scale of Everest without the scrum — and the permits that keep them restricted are exactly what keeps them special."]},{"heading":"Going offbeat, responsibly","paragraphs":["Remote travel carries responsibility. We run small groups, employ local guides and porters, and put 5% of every booking into village schools and health posts in the regions we trek.","Walking the other way isn''t just better for you — done right, it''s better for the places and people you''re walking through."]}]'::jsonb, true, now(), now()),
  (gen_random_uuid()::text, 'best-time-restricted-regions', 'Best Time to Trek Nepal''s Restricted Regions', 'Planning', '6 min read', '/gallery/Khumbu.jpg', 'Dolpo, Mustang and Nar Phu each have their own weather windows. Time it right and you''ll have the trail almost to yourself.', '[{"heading":"Spring (March–May)","paragraphs":["Spring is prime time across most of Nepal. Days lengthen, temperatures climb and the mid-hills erupt with rhododendron blossom. Higher passes are clearing of winter snow by late March, and the stable weather makes for reliable mountain views.","It''s our favourite window for the eastern treks like Kanchenjunga and Makalu, where the forests are at their best."]},{"heading":"Autumn (September–November)","paragraphs":["After the monsoon washes the haze from the sky, autumn delivers the crispest, clearest mountain panoramas of the year. The trails are dry, the air is settled and the harvest is in across the villages.","It''s the most popular season for good reason — though in the restricted regions, ''popular'' still means quiet by Himalayan standards."]},{"heading":"The rain-shadow secret: trekking in monsoon","paragraphs":["Here''s the trick few travellers know: Dolpo, Upper Mustang and parts of Nar Phu sit in the Himalaya''s rain shadow. While the rest of Nepal is under monsoon cloud from June to August, these high-desert valleys stay relatively dry and trekkable.","If you want genuine solitude and a green-season escape, the rain-shadow regions are the answer. We run dedicated monsoon departures into Dolpo and Mustang for exactly this reason."]}]'::jsonb, true, now(), now())
ON CONFLICT (slug) DO NOTHING;


-- ####################################################################
-- ## prisma/prod-gallery.sql
-- ####################################################################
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


-- ####################################################################
-- ## prisma/prod-images.sql
-- ####################################################################
-- ==========================================================================
--  HUX EXPED - sync expedition images/hero/gallery to production.
--  Paste into Neon -> SQL Editor -> Run. Idempotent (plain UPDATEs by slug).
--  Fixes "custom images not showing in prod": the site reads image paths
--  from the DB, and prod still held the old paths. Files already deploy via
--  git (public/treks, public/moutaineerings, public/moutains).
-- ==========================================================================

UPDATE "Expedition" SET "image"='/moutains/kanchenjunga.png', "hero"='/moutains/kanchenjunga.png', "gallery"=ARRAY['/gallery/Base%20Camp.jpg','/gallery/Walking%20Khumbu.jpg','/gallery/Demali%20Summit%20Ridge.jpg','/gallery/Khumbu%20Night%20Sky.jpg']::text[] WHERE "slug"='kanchenjunga';
UPDATE "Expedition" SET "image"='/moutains/dolpo.png', "hero"='/moutains/dolpo.png', "gallery"=ARRAY['/gallery/Mountain%20Accomodation.jpg','/gallery/Snowed%20IN.jpg','/gallery/Weather%20updates.jpg','/gallery/Khumbu.jpg']::text[] WHERE "slug"='dolpo';
UPDATE "Expedition" SET "image"='/treks/makalu-barun.jpg', "hero"='/treks/makalu-barun.jpg', "gallery"=ARRAY['/gallery/Ama%20Base%20Camp.jpg.jpeg','/gallery/C2%20Ama.png','/gallery/Carries%20on%20Ama.jpg','/gallery/Prepping%20Sysytems.jpg']::text[] WHERE "slug"='makalu-barun';
UPDATE "Expedition" SET "image"='/treks/nar-and-phu.jpg', "hero"='/treks/nar-and-phu.jpg', "gallery"=ARRAY['/gallery/Demali%20Summit%20Ridge.jpg','/gallery/Mt%20Cook.JPG','/gallery/Mt%20Aspiring-67.jpg','/gallery/Mountain%20Accomodation.jpg']::text[] WHERE "slug"='nar-phu';
UPDATE "Expedition" SET "image"='/treks/upper-mustang.jpg', "hero"='/treks/upper-mustang.jpg', "gallery"=ARRAY['/gallery/Nepal.jpg','/gallery/Himalayas.jpg','/gallery/Snowed%20IN.jpg','/gallery/Weather%20updates.jpg']::text[] WHERE "slug"='upper-mustang';
UPDATE "Expedition" SET "image"='/treks/manaslu-and-tsum.jpg', "hero"='/treks/manaslu-and-tsum.jpg', "gallery"=ARRAY['/gallery/Carries%20on%20Ama.jpg','/gallery/Prepping%20Sysytems.jpg','/gallery/Walking%20Khumbu.jpg','/gallery/C2%20Ama.png']::text[] WHERE "slug"='manaslu-tsum';
UPDATE "Expedition" SET "image"='/treks/kanchenjunga-circuit.jpg', "hero"='/treks/kanchenjunga-circuit.jpg', "gallery"=ARRAY['/gallery/Himalayas.jpg','/gallery/Khumbu%20Night%20Sky.jpg','/gallery/Walking%20Khumbu.jpg','/gallery/Snowed%20IN.jpg']::text[] WHERE "slug"='kanchenjunga-circuit';
UPDATE "Expedition" SET "image"='/treks/lower-dolpo.jpg', "hero"='/treks/lower-dolpo.jpg', "gallery"=ARRAY['/gallery/Nepal.jpg','/gallery/Khumbu.jpg','/gallery/Walking%20Khumbu.jpg','/gallery/Weather%20updates.jpg']::text[] WHERE "slug"='lower-dolpo';
UPDATE "Expedition" SET "image"='/treks/dhaulagiri-circuit.jpeg', "hero"='/treks/dhaulagiri-circuit.jpeg', "gallery"=ARRAY['/gallery/Mt%20Cook.JPG','/gallery/Mt%20Aspiring-67.jpg','/gallery/C2%20Ama.png','/gallery/Prepping%20Sysytems.jpg']::text[] WHERE "slug"='dhaulagiri-circuit';
UPDATE "Expedition" SET "image"='/treks/pikey-peak.jpg', "hero"='/treks/pikey-peak.jpg', "gallery"=ARRAY['/gallery/Khumbu.jpg','/gallery/Nepal.jpg','/gallery/Himalayas.jpg','/gallery/Mountain%20Accomodation.jpg']::text[] WHERE "slug"='pikey-peak';
UPDATE "Expedition" SET "image"='/moutaineerings/island_peak.jpg', "hero"='/moutaineerings/island_peak.jpg', "gallery"=ARRAY['/gallery/Ama%20Base%20Camp.jpg.jpeg','/gallery/Prepping%20Sysytems.jpg','/gallery/Snowed%20IN.jpg','/gallery/Walking%20Khumbu.jpg']::text[] WHERE "slug"='island-peak';
UPDATE "Expedition" SET "image"='/moutaineerings/mera-peak.webp', "hero"='/moutaineerings/mera-peak.webp', "gallery"=ARRAY['/gallery/C2%20Ama.png','/gallery/Prepping%20Sysytems.jpg','/gallery/Mt%20Cook.JPG','/gallery/Walking%20Khumbu.jpg']::text[] WHERE "slug"='mera-peak';
UPDATE "Expedition" SET "image"='/moutaineerings/lobuche-east.webp', "hero"='/moutaineerings/lobuche-east.webp', "gallery"=ARRAY['/gallery/C2%20Ama.png','/gallery/Prepping%20Sysytems.jpg','/gallery/Snowed%20IN.jpg','/gallery/Demali%20Summit%20Ridge.jpg']::text[] WHERE "slug"='lobuche-east';
UPDATE "Expedition" SET "image"='/moutaineerings/baruntse.jpg', "hero"='/moutaineerings/baruntse.jpg', "gallery"=ARRAY['/gallery/C2%20Ama.png','/gallery/Snowed%20IN.jpg','/gallery/Prepping%20Sysytems.jpg','/gallery/Mt%20Cook.JPG']::text[] WHERE "slug"='baruntse';
UPDATE "Expedition" SET "image"='/moutaineerings/himlung_himal.jpg', "hero"='/moutaineerings/himlung_himal.jpg', "gallery"=ARRAY['/gallery/Demali%20Summit%20Ridge.jpg','/gallery/C2%20Ama.png','/gallery/Prepping%20Sysytems.jpg','/gallery/Walking%20Khumbu.jpg']::text[] WHERE "slug"='himlung-himal';
UPDATE "Expedition" SET "image"='/moutaineerings/putha_hiunchuli.jpg', "hero"='/moutaineerings/putha_hiunchuli.jpg', "gallery"=ARRAY['/gallery/Snowed%20IN.jpg','/gallery/Demali%20Summit%20Ridge.jpg','/gallery/Prepping%20Sysytems.jpg','/gallery/Mt%20Aspiring-67.jpg']::text[] WHERE "slug"='putha-hiunchuli';
UPDATE "Expedition" SET "image"='/moutaineerings/chulu.jpg', "hero"='/moutaineerings/chulu.jpg', "gallery"=ARRAY['/gallery/Snowed%20IN.jpg','/gallery/Prepping%20Sysytems.jpg','/gallery/C2%20Ama.png','/gallery/Nepal.jpg']::text[] WHERE "slug"='chulu-far-east';
UPDATE "Expedition" SET "image"='/moutaineerings/pisang-peak.jpg', "hero"='/moutaineerings/pisang-peak.jpg', "gallery"=ARRAY['/gallery/Walking%20Khumbu.jpg','/gallery/Snowed%20IN.jpg','/gallery/Prepping%20Sysytems.jpg','/gallery/C2%20Ama.png']::text[] WHERE "slug"='pisang-peak';
UPDATE "Expedition" SET "image"='/moutaineerings/ama-dablam.jpg', "hero"='/moutaineerings/ama-dablam.jpg', "gallery"=ARRAY['/gallery/C2%20Ama.png','/gallery/Carries%20on%20Ama.jpg','/gallery/Prepping%20Sysytems.jpg','/gallery/Demali%20Summit%20Ridge.jpg']::text[] WHERE "slug"='ama-dablam';
UPDATE "Expedition" SET "image"='/moutaineerings/pumori.jpg', "hero"='/moutaineerings/pumori.jpg', "gallery"=ARRAY['/gallery/C2%20Ama.png','/gallery/Snowed%20IN.jpg','/gallery/Prepping%20Sysytems.jpg','/gallery/Ama%20Base%20Camp.jpg.jpeg']::text[] WHERE "slug"='pumori';
UPDATE "Expedition" SET "image"='/moutaineerings/tilicho-peak.jpg', "hero"='/moutaineerings/tilicho-peak.jpg', "gallery"=ARRAY['/gallery/Demali%20Summit%20Ridge.jpg','/gallery/Walking%20Khumbu.jpg','/gallery/Prepping%20Sysytems.jpg','/gallery/Nepal.jpg']::text[] WHERE "slug"='tilicho-peak';


-- ####################################################################
-- ## prisma/prod-peaks.sql
-- ####################################################################
-- ==========================================================================
--  HUX EXPED - seed/refresh ALL mountaineering peaks in production.
--  Paste into Neon -> SQL Editor -> Run. Idempotent: upserts each peak by
--  slug (inserts if missing, refreshes core fields + images if present) and
--  rebuilds its itinerary. Requires the detail-section columns to exist
--  first (run prod-catchup.sql if you have not already).
-- ==========================================================================

-- Island Peak
INSERT INTO "Expedition" (id, "slug", "kind", "band", "name", "region", "meta", "days", "altitude", "grade", "priceUSD", "season", "tagline", "blurb", "overview", "image", "hero", "gallery", "highlights", "included", "notIncluded", "availableDates", "flagship", "featured", "published", "createdAt", "updatedAt")
VALUES (gen_random_uuid()::text, 'island-peak', 'PEAK', '6000m', 'Island Peak', 'Khumbu · Imja valley', '6,189 m · 6000m peak', '16 days', '6,189 m', 'Trekking peak · PD+', 2950, 'Apr–May · Oct–Nov', 'Nepal''s most popular first 6,000 m summit', 'Imja Tse — Island Peak — is the classic introduction to Himalayan climbing: a glacier approach, a fixed-rope headwall and a knife-edge summit ridge deep in the Khumbu.', ARRAY['Island Peak (6,189 m) is one of Nepal''s classic 6000m objectives, climbed from a base camp in the Imja valley with a careful acclimatisation plan and a strong local climbing crew.','We run it as a fully guided expedition — fixed lines on the technical ground, experienced Sherpa support and generous summit windows — so you can focus on the climb itself.']::text[], '/moutaineerings/island_peak.jpg', '/moutaineerings/island_peak.jpg', ARRAY['/gallery/Ama%20Base%20Camp.jpg.jpeg','/gallery/Prepping%20Sysytems.jpg','/gallery/Snowed%20IN.jpg','/gallery/Walking%20Khumbu.jpg']::text[], ARRAY['Classic first 6,000 m peak','Imja glacier & headwall','Pairs with Everest Base Camp','Big Lhotse & Makalu views']::text[], ARRAY['All climbing & national-park permits','Lead climbing guide + Sherpa crew','Base camp & high-camp tents and meals','Group climbing hardware & fixed ropes','All ground transport & domestic flights','5% funds village schools & health posts']::text[], ARRAY['International flights to/from Nepal','Travel & high-altitude insurance','Personal trekking & climbing gear','Nepal entry visa fees','Tips for guides and porters','Personal expenses (drinks, wifi, laundry)']::text[], ARRAY['15 Mar 2026','02 Apr 2026','21 Apr 2026','12 May 2026','18 Sep 2026','06 Oct 2026']::text[], false, false, true, now(), now())
ON CONFLICT (slug) DO UPDATE SET "kind"=EXCLUDED."kind", "band"=EXCLUDED."band", "name"=EXCLUDED."name", "region"=EXCLUDED."region", "meta"=EXCLUDED."meta", "days"=EXCLUDED."days", "altitude"=EXCLUDED."altitude", "grade"=EXCLUDED."grade", "priceUSD"=EXCLUDED."priceUSD", "season"=EXCLUDED."season", "tagline"=EXCLUDED."tagline", "blurb"=EXCLUDED."blurb", "overview"=EXCLUDED."overview", "image"=EXCLUDED."image", "hero"=EXCLUDED."hero", "gallery"=EXCLUDED."gallery", "highlights"=EXCLUDED."highlights", "included"=EXCLUDED."included", "published"=true;
DELETE FROM "ItineraryDay" WHERE "expeditionId" = (SELECT id FROM "Expedition" WHERE slug='island-peak');
INSERT INTO "ItineraryDay" (id, "expeditionId", "order", day, title, detail, points, "dayImage") SELECT gen_random_uuid()::text, id, 0, '01–02', 'Arrive & brief', 'Gear check, permits and final prep before flying out.', ARRAY[]::text[], NULL FROM "Expedition" WHERE slug='island-peak';
INSERT INTO "ItineraryDay" (id, "expeditionId", "order", day, title, detail, points, "dayImage") SELECT gen_random_uuid()::text, id, 1, '03–06', 'Trek to base camp', 'Walk in through the Khumbu approach to base camp.', ARRAY[]::text[], NULL FROM "Expedition" WHERE slug='island-peak';
INSERT INTO "ItineraryDay" (id, "expeditionId", "order", day, title, detail, points, "dayImage") SELECT gen_random_uuid()::text, id, 2, '07–10', 'Acclimatisation rotations', 'Carry loads and sleep high to prepare for the summit.', ARRAY[]::text[], NULL FROM "Expedition" WHERE slug='island-peak';
INSERT INTO "ItineraryDay" (id, "expeditionId", "order", day, title, detail, points, "dayImage") SELECT gen_random_uuid()::text, id, 3, '11–13', 'Summit push', 'Move to high camp and climb Island Peak on the first clear window.', ARRAY[]::text[], NULL FROM "Expedition" WHERE slug='island-peak';
INSERT INTO "ItineraryDay" (id, "expeditionId", "order", day, title, detail, points, "dayImage") SELECT gen_random_uuid()::text, id, 4, '14–16', 'Descend & return', 'Strike base camp, trek out and fly back.', ARRAY[]::text[], NULL FROM "Expedition" WHERE slug='island-peak';

-- Mera Peak
INSERT INTO "Expedition" (id, "slug", "kind", "band", "name", "region", "meta", "days", "altitude", "grade", "priceUSD", "season", "tagline", "blurb", "overview", "image", "hero", "gallery", "highlights", "included", "notIncluded", "availableDates", "flagship", "featured", "published", "createdAt", "updatedAt")
VALUES (gen_random_uuid()::text, 'mera-peak', 'PEAK', '6000m', 'Mera Peak', 'Hinku · Mera La', '6,476 m · 6000m peak', '18 days', '6,476 m', 'Trekking peak · PD', 3150, 'Apr–May · Oct–Nov', 'The highest trekking peak in Nepal', 'The highest of Nepal''s trekking peaks, Mera is more about altitude and endurance than technical climbing — and rewards you with five 8,000 m peaks on the skyline.', ARRAY['Mera Peak (6,476 m) is one of Nepal''s classic 6000m objectives, climbed from a base camp in the Mera La with a careful acclimatisation plan and a strong local climbing crew.','We run it as a fully guided expedition — fixed lines on the technical ground, experienced Sherpa support and generous summit windows — so you can focus on the climb itself.']::text[], '/moutaineerings/mera-peak.webp', '/moutaineerings/mera-peak.webp', ARRAY['/gallery/C2%20Ama.png','/gallery/Prepping%20Sysytems.jpg','/gallery/Mt%20Cook.JPG','/gallery/Walking%20Khumbu.jpg']::text[], ARRAY['Highest trekking peak','Five 8,000ers from the top','Remote Hinku approach','Glacier summit, low technicality']::text[], ARRAY['All climbing & national-park permits','Lead climbing guide + Sherpa crew','Base camp & high-camp tents and meals','Group climbing hardware & fixed ropes','All ground transport & domestic flights','5% funds village schools & health posts']::text[], ARRAY['International flights to/from Nepal','Travel & high-altitude insurance','Personal trekking & climbing gear','Nepal entry visa fees','Tips for guides and porters','Personal expenses (drinks, wifi, laundry)']::text[], ARRAY['15 Mar 2026','02 Apr 2026','21 Apr 2026','12 May 2026','18 Sep 2026','06 Oct 2026']::text[], false, false, true, now(), now())
ON CONFLICT (slug) DO UPDATE SET "kind"=EXCLUDED."kind", "band"=EXCLUDED."band", "name"=EXCLUDED."name", "region"=EXCLUDED."region", "meta"=EXCLUDED."meta", "days"=EXCLUDED."days", "altitude"=EXCLUDED."altitude", "grade"=EXCLUDED."grade", "priceUSD"=EXCLUDED."priceUSD", "season"=EXCLUDED."season", "tagline"=EXCLUDED."tagline", "blurb"=EXCLUDED."blurb", "overview"=EXCLUDED."overview", "image"=EXCLUDED."image", "hero"=EXCLUDED."hero", "gallery"=EXCLUDED."gallery", "highlights"=EXCLUDED."highlights", "included"=EXCLUDED."included", "published"=true;
DELETE FROM "ItineraryDay" WHERE "expeditionId" = (SELECT id FROM "Expedition" WHERE slug='mera-peak');
INSERT INTO "ItineraryDay" (id, "expeditionId", "order", day, title, detail, points, "dayImage") SELECT gen_random_uuid()::text, id, 0, '01–02', 'Arrive & brief', 'Gear check, permits and final prep before flying out.', ARRAY[]::text[], NULL FROM "Expedition" WHERE slug='mera-peak';
INSERT INTO "ItineraryDay" (id, "expeditionId", "order", day, title, detail, points, "dayImage") SELECT gen_random_uuid()::text, id, 1, '03–06', 'Trek to base camp', 'Walk in through the Hinku approach to base camp.', ARRAY[]::text[], NULL FROM "Expedition" WHERE slug='mera-peak';
INSERT INTO "ItineraryDay" (id, "expeditionId", "order", day, title, detail, points, "dayImage") SELECT gen_random_uuid()::text, id, 2, '07–10', 'Acclimatisation rotations', 'Carry loads and sleep high to prepare for the summit.', ARRAY[]::text[], NULL FROM "Expedition" WHERE slug='mera-peak';
INSERT INTO "ItineraryDay" (id, "expeditionId", "order", day, title, detail, points, "dayImage") SELECT gen_random_uuid()::text, id, 3, '11–13', 'Summit push', 'Move to high camp and climb Mera Peak on the first clear window.', ARRAY[]::text[], NULL FROM "Expedition" WHERE slug='mera-peak';
INSERT INTO "ItineraryDay" (id, "expeditionId", "order", day, title, detail, points, "dayImage") SELECT gen_random_uuid()::text, id, 4, '14–16', 'Descend & return', 'Strike base camp, trek out and fly back.', ARRAY[]::text[], NULL FROM "Expedition" WHERE slug='mera-peak';

-- Lobuche East
INSERT INTO "Expedition" (id, "slug", "kind", "band", "name", "region", "meta", "days", "altitude", "grade", "priceUSD", "season", "tagline", "blurb", "overview", "image", "hero", "gallery", "highlights", "included", "notIncluded", "availableDates", "flagship", "featured", "published", "createdAt", "updatedAt")
VALUES (gen_random_uuid()::text, 'lobuche-east', 'PEAK', '6000m', 'Lobuche East', 'Khumbu · Lobuche', '6,119 m · 6000m peak', '15 days', '6,119 m', 'Trekking peak · PD+', 2850, 'Apr–May · Oct–Nov', 'A sharp, scenic peak above the Khumbu glacier', 'A genuinely alpine trekking peak above Lobuche village — mixed snow and rock to an airy summit, with the whole Everest skyline at your back.', ARRAY['Lobuche East (6,119 m) is one of Nepal''s classic 6000m objectives, climbed from a base camp in the Lobuche with a careful acclimatisation plan and a strong local climbing crew.','We run it as a fully guided expedition — fixed lines on the technical ground, experienced Sherpa support and generous summit windows — so you can focus on the climb itself.']::text[], '/moutaineerings/lobuche-east.webp', '/moutaineerings/lobuche-east.webp', ARRAY['/gallery/C2%20Ama.png','/gallery/Prepping%20Sysytems.jpg','/gallery/Snowed%20IN.jpg','/gallery/Demali%20Summit%20Ridge.jpg']::text[], ARRAY['Airy alpine summit','Everest & Nuptse panorama','Great EBC add-on','Real mixed climbing']::text[], ARRAY['All climbing & national-park permits','Lead climbing guide + Sherpa crew','Base camp & high-camp tents and meals','Group climbing hardware & fixed ropes','All ground transport & domestic flights','5% funds village schools & health posts']::text[], ARRAY['International flights to/from Nepal','Travel & high-altitude insurance','Personal trekking & climbing gear','Nepal entry visa fees','Tips for guides and porters','Personal expenses (drinks, wifi, laundry)']::text[], ARRAY['15 Mar 2026','02 Apr 2026','21 Apr 2026','12 May 2026','18 Sep 2026','06 Oct 2026']::text[], false, false, true, now(), now())
ON CONFLICT (slug) DO UPDATE SET "kind"=EXCLUDED."kind", "band"=EXCLUDED."band", "name"=EXCLUDED."name", "region"=EXCLUDED."region", "meta"=EXCLUDED."meta", "days"=EXCLUDED."days", "altitude"=EXCLUDED."altitude", "grade"=EXCLUDED."grade", "priceUSD"=EXCLUDED."priceUSD", "season"=EXCLUDED."season", "tagline"=EXCLUDED."tagline", "blurb"=EXCLUDED."blurb", "overview"=EXCLUDED."overview", "image"=EXCLUDED."image", "hero"=EXCLUDED."hero", "gallery"=EXCLUDED."gallery", "highlights"=EXCLUDED."highlights", "included"=EXCLUDED."included", "published"=true;
DELETE FROM "ItineraryDay" WHERE "expeditionId" = (SELECT id FROM "Expedition" WHERE slug='lobuche-east');
INSERT INTO "ItineraryDay" (id, "expeditionId", "order", day, title, detail, points, "dayImage") SELECT gen_random_uuid()::text, id, 0, '01–02', 'Arrive & brief', 'Gear check, permits and final prep before flying out.', ARRAY[]::text[], NULL FROM "Expedition" WHERE slug='lobuche-east';
INSERT INTO "ItineraryDay" (id, "expeditionId", "order", day, title, detail, points, "dayImage") SELECT gen_random_uuid()::text, id, 1, '03–06', 'Trek to base camp', 'Walk in through the Khumbu approach to base camp.', ARRAY[]::text[], NULL FROM "Expedition" WHERE slug='lobuche-east';
INSERT INTO "ItineraryDay" (id, "expeditionId", "order", day, title, detail, points, "dayImage") SELECT gen_random_uuid()::text, id, 2, '07–10', 'Acclimatisation rotations', 'Carry loads and sleep high to prepare for the summit.', ARRAY[]::text[], NULL FROM "Expedition" WHERE slug='lobuche-east';
INSERT INTO "ItineraryDay" (id, "expeditionId", "order", day, title, detail, points, "dayImage") SELECT gen_random_uuid()::text, id, 3, '11–13', 'Summit push', 'Move to high camp and climb Lobuche East on the first clear window.', ARRAY[]::text[], NULL FROM "Expedition" WHERE slug='lobuche-east';
INSERT INTO "ItineraryDay" (id, "expeditionId", "order", day, title, detail, points, "dayImage") SELECT gen_random_uuid()::text, id, 4, '14–16', 'Descend & return', 'Strike base camp, trek out and fly back.', ARRAY[]::text[], NULL FROM "Expedition" WHERE slug='lobuche-east';

-- Baruntse
INSERT INTO "Expedition" (id, "slug", "kind", "band", "name", "region", "meta", "days", "altitude", "grade", "priceUSD", "season", "tagline", "blurb", "overview", "image", "hero", "gallery", "highlights", "included", "notIncluded", "availableDates", "flagship", "featured", "published", "createdAt", "updatedAt")
VALUES (gen_random_uuid()::text, 'baruntse', 'PEAK', '7000m', 'Baruntse', 'Khumbu · Hunku basin', '7,162 m · 7000m peak', '30 days', '7,162 m', 'Expedition · AD', 8900, 'Apr–May · Oct', 'A committing 7,000 m expedition between giants', 'Baruntse sits in a remote glacial basin ringed by Everest, Lhotse and Makalu — a serious, fixed-rope 7,000 m expedition for climbers ready to step up.', ARRAY['Baruntse (7,162 m) is one of Nepal''s classic 7000m objectives, climbed from a base camp in the Hunku basin with a careful acclimatisation plan and a strong local climbing crew.','We run it as a fully guided expedition — fixed lines on the technical ground, experienced Sherpa support and generous summit windows — so you can focus on the climb itself.']::text[], '/moutaineerings/baruntse.jpg', '/moutaineerings/baruntse.jpg', ARRAY['/gallery/C2%20Ama.png','/gallery/Snowed%20IN.jpg','/gallery/Prepping%20Sysytems.jpg','/gallery/Mt%20Cook.JPG']::text[], ARRAY['Remote Hunku basin','Classic south-east ridge','Surrounded by 8,000ers','True expedition logistics']::text[], ARRAY['All climbing & national-park permits','Lead climbing guide + Sherpa crew','Base camp & high-camp tents and meals','Group climbing hardware & fixed ropes','All ground transport & domestic flights','5% funds village schools & health posts']::text[], ARRAY['International flights to/from Nepal','Travel & high-altitude insurance','Personal trekking & climbing gear','Nepal entry visa fees','Tips for guides and porters','Personal expenses (drinks, wifi, laundry)']::text[], ARRAY['15 Mar 2026','02 Apr 2026','21 Apr 2026','12 May 2026','18 Sep 2026','06 Oct 2026']::text[], false, false, true, now(), now())
ON CONFLICT (slug) DO UPDATE SET "kind"=EXCLUDED."kind", "band"=EXCLUDED."band", "name"=EXCLUDED."name", "region"=EXCLUDED."region", "meta"=EXCLUDED."meta", "days"=EXCLUDED."days", "altitude"=EXCLUDED."altitude", "grade"=EXCLUDED."grade", "priceUSD"=EXCLUDED."priceUSD", "season"=EXCLUDED."season", "tagline"=EXCLUDED."tagline", "blurb"=EXCLUDED."blurb", "overview"=EXCLUDED."overview", "image"=EXCLUDED."image", "hero"=EXCLUDED."hero", "gallery"=EXCLUDED."gallery", "highlights"=EXCLUDED."highlights", "included"=EXCLUDED."included", "published"=true;
DELETE FROM "ItineraryDay" WHERE "expeditionId" = (SELECT id FROM "Expedition" WHERE slug='baruntse');
INSERT INTO "ItineraryDay" (id, "expeditionId", "order", day, title, detail, points, "dayImage") SELECT gen_random_uuid()::text, id, 0, '01–02', 'Arrive & brief', 'Gear check, permits and final prep before flying out.', ARRAY[]::text[], NULL FROM "Expedition" WHERE slug='baruntse';
INSERT INTO "ItineraryDay" (id, "expeditionId", "order", day, title, detail, points, "dayImage") SELECT gen_random_uuid()::text, id, 1, '03–06', 'Trek to base camp', 'Walk in through the Khumbu approach to base camp.', ARRAY[]::text[], NULL FROM "Expedition" WHERE slug='baruntse';
INSERT INTO "ItineraryDay" (id, "expeditionId", "order", day, title, detail, points, "dayImage") SELECT gen_random_uuid()::text, id, 2, '07–10', 'Acclimatisation rotations', 'Carry loads and sleep high to prepare for the summit.', ARRAY[]::text[], NULL FROM "Expedition" WHERE slug='baruntse';
INSERT INTO "ItineraryDay" (id, "expeditionId", "order", day, title, detail, points, "dayImage") SELECT gen_random_uuid()::text, id, 3, '11–13', 'Summit push', 'Move to high camp and climb Baruntse on the first clear window.', ARRAY[]::text[], NULL FROM "Expedition" WHERE slug='baruntse';
INSERT INTO "ItineraryDay" (id, "expeditionId", "order", day, title, detail, points, "dayImage") SELECT gen_random_uuid()::text, id, 4, '14–16', 'Descend & return', 'Strike base camp, trek out and fly back.', ARRAY[]::text[], NULL FROM "Expedition" WHERE slug='baruntse';

-- Himlung Himal
INSERT INTO "Expedition" (id, "slug", "kind", "band", "name", "region", "meta", "days", "altitude", "grade", "priceUSD", "season", "tagline", "blurb", "overview", "image", "hero", "gallery", "highlights", "included", "notIncluded", "availableDates", "flagship", "featured", "published", "createdAt", "updatedAt")
VALUES (gen_random_uuid()::text, 'himlung-himal', 'PEAK', '7000m', 'Himlung Himal', 'Manaslu · Nar Phu', '7,126 m · 7000m peak', '27 days', '7,126 m', 'Expedition · PD+/AD', 7900, 'Apr–May · Sep–Oct', 'One of the friendliest first 7,000 m peaks', 'Tucked behind the Nar Phu valley near the Tibet border, Himlung is widely seen as one of the most achievable 7,000 m peaks — a perfect step toward the 8,000ers.', ARRAY['Himlung Himal (7,126 m) is one of Nepal''s classic 7000m objectives, climbed from a base camp in the Nar Phu with a careful acclimatisation plan and a strong local climbing crew.','We run it as a fully guided expedition — fixed lines on the technical ground, experienced Sherpa support and generous summit windows — so you can focus on the climb itself.']::text[], '/moutaineerings/himlung_himal.jpg', '/moutaineerings/himlung_himal.jpg', ARRAY['/gallery/Demali%20Summit%20Ridge.jpg','/gallery/C2%20Ama.png','/gallery/Prepping%20Sysytems.jpg','/gallery/Walking%20Khumbu.jpg']::text[], ARRAY['Approachable first 7,000er','Remote Nar Phu approach','Strong success rate','Stepping stone to 8,000 m']::text[], ARRAY['All climbing & national-park permits','Lead climbing guide + Sherpa crew','Base camp & high-camp tents and meals','Group climbing hardware & fixed ropes','All ground transport & domestic flights','5% funds village schools & health posts']::text[], ARRAY['International flights to/from Nepal','Travel & high-altitude insurance','Personal trekking & climbing gear','Nepal entry visa fees','Tips for guides and porters','Personal expenses (drinks, wifi, laundry)']::text[], ARRAY['15 Mar 2026','02 Apr 2026','21 Apr 2026','12 May 2026','18 Sep 2026','06 Oct 2026']::text[], false, false, true, now(), now())
ON CONFLICT (slug) DO UPDATE SET "kind"=EXCLUDED."kind", "band"=EXCLUDED."band", "name"=EXCLUDED."name", "region"=EXCLUDED."region", "meta"=EXCLUDED."meta", "days"=EXCLUDED."days", "altitude"=EXCLUDED."altitude", "grade"=EXCLUDED."grade", "priceUSD"=EXCLUDED."priceUSD", "season"=EXCLUDED."season", "tagline"=EXCLUDED."tagline", "blurb"=EXCLUDED."blurb", "overview"=EXCLUDED."overview", "image"=EXCLUDED."image", "hero"=EXCLUDED."hero", "gallery"=EXCLUDED."gallery", "highlights"=EXCLUDED."highlights", "included"=EXCLUDED."included", "published"=true;
DELETE FROM "ItineraryDay" WHERE "expeditionId" = (SELECT id FROM "Expedition" WHERE slug='himlung-himal');
INSERT INTO "ItineraryDay" (id, "expeditionId", "order", day, title, detail, points, "dayImage") SELECT gen_random_uuid()::text, id, 0, '01–02', 'Arrive & brief', 'Gear check, permits and final prep before flying out.', ARRAY[]::text[], NULL FROM "Expedition" WHERE slug='himlung-himal';
INSERT INTO "ItineraryDay" (id, "expeditionId", "order", day, title, detail, points, "dayImage") SELECT gen_random_uuid()::text, id, 1, '03–06', 'Trek to base camp', 'Walk in through the Manaslu approach to base camp.', ARRAY[]::text[], NULL FROM "Expedition" WHERE slug='himlung-himal';
INSERT INTO "ItineraryDay" (id, "expeditionId", "order", day, title, detail, points, "dayImage") SELECT gen_random_uuid()::text, id, 2, '07–10', 'Acclimatisation rotations', 'Carry loads and sleep high to prepare for the summit.', ARRAY[]::text[], NULL FROM "Expedition" WHERE slug='himlung-himal';
INSERT INTO "ItineraryDay" (id, "expeditionId", "order", day, title, detail, points, "dayImage") SELECT gen_random_uuid()::text, id, 3, '11–13', 'Summit push', 'Move to high camp and climb Himlung Himal on the first clear window.', ARRAY[]::text[], NULL FROM "Expedition" WHERE slug='himlung-himal';
INSERT INTO "ItineraryDay" (id, "expeditionId", "order", day, title, detail, points, "dayImage") SELECT gen_random_uuid()::text, id, 4, '14–16', 'Descend & return', 'Strike base camp, trek out and fly back.', ARRAY[]::text[], NULL FROM "Expedition" WHERE slug='himlung-himal';

-- Putha Hiunchuli
INSERT INTO "Expedition" (id, "slug", "kind", "band", "name", "region", "meta", "days", "altitude", "grade", "priceUSD", "season", "tagline", "blurb", "overview", "image", "hero", "gallery", "highlights", "included", "notIncluded", "availableDates", "flagship", "featured", "published", "createdAt", "updatedAt")
VALUES (gen_random_uuid()::text, 'putha-hiunchuli', 'PEAK', '7000m', 'Putha Hiunchuli', 'Dhaulagiri · Dolpo edge', '7,246 m · 7000m peak', '28 days', '7,246 m', 'Expedition · PD+', 8200, 'Apr–May · Oct', 'The western anchor of the Dhaulagiri Himal', 'Also called Dhaulagiri VII, Putha Hiunchuli rises at the wild western end of the Dhaulagiri range on the edge of Dolpo — a quiet, scenic 7,000 m objective.', ARRAY['Putha Hiunchuli (7,246 m) is one of Nepal''s classic 7000m objectives, climbed from a base camp in the Dolpo edge with a careful acclimatisation plan and a strong local climbing crew.','We run it as a fully guided expedition — fixed lines on the technical ground, experienced Sherpa support and generous summit windows — so you can focus on the climb itself.']::text[], '/moutaineerings/putha_hiunchuli.jpg', '/moutaineerings/putha_hiunchuli.jpg', ARRAY['/gallery/Snowed%20IN.jpg','/gallery/Demali%20Summit%20Ridge.jpg','/gallery/Prepping%20Sysytems.jpg','/gallery/Mt%20Aspiring-67.jpg']::text[], ARRAY['Remote western Dhaulagiri','Quiet, low-traffic peak','Edge of the Dolpo wilderness','Glaciated summit slopes']::text[], ARRAY['All climbing & national-park permits','Lead climbing guide + Sherpa crew','Base camp & high-camp tents and meals','Group climbing hardware & fixed ropes','All ground transport & domestic flights','5% funds village schools & health posts']::text[], ARRAY['International flights to/from Nepal','Travel & high-altitude insurance','Personal trekking & climbing gear','Nepal entry visa fees','Tips for guides and porters','Personal expenses (drinks, wifi, laundry)']::text[], ARRAY['15 Mar 2026','02 Apr 2026','21 Apr 2026','12 May 2026','18 Sep 2026','06 Oct 2026']::text[], false, false, true, now(), now())
ON CONFLICT (slug) DO UPDATE SET "kind"=EXCLUDED."kind", "band"=EXCLUDED."band", "name"=EXCLUDED."name", "region"=EXCLUDED."region", "meta"=EXCLUDED."meta", "days"=EXCLUDED."days", "altitude"=EXCLUDED."altitude", "grade"=EXCLUDED."grade", "priceUSD"=EXCLUDED."priceUSD", "season"=EXCLUDED."season", "tagline"=EXCLUDED."tagline", "blurb"=EXCLUDED."blurb", "overview"=EXCLUDED."overview", "image"=EXCLUDED."image", "hero"=EXCLUDED."hero", "gallery"=EXCLUDED."gallery", "highlights"=EXCLUDED."highlights", "included"=EXCLUDED."included", "published"=true;
DELETE FROM "ItineraryDay" WHERE "expeditionId" = (SELECT id FROM "Expedition" WHERE slug='putha-hiunchuli');
INSERT INTO "ItineraryDay" (id, "expeditionId", "order", day, title, detail, points, "dayImage") SELECT gen_random_uuid()::text, id, 0, '01–02', 'Arrive & brief', 'Gear check, permits and final prep before flying out.', ARRAY[]::text[], NULL FROM "Expedition" WHERE slug='putha-hiunchuli';
INSERT INTO "ItineraryDay" (id, "expeditionId", "order", day, title, detail, points, "dayImage") SELECT gen_random_uuid()::text, id, 1, '03–06', 'Trek to base camp', 'Walk in through the Dhaulagiri approach to base camp.', ARRAY[]::text[], NULL FROM "Expedition" WHERE slug='putha-hiunchuli';
INSERT INTO "ItineraryDay" (id, "expeditionId", "order", day, title, detail, points, "dayImage") SELECT gen_random_uuid()::text, id, 2, '07–10', 'Acclimatisation rotations', 'Carry loads and sleep high to prepare for the summit.', ARRAY[]::text[], NULL FROM "Expedition" WHERE slug='putha-hiunchuli';
INSERT INTO "ItineraryDay" (id, "expeditionId", "order", day, title, detail, points, "dayImage") SELECT gen_random_uuid()::text, id, 3, '11–13', 'Summit push', 'Move to high camp and climb Putha Hiunchuli on the first clear window.', ARRAY[]::text[], NULL FROM "Expedition" WHERE slug='putha-hiunchuli';
INSERT INTO "ItineraryDay" (id, "expeditionId", "order", day, title, detail, points, "dayImage") SELECT gen_random_uuid()::text, id, 4, '14–16', 'Descend & return', 'Strike base camp, trek out and fly back.', ARRAY[]::text[], NULL FROM "Expedition" WHERE slug='putha-hiunchuli';

-- Chulu Far East
INSERT INTO "Expedition" (id, "slug", "kind", "band", "name", "region", "meta", "days", "altitude", "grade", "priceUSD", "season", "tagline", "blurb", "overview", "image", "hero", "gallery", "highlights", "included", "notIncluded", "availableDates", "flagship", "featured", "published", "createdAt", "updatedAt")
VALUES (gen_random_uuid()::text, 'chulu-far-east', 'PEAK', '6000m', 'Chulu Far East', 'Manang · Annapurna', '6,059 m · 6000m peak', '18 days', '6,059 m', 'Trekking peak · PD', 3050, 'Apr–May · Oct–Nov', 'A friendly first 6,000er on the Annapurna Circuit', 'Rising above Manang on the Annapurna Circuit, Chulu Far East is one of Nepal''s most approachable climbing peaks — a straightforward glacier ascent with a huge panorama over the Annapurnas and Tilicho.', ARRAY['Chulu Far East (6,059 m) is one of Nepal''s classic 6000m objectives, climbed from a base camp in the Annapurna with a careful acclimatisation plan and a strong local climbing crew.','We run it as a fully guided expedition — fixed lines on the technical ground, experienced Sherpa support and generous summit windows — so you can focus on the climb itself.']::text[], '/moutaineerings/chulu.jpg', '/moutaineerings/chulu.jpg', ARRAY['/gallery/Snowed%20IN.jpg','/gallery/Prepping%20Sysytems.jpg','/gallery/C2%20Ama.png','/gallery/Nepal.jpg']::text[], ARRAY['Pairs with the Annapurna Circuit','Non-technical glacier summit','Annapurna & Tilicho panorama','Superb first 6,000 m climb']::text[], ARRAY['All climbing & national-park permits','Lead climbing guide + Sherpa crew','Base camp & high-camp tents and meals','Group climbing hardware & fixed ropes','All ground transport & domestic flights','5% funds village schools & health posts']::text[], ARRAY['International flights to/from Nepal','Travel & high-altitude insurance','Personal trekking & climbing gear','Nepal entry visa fees','Tips for guides and porters','Personal expenses (drinks, wifi, laundry)']::text[], ARRAY['15 Mar 2026','02 Apr 2026','21 Apr 2026','12 May 2026','18 Sep 2026','06 Oct 2026']::text[], false, false, true, now(), now())
ON CONFLICT (slug) DO UPDATE SET "kind"=EXCLUDED."kind", "band"=EXCLUDED."band", "name"=EXCLUDED."name", "region"=EXCLUDED."region", "meta"=EXCLUDED."meta", "days"=EXCLUDED."days", "altitude"=EXCLUDED."altitude", "grade"=EXCLUDED."grade", "priceUSD"=EXCLUDED."priceUSD", "season"=EXCLUDED."season", "tagline"=EXCLUDED."tagline", "blurb"=EXCLUDED."blurb", "overview"=EXCLUDED."overview", "image"=EXCLUDED."image", "hero"=EXCLUDED."hero", "gallery"=EXCLUDED."gallery", "highlights"=EXCLUDED."highlights", "included"=EXCLUDED."included", "published"=true;
DELETE FROM "ItineraryDay" WHERE "expeditionId" = (SELECT id FROM "Expedition" WHERE slug='chulu-far-east');
INSERT INTO "ItineraryDay" (id, "expeditionId", "order", day, title, detail, points, "dayImage") SELECT gen_random_uuid()::text, id, 0, '01–02', 'Arrive & brief', 'Gear check, permits and final prep before flying out.', ARRAY[]::text[], NULL FROM "Expedition" WHERE slug='chulu-far-east';
INSERT INTO "ItineraryDay" (id, "expeditionId", "order", day, title, detail, points, "dayImage") SELECT gen_random_uuid()::text, id, 1, '03–06', 'Trek to base camp', 'Walk in through the Manang approach to base camp.', ARRAY[]::text[], NULL FROM "Expedition" WHERE slug='chulu-far-east';
INSERT INTO "ItineraryDay" (id, "expeditionId", "order", day, title, detail, points, "dayImage") SELECT gen_random_uuid()::text, id, 2, '07–10', 'Acclimatisation rotations', 'Carry loads and sleep high to prepare for the summit.', ARRAY[]::text[], NULL FROM "Expedition" WHERE slug='chulu-far-east';
INSERT INTO "ItineraryDay" (id, "expeditionId", "order", day, title, detail, points, "dayImage") SELECT gen_random_uuid()::text, id, 3, '11–13', 'Summit push', 'Move to high camp and climb Chulu Far East on the first clear window.', ARRAY[]::text[], NULL FROM "Expedition" WHERE slug='chulu-far-east';
INSERT INTO "ItineraryDay" (id, "expeditionId", "order", day, title, detail, points, "dayImage") SELECT gen_random_uuid()::text, id, 4, '14–16', 'Descend & return', 'Strike base camp, trek out and fly back.', ARRAY[]::text[], NULL FROM "Expedition" WHERE slug='chulu-far-east';

-- Pisang Peak
INSERT INTO "Expedition" (id, "slug", "kind", "band", "name", "region", "meta", "days", "altitude", "grade", "priceUSD", "season", "tagline", "blurb", "overview", "image", "hero", "gallery", "highlights", "included", "notIncluded", "availableDates", "flagship", "featured", "published", "createdAt", "updatedAt")
VALUES (gen_random_uuid()::text, 'pisang-peak', 'PEAK', '6000m', 'Pisang Peak', 'Manang · Annapurna', '6,091 m · 6000m peak', '17 days', '6,091 m', 'Trekking peak · PD+', 3100, 'Apr–May · Oct–Nov', 'A shapely pyramid above the Marsyangdi valley', 'A classic Annapurna-region trekking peak, Pisang is a clean pyramid of snow and rock climbed from a scenic high camp — a step up from the gentlest 6,000ers with a short, satisfying summit ridge.', ARRAY['Pisang Peak (6,091 m) is one of Nepal''s classic 6000m objectives, climbed from a base camp in the Annapurna with a careful acclimatisation plan and a strong local climbing crew.','We run it as a fully guided expedition — fixed lines on the technical ground, experienced Sherpa support and generous summit windows — so you can focus on the climb itself.']::text[], '/moutaineerings/pisang-peak.jpg', '/moutaineerings/pisang-peak.jpg', ARRAY['/gallery/Walking%20Khumbu.jpg','/gallery/Snowed%20IN.jpg','/gallery/Prepping%20Sysytems.jpg','/gallery/C2%20Ama.png']::text[], ARRAY['Elegant pyramid summit','Annapurna Circuit approach','Snow slope & short ridge','Great acclimatisation climb']::text[], ARRAY['All climbing & national-park permits','Lead climbing guide + Sherpa crew','Base camp & high-camp tents and meals','Group climbing hardware & fixed ropes','All ground transport & domestic flights','5% funds village schools & health posts']::text[], ARRAY['International flights to/from Nepal','Travel & high-altitude insurance','Personal trekking & climbing gear','Nepal entry visa fees','Tips for guides and porters','Personal expenses (drinks, wifi, laundry)']::text[], ARRAY['15 Mar 2026','02 Apr 2026','21 Apr 2026','12 May 2026','18 Sep 2026','06 Oct 2026']::text[], false, false, true, now(), now())
ON CONFLICT (slug) DO UPDATE SET "kind"=EXCLUDED."kind", "band"=EXCLUDED."band", "name"=EXCLUDED."name", "region"=EXCLUDED."region", "meta"=EXCLUDED."meta", "days"=EXCLUDED."days", "altitude"=EXCLUDED."altitude", "grade"=EXCLUDED."grade", "priceUSD"=EXCLUDED."priceUSD", "season"=EXCLUDED."season", "tagline"=EXCLUDED."tagline", "blurb"=EXCLUDED."blurb", "overview"=EXCLUDED."overview", "image"=EXCLUDED."image", "hero"=EXCLUDED."hero", "gallery"=EXCLUDED."gallery", "highlights"=EXCLUDED."highlights", "included"=EXCLUDED."included", "published"=true;
DELETE FROM "ItineraryDay" WHERE "expeditionId" = (SELECT id FROM "Expedition" WHERE slug='pisang-peak');
INSERT INTO "ItineraryDay" (id, "expeditionId", "order", day, title, detail, points, "dayImage") SELECT gen_random_uuid()::text, id, 0, '01–02', 'Arrive & brief', 'Gear check, permits and final prep before flying out.', ARRAY[]::text[], NULL FROM "Expedition" WHERE slug='pisang-peak';
INSERT INTO "ItineraryDay" (id, "expeditionId", "order", day, title, detail, points, "dayImage") SELECT gen_random_uuid()::text, id, 1, '03–06', 'Trek to base camp', 'Walk in through the Manang approach to base camp.', ARRAY[]::text[], NULL FROM "Expedition" WHERE slug='pisang-peak';
INSERT INTO "ItineraryDay" (id, "expeditionId", "order", day, title, detail, points, "dayImage") SELECT gen_random_uuid()::text, id, 2, '07–10', 'Acclimatisation rotations', 'Carry loads and sleep high to prepare for the summit.', ARRAY[]::text[], NULL FROM "Expedition" WHERE slug='pisang-peak';
INSERT INTO "ItineraryDay" (id, "expeditionId", "order", day, title, detail, points, "dayImage") SELECT gen_random_uuid()::text, id, 3, '11–13', 'Summit push', 'Move to high camp and climb Pisang Peak on the first clear window.', ARRAY[]::text[], NULL FROM "Expedition" WHERE slug='pisang-peak';
INSERT INTO "ItineraryDay" (id, "expeditionId", "order", day, title, detail, points, "dayImage") SELECT gen_random_uuid()::text, id, 4, '14–16', 'Descend & return', 'Strike base camp, trek out and fly back.', ARRAY[]::text[], NULL FROM "Expedition" WHERE slug='pisang-peak';

-- Ama Dablam
INSERT INTO "Expedition" (id, "slug", "kind", "band", "name", "region", "meta", "days", "altitude", "grade", "priceUSD", "season", "tagline", "blurb", "overview", "image", "hero", "gallery", "highlights", "included", "notIncluded", "availableDates", "flagship", "featured", "published", "createdAt", "updatedAt")
VALUES (gen_random_uuid()::text, 'ama-dablam', 'PEAK', '6000m', 'Ama Dablam', 'Khumbu · Everest region', '6,812 m · 6000m peak', '26 days', '6,812 m', 'Expedition · TD', 8500, 'Apr–May · Oct–Nov', 'The Matterhorn of the Himalaya', 'The most beautiful peak in the Khumbu and one of the world''s great technical objectives — Ama Dablam''s exposed south-west ridge of rock, ice and the famous ''Dablam'' hanging glacier is a serious, exhilarating climb for experienced mountaineers.', ARRAY['Ama Dablam (6,812 m) is one of Nepal''s classic 6000m objectives, climbed from a base camp in the Everest region with a careful acclimatisation plan and a strong local climbing crew.','We run it as a fully guided expedition — fixed lines on the technical ground, experienced Sherpa support and generous summit windows — so you can focus on the climb itself.']::text[], '/moutaineerings/ama-dablam.jpg', '/moutaineerings/ama-dablam.jpg', ARRAY['/gallery/C2%20Ama.png','/gallery/Carries%20on%20Ama.jpg','/gallery/Prepping%20Sysytems.jpg','/gallery/Demali%20Summit%20Ridge.jpg']::text[], ARRAY['Iconic south-west ridge','Genuinely technical climbing','Above Everest Base Camp trail','For experienced alpinists']::text[], ARRAY['All climbing & national-park permits','Lead climbing guide + Sherpa crew','Base camp & high-camp tents and meals','Group climbing hardware & fixed ropes','All ground transport & domestic flights','5% funds village schools & health posts']::text[], ARRAY['International flights to/from Nepal','Travel & high-altitude insurance','Personal trekking & climbing gear','Nepal entry visa fees','Tips for guides and porters','Personal expenses (drinks, wifi, laundry)']::text[], ARRAY['15 Mar 2026','02 Apr 2026','21 Apr 2026','12 May 2026','18 Sep 2026','06 Oct 2026']::text[], false, true, true, now(), now())
ON CONFLICT (slug) DO UPDATE SET "kind"=EXCLUDED."kind", "band"=EXCLUDED."band", "name"=EXCLUDED."name", "region"=EXCLUDED."region", "meta"=EXCLUDED."meta", "days"=EXCLUDED."days", "altitude"=EXCLUDED."altitude", "grade"=EXCLUDED."grade", "priceUSD"=EXCLUDED."priceUSD", "season"=EXCLUDED."season", "tagline"=EXCLUDED."tagline", "blurb"=EXCLUDED."blurb", "overview"=EXCLUDED."overview", "image"=EXCLUDED."image", "hero"=EXCLUDED."hero", "gallery"=EXCLUDED."gallery", "highlights"=EXCLUDED."highlights", "included"=EXCLUDED."included", "published"=true;
DELETE FROM "ItineraryDay" WHERE "expeditionId" = (SELECT id FROM "Expedition" WHERE slug='ama-dablam');
INSERT INTO "ItineraryDay" (id, "expeditionId", "order", day, title, detail, points, "dayImage") SELECT gen_random_uuid()::text, id, 0, '01–02', 'Arrive & brief', 'Gear check, permits and final prep before flying out.', ARRAY[]::text[], NULL FROM "Expedition" WHERE slug='ama-dablam';
INSERT INTO "ItineraryDay" (id, "expeditionId", "order", day, title, detail, points, "dayImage") SELECT gen_random_uuid()::text, id, 1, '03–06', 'Trek to base camp', 'Walk in through the Khumbu approach to base camp.', ARRAY[]::text[], NULL FROM "Expedition" WHERE slug='ama-dablam';
INSERT INTO "ItineraryDay" (id, "expeditionId", "order", day, title, detail, points, "dayImage") SELECT gen_random_uuid()::text, id, 2, '07–10', 'Acclimatisation rotations', 'Carry loads and sleep high to prepare for the summit.', ARRAY[]::text[], NULL FROM "Expedition" WHERE slug='ama-dablam';
INSERT INTO "ItineraryDay" (id, "expeditionId", "order", day, title, detail, points, "dayImage") SELECT gen_random_uuid()::text, id, 3, '11–13', 'Summit push', 'Move to high camp and climb Ama Dablam on the first clear window.', ARRAY[]::text[], NULL FROM "Expedition" WHERE slug='ama-dablam';
INSERT INTO "ItineraryDay" (id, "expeditionId", "order", day, title, detail, points, "dayImage") SELECT gen_random_uuid()::text, id, 4, '14–16', 'Descend & return', 'Strike base camp, trek out and fly back.', ARRAY[]::text[], NULL FROM "Expedition" WHERE slug='ama-dablam';

-- Pumori
INSERT INTO "Expedition" (id, "slug", "kind", "band", "name", "region", "meta", "days", "altitude", "grade", "priceUSD", "season", "tagline", "blurb", "overview", "image", "hero", "gallery", "highlights", "included", "notIncluded", "availableDates", "flagship", "featured", "published", "createdAt", "updatedAt")
VALUES (gen_random_uuid()::text, 'pumori', 'PEAK', '7000m', 'Pumori', 'Khumbu · Everest region', '7,161 m · 7000m peak', '34 days', '7,161 m', 'Expedition · AD+', 11500, 'Apr–May · Sep–Oct', 'Everest''s elegant neighbour above Base Camp', 'Standing directly above Everest Base Camp, Pumori is a striking, committing 7,000 m expedition on snow and ice, with an unrivalled view straight down the Khumbu icefall to Everest, Lhotse and Nuptse.', ARRAY['Pumori (7,161 m) is one of Nepal''s classic 7000m objectives, climbed from a base camp in the Everest region with a careful acclimatisation plan and a strong local climbing crew.','We run it as a fully guided expedition — fixed lines on the technical ground, experienced Sherpa support and generous summit windows — so you can focus on the climb itself.']::text[], '/moutaineerings/pumori.jpg', '/moutaineerings/pumori.jpg', ARRAY['/gallery/C2%20Ama.png','/gallery/Snowed%20IN.jpg','/gallery/Prepping%20Sysytems.jpg','/gallery/Ama%20Base%20Camp.jpg.jpeg']::text[], ARRAY['Towers over Everest Base Camp','Serious snow & ice route','Unmatched Everest views','A true expedition step-up']::text[], ARRAY['All climbing & national-park permits','Lead climbing guide + Sherpa crew','Base camp & high-camp tents and meals','Group climbing hardware & fixed ropes','All ground transport & domestic flights','5% funds village schools & health posts']::text[], ARRAY['International flights to/from Nepal','Travel & high-altitude insurance','Personal trekking & climbing gear','Nepal entry visa fees','Tips for guides and porters','Personal expenses (drinks, wifi, laundry)']::text[], ARRAY['15 Mar 2026','02 Apr 2026','21 Apr 2026','12 May 2026','18 Sep 2026','06 Oct 2026']::text[], false, false, true, now(), now())
ON CONFLICT (slug) DO UPDATE SET "kind"=EXCLUDED."kind", "band"=EXCLUDED."band", "name"=EXCLUDED."name", "region"=EXCLUDED."region", "meta"=EXCLUDED."meta", "days"=EXCLUDED."days", "altitude"=EXCLUDED."altitude", "grade"=EXCLUDED."grade", "priceUSD"=EXCLUDED."priceUSD", "season"=EXCLUDED."season", "tagline"=EXCLUDED."tagline", "blurb"=EXCLUDED."blurb", "overview"=EXCLUDED."overview", "image"=EXCLUDED."image", "hero"=EXCLUDED."hero", "gallery"=EXCLUDED."gallery", "highlights"=EXCLUDED."highlights", "included"=EXCLUDED."included", "published"=true;
DELETE FROM "ItineraryDay" WHERE "expeditionId" = (SELECT id FROM "Expedition" WHERE slug='pumori');
INSERT INTO "ItineraryDay" (id, "expeditionId", "order", day, title, detail, points, "dayImage") SELECT gen_random_uuid()::text, id, 0, '01–02', 'Arrive & brief', 'Gear check, permits and final prep before flying out.', ARRAY[]::text[], NULL FROM "Expedition" WHERE slug='pumori';
INSERT INTO "ItineraryDay" (id, "expeditionId", "order", day, title, detail, points, "dayImage") SELECT gen_random_uuid()::text, id, 1, '03–06', 'Trek to base camp', 'Walk in through the Khumbu approach to base camp.', ARRAY[]::text[], NULL FROM "Expedition" WHERE slug='pumori';
INSERT INTO "ItineraryDay" (id, "expeditionId", "order", day, title, detail, points, "dayImage") SELECT gen_random_uuid()::text, id, 2, '07–10', 'Acclimatisation rotations', 'Carry loads and sleep high to prepare for the summit.', ARRAY[]::text[], NULL FROM "Expedition" WHERE slug='pumori';
INSERT INTO "ItineraryDay" (id, "expeditionId", "order", day, title, detail, points, "dayImage") SELECT gen_random_uuid()::text, id, 3, '11–13', 'Summit push', 'Move to high camp and climb Pumori on the first clear window.', ARRAY[]::text[], NULL FROM "Expedition" WHERE slug='pumori';
INSERT INTO "ItineraryDay" (id, "expeditionId", "order", day, title, detail, points, "dayImage") SELECT gen_random_uuid()::text, id, 4, '14–16', 'Descend & return', 'Strike base camp, trek out and fly back.', ARRAY[]::text[], NULL FROM "Expedition" WHERE slug='pumori';

-- Tilicho Peak
INSERT INTO "Expedition" (id, "slug", "kind", "band", "name", "region", "meta", "days", "altitude", "grade", "priceUSD", "season", "tagline", "blurb", "overview", "image", "hero", "gallery", "highlights", "included", "notIncluded", "availableDates", "flagship", "featured", "published", "createdAt", "updatedAt")
VALUES (gen_random_uuid()::text, 'tilicho-peak', 'PEAK', '7000m', 'Tilicho Peak', 'Manang · Annapurna', '7,134 m · 7000m peak', '30 days', '7,134 m', 'Expedition · AD', 9600, 'Apr–May · Oct', 'A remote 7,000er above the world''s highest lake', 'Rising beyond Tilicho Lake in the Annapurna massif, Tilicho Peak is a quiet, seldom-climbed 7,000 m expedition — long glacier approaches and sustained snow slopes to a summit ringed by the Annapurnas and Dhaulagiri.', ARRAY['Tilicho Peak (7,134 m) is one of Nepal''s classic 7000m objectives, climbed from a base camp in the Annapurna with a careful acclimatisation plan and a strong local climbing crew.','We run it as a fully guided expedition — fixed lines on the technical ground, experienced Sherpa support and generous summit windows — so you can focus on the climb itself.']::text[], '/moutaineerings/tilicho-peak.jpg', '/moutaineerings/tilicho-peak.jpg', ARRAY['/gallery/Demali%20Summit%20Ridge.jpg','/gallery/Walking%20Khumbu.jpg','/gallery/Prepping%20Sysytems.jpg','/gallery/Nepal.jpg']::text[], ARRAY['Above famous Tilicho Lake','Low-traffic Annapurna 7,000er','Long glaciated approach','Annapurna & Dhaulagiri views']::text[], ARRAY['All climbing & national-park permits','Lead climbing guide + Sherpa crew','Base camp & high-camp tents and meals','Group climbing hardware & fixed ropes','All ground transport & domestic flights','5% funds village schools & health posts']::text[], ARRAY['International flights to/from Nepal','Travel & high-altitude insurance','Personal trekking & climbing gear','Nepal entry visa fees','Tips for guides and porters','Personal expenses (drinks, wifi, laundry)']::text[], ARRAY['15 Mar 2026','02 Apr 2026','21 Apr 2026','12 May 2026','18 Sep 2026','06 Oct 2026']::text[], false, false, true, now(), now())
ON CONFLICT (slug) DO UPDATE SET "kind"=EXCLUDED."kind", "band"=EXCLUDED."band", "name"=EXCLUDED."name", "region"=EXCLUDED."region", "meta"=EXCLUDED."meta", "days"=EXCLUDED."days", "altitude"=EXCLUDED."altitude", "grade"=EXCLUDED."grade", "priceUSD"=EXCLUDED."priceUSD", "season"=EXCLUDED."season", "tagline"=EXCLUDED."tagline", "blurb"=EXCLUDED."blurb", "overview"=EXCLUDED."overview", "image"=EXCLUDED."image", "hero"=EXCLUDED."hero", "gallery"=EXCLUDED."gallery", "highlights"=EXCLUDED."highlights", "included"=EXCLUDED."included", "published"=true;
DELETE FROM "ItineraryDay" WHERE "expeditionId" = (SELECT id FROM "Expedition" WHERE slug='tilicho-peak');
INSERT INTO "ItineraryDay" (id, "expeditionId", "order", day, title, detail, points, "dayImage") SELECT gen_random_uuid()::text, id, 0, '01–02', 'Arrive & brief', 'Gear check, permits and final prep before flying out.', ARRAY[]::text[], NULL FROM "Expedition" WHERE slug='tilicho-peak';
INSERT INTO "ItineraryDay" (id, "expeditionId", "order", day, title, detail, points, "dayImage") SELECT gen_random_uuid()::text, id, 1, '03–06', 'Trek to base camp', 'Walk in through the Manang approach to base camp.', ARRAY[]::text[], NULL FROM "Expedition" WHERE slug='tilicho-peak';
INSERT INTO "ItineraryDay" (id, "expeditionId", "order", day, title, detail, points, "dayImage") SELECT gen_random_uuid()::text, id, 2, '07–10', 'Acclimatisation rotations', 'Carry loads and sleep high to prepare for the summit.', ARRAY[]::text[], NULL FROM "Expedition" WHERE slug='tilicho-peak';
INSERT INTO "ItineraryDay" (id, "expeditionId", "order", day, title, detail, points, "dayImage") SELECT gen_random_uuid()::text, id, 3, '11–13', 'Summit push', 'Move to high camp and climb Tilicho Peak on the first clear window.', ARRAY[]::text[], NULL FROM "Expedition" WHERE slug='tilicho-peak';
INSERT INTO "ItineraryDay" (id, "expeditionId", "order", day, title, detail, points, "dayImage") SELECT gen_random_uuid()::text, id, 4, '14–16', 'Descend & return', 'Strike base camp, trek out and fly back.', ARRAY[]::text[], NULL FROM "Expedition" WHERE slug='tilicho-peak';

