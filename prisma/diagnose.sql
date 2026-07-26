-- ==========================================================================
--  HUX EXPED — production diagnostic. Paste into Neon → SQL Editor → Run.
--  Tells us EXACTLY why treks/peaks are empty while everything else works.
--  Read the four result grids it returns top to bottom.
-- ==========================================================================

-- 1) Do the columns the treks/peaks query needs actually exist?
--    Expect 7 rows: mapImage, mapNote, approach, permits, safety, seasons, featured.
--    If any are MISSING here, that's the bug — the query throws and returns [].
SELECT column_name
FROM information_schema.columns
WHERE table_name = 'Expedition'
  AND column_name IN ('mapImage','mapNote','approach','permits','safety','seasons','featured')
ORDER BY column_name;

-- 2) Do the ItineraryDay columns exist? Expect: dayImage, points, note.
SELECT column_name
FROM information_schema.columns
WHERE table_name = 'ItineraryDay'
  AND column_name IN ('dayImage','points','note')
ORDER BY column_name;

-- 3) How many expeditions are actually in the DB, by kind + published?
--    If these are 0, the rows were never seeded (a different fix — run prod-peaks.sql
--    + re-seed). If they're > 0 but the site shows none, it's the columns above.
SELECT kind, published, count(*) AS n
FROM "Expedition"
GROUP BY kind, published
ORDER BY kind, published;

-- 4) List every column that DOES exist on Expedition, so we can see what's there.
SELECT string_agg(column_name, ', ' ORDER BY column_name) AS existing_columns
FROM information_schema.columns
WHERE table_name = 'Expedition';
