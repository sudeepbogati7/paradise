-- Seed Data for JourneyPackage and JourneyDay

INSERT INTO "JourneyPackage" ("id", "slug", "country", "name", "kicker", "region", "days", "price", "hero", "gallery", "lead", "overview", "facts", "highlights", "included", "bestTime", "featured", "published", "createdAt", "updatedAt") VALUES 
('jp_bh_tb_1', 'druk-path-trek', 'Bhutan', 'Druk Path Trek', 'Paro → Thimphu · High lakes', 'Western Bhutan', '8 Days', 'from USD 2,760', '/best-of-bhutan/druk-path.jpg', ARRAY['/best-of-bhutan/druk-path.jpg', '/best-of-bhutan/bhutan-cultural.jpg']::TEXT[], 'The classic ridge walk between Bhutan''s two great valleys — alpine lakes, blue-pine forest and dzongs at either end.', ARRAY['The Druk Path is Bhutan''s most-loved short trek — a high, dry ridge route linking Paro and Thimphu over just a handful of unhurried days. You climb quickly out of the Paro valley into ancient blue-pine and rhododendron forest, then follow a chain of clear alpine lakes trout-rich and rimmed by prayer flags.', 'On clear mornings the eastern Himalaya line the horizon, Gangkhar Puensum — the world''s highest unclimbed peak — among them. Nights are spent in comfortable full-service camp, with our crew, kitchen and a warm mess tent carried and set up for you.', 'It bookends beautifully with Bhutan''s icons: the cliff-clinging Tiger''s Nest monastery above Paro before you set off, and the fortress-monastery of Thimphu when you descend.']::TEXT[], '[{"label":"Duration","value":"8 days"},{"label":"Max altitude","value":"4,235 m"},{"label":"Grade","value":"Moderate"},{"label":"Style","value":"Full-service camp"}]'::JSONB, ARRAY['Tiger''s Nest (Taktsang) monastery', 'Alpine lakes of Jimilang & Simkota', 'Views to Gangkhar Puensum', 'Paro & Thimphu dzongs']::TEXT[], ARRAY['Bhutan visa & sustainable development fee', 'All accommodation & full-service camping', 'Licensed Bhutanese guide & trek crew', 'All meals, permits and internal transfers']::TEXT[], 'Mar–May & Sep–Nov', false, true, NOW(), NOW()) ON CONFLICT ("slug") DO NOTHING;
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_1', 'jp_bh_tb_1', 0, 'Day 1', 'Arrive Paro', 'Fly into Paro''s mountain-ringed airstrip — one of the world''s most dramatic approaches — and settle into your hotel. Evening walk to Rinpung Dzong.');
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_2', 'jp_bh_tb_1', 1, 'Day 2', 'Tiger''s Nest & acclimatise', 'Hike to the Taktsang monastery clinging to a 900 m cliff, then rest and prepare for the trail.');
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_3', 'jp_bh_tb_1', 2, 'Day 3', 'Paro → Jele Dzong', 'Climb steadily out of the valley through blue-pine forest to camp beneath the ruined Jele Dzong.');
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_4', 'jp_bh_tb_1', 3, 'Day 4', 'Jele → Jangchulakha', 'Ridge walking with the first big Himalayan views; camp in high yak pasture.');
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_5', 'jp_bh_tb_1', 4, 'Day 5', 'Jangchulakha → Jimilang Tsho', 'Reach the trout-filled Jimilang lake, a highlight of the route.');
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_6', 'jp_bh_tb_1', 5, 'Day 6', 'Jimilang → Simkota Tsho', 'Over the trek''s high points past Janetso lake to camp by Simkota.');
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_7', 'jp_bh_tb_1', 6, 'Day 7', 'Descend to Thimphu', 'Cross Phume La with panoramic peaks, then drop through forest to Thimphu; farewell dinner.');
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_8', 'jp_bh_tb_1', 7, 'Day 8', 'Depart', 'Transfer to Paro for your onward flight.');

INSERT INTO "JourneyPackage" ("id", "slug", "country", "name", "kicker", "region", "days", "price", "hero", "gallery", "lead", "overview", "facts", "highlights", "included", "bestTime", "featured", "published", "createdAt", "updatedAt") VALUES 
('jp_bh_tb_2', 'paro-tshechu-festival', 'Bhutan', 'Paro Tshechu Festival', 'Masked dance · Living tradition', 'Paro Valley', '8 Days', 'from USD 2,850', '/best-of-bhutan/paro-tshechu.jpg', ARRAY['/best-of-bhutan/paro-tshechu.jpg', '/best-of-bhutan/bhutan-cultural.jpg']::TEXT[], 'Time your visit to Bhutan''s most spectacular festival — days of masked cham dances in the courtyard of Rinpung Dzong.', ARRAY['Once a year the Paro valley fills with colour for the Tshechu — a religious festival where monks and laymen perform the sacred cham, whirling masked dances that dramatise the triumph of good over evil and bless all who watch.', 'We place you in the heart of it, with reserved viewing and a guide who unpacks the meaning behind every mask and movement. On the final dawn a giant applique thangka, the Thongdrel, is unfurled across the dzong wall — seeing it is said to cleanse a lifetime of sin.', 'Around the festival we weave the essential Bhutan: the Tiger''s Nest, the capital Thimphu, and the glacial Chele La pass with its ridgeline of prayer flags.']::TEXT[], '[{"label":"Duration","value":"8 days"},{"label":"Season","value":"Spring festival"},{"label":"Grade","value":"Easy"},{"label":"Style","value":"Cultural · hotels"}]'::JSONB, ARRAY['Reserved Tshechu festival viewing', 'Dawn Thongdrel unfurling', 'Tiger''s Nest monastery', 'Chele La pass (3,988 m)']::TEXT[], ARRAY['Bhutan visa & sustainable development fee', 'Boutique & heritage hotels throughout', 'Reserved festival viewing & expert guide', 'All meals, permits and transfers']::TEXT[], 'Spring (festival dates vary)', false, true, NOW(), NOW()) ON CONFLICT ("slug") DO NOTHING;
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_9', 'jp_bh_tb_2', 0, 'Day 1', 'Arrive Paro', 'Scenic Himalayan flight into Paro; evening orientation and welcome dinner.');
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_10', 'jp_bh_tb_2', 1, 'Day 2', 'Thimphu', 'Drive to the capital — the giant Buddha Dordenma, weekend market and the crafts of the Zorig Chusum school.');
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_11', 'jp_bh_tb_2', 2, 'Day 3', 'Thimphu → Paro', 'Return over the hills, stopping at Simtokha Dzong; prepare for the festival.');
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_12', 'jp_bh_tb_2', 3, 'Day 4', 'Paro Tshechu', 'A full festival day in the dzong courtyard with reserved seating for the cham dances.');
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_13', 'jp_bh_tb_2', 4, 'Day 5', 'Thongdrel dawn', 'Pre-dawn to witness the giant Thongdrel unfurled, then a relaxed valley afternoon.');
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_14', 'jp_bh_tb_2', 5, 'Day 6', 'Tiger''s Nest', 'Hike to Taktsang, Bhutan''s spiritual heart, high on its cliff.');
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_15', 'jp_bh_tb_2', 6, 'Day 7', 'Chele La', 'Drive to Bhutan''s highest motorable pass for Himalayan views and prayer-flag ridges.');
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_16', 'jp_bh_tb_2', 7, 'Day 8', 'Depart', 'Transfer for your onward flight from Paro.');

INSERT INTO "JourneyPackage" ("id", "slug", "country", "name", "kicker", "region", "days", "price", "hero", "gallery", "lead", "overview", "facts", "highlights", "included", "bestTime", "featured", "published", "createdAt", "updatedAt") VALUES 
('jp_bh_tb_3', 'bhutan-cultural-tour', 'Bhutan', 'Bhutan Cultural Tour', 'Dzongs · Valleys · Temples', 'Western & Central Bhutan', '10 Days', 'from USD 3,540', '/best-of-bhutan/bhutan-cultural.jpg', ARRAY['/best-of-bhutan/bhutan-cultural.jpg', '/best-of-bhutan/paro-tshechu.jpg']::TEXT[], 'The unhurried grand tour — Paro, Thimphu, Punakha and the Phobjikha valley of the black-necked cranes.', ARRAY['This is Bhutan at a gentle, immersive pace: the fortress-monasteries and temples of the west, then east over the Dochula pass — 108 chortens above a sea of cloud — into the warm rice-terraced Punakha valley.', 'You''ll cross Bhutan''s most beautiful dzong at the confluence of two rivers, walk to the fertility temple of Chimi Lhakhang through paddy fields, and continue to the glacial bowl of Phobjikha, winter home of the rare black-necked cranes.', 'Throughout, you stay in characterful boutique hotels and travel with a guide steeped in Bhutanese Buddhism, history and the quiet philosophy of Gross National Happiness.']::TEXT[], '[{"label":"Duration","value":"10 days"},{"label":"Best time","value":"Year-round"},{"label":"Grade","value":"Easy"},{"label":"Style","value":"Boutique hotels"}]'::JSONB, ARRAY['Punakha Dzong at the river confluence', 'Dochula pass & 108 chortens', 'Phobjikha valley & black-necked cranes', 'Tiger''s Nest monastery']::TEXT[], ARRAY['Bhutan visa & sustainable development fee', 'Boutique & heritage hotels throughout', 'Private guide, driver & all transfers', 'All meals, permits and monument fees']::TEXT[], 'Year-round', false, true, NOW(), NOW()) ON CONFLICT ("slug") DO NOTHING;
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_17', 'jp_bh_tb_3', 0, 'Day 1', 'Arrive Paro', 'Land in Paro and ease in with a valley walk and welcome dinner.');
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_18', 'jp_bh_tb_3', 1, 'Day 2', 'Paro sights', 'Kyichu Lhakhang, the National Museum and Rinpung Dzong.');
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_19', 'jp_bh_tb_3', 2, 'Day 3', 'Thimphu', 'The capital''s Buddha Dordenma, memorial chorten and traditional crafts.');
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_20', 'jp_bh_tb_3', 3, 'Day 4', 'Dochula → Punakha', 'Cross the chorten-crowned Dochula pass into the warm Punakha valley.');
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_21', 'jp_bh_tb_3', 4, 'Day 5', 'Punakha', 'The magnificent Punakha Dzong and a paddy-field walk to Chimi Lhakhang.');
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_22', 'jp_bh_tb_3', 5, 'Day 6', 'Phobjikha valley', 'Drive to the glacial Phobjikha bowl; Gangtey monastery and crane centre.');
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_23', 'jp_bh_tb_3', 6, 'Day 7', 'Phobjikha → Paro', 'Return west through changing forest and farmland.');
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_24', 'jp_bh_tb_3', 7, 'Day 8', 'Tiger''s Nest', 'The signature hike to Taktsang monastery.');
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_25', 'jp_bh_tb_3', 8, 'Day 9', 'Paro at leisure', 'A free day for markets, a farmhouse lunch or a hot-stone bath.');
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_26', 'jp_bh_tb_3', 9, 'Day 10', 'Depart', 'Transfer for your onward flight.');

INSERT INTO "JourneyPackage" ("id", "slug", "country", "name", "kicker", "region", "days", "price", "hero", "gallery", "lead", "overview", "facts", "highlights", "included", "bestTime", "featured", "published", "createdAt", "updatedAt") VALUES 
('jp_bh_tb_4', 'bhutan-multi-sports-tour', 'Bhutan', 'Bhutan Multi Sports Tour', 'Bike · Raft · Hike', 'Western Bhutan', '11 Days', 'Price on request', '/best-of-bhutan/bhutan-multi-sports.jpg', ARRAY['/best-of-bhutan/bhutan-multi-sports.jpg', '/best-of-bhutan/druk-path.jpg']::TEXT[], 'An active take on the kingdom — mountain-bike the passes, raft the Mo Chhu and hike to the Tiger''s Nest.', ARRAY['For travellers who''d rather feel Bhutan than watch it go by, this active journey strings together the country''s best mountain-biking descents, a gentle white-water raft through the Punakha valley, and the classic hikes — all wrapped in the same rich culture.', 'You''ll freewheel down from high passes with the Himalaya ahead, paddle beneath the great Punakha Dzong, and still make time for temples, farmhouse meals and hot-stone baths to soothe tired legs.', 'Support vehicles shadow every ride, bikes and safety kit are provided, and the pace flexes to your fitness.']::TEXT[], '[{"label":"Duration","value":"11 days"},{"label":"Best time","value":"Spring & autumn"},{"label":"Grade","value":"Active · Moderate"},{"label":"Style","value":"Bike · raft · hike"}]'::JSONB, ARRAY['Mountain-bike descents from the passes', 'Rafting the Mo Chhu river', 'Tiger''s Nest & Punakha Dzong', 'Support vehicles throughout']::TEXT[], ARRAY['Bhutan visa & sustainable development fee', 'Quality bikes, helmets & safety kit', 'Rafting with certified guides', 'Support vehicle, meals, permits & transfers']::TEXT[], 'Spring & autumn', false, true, NOW(), NOW()) ON CONFLICT ("slug") DO NOTHING;
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_27', 'jp_bh_tb_4', 0, 'Day 1', 'Arrive Paro', 'Bike fitting and an easy valley spin to shake off the flight.');
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_28', 'jp_bh_tb_4', 1, 'Day 2', 'Paro rides', 'Warm-up trails and the National Museum ridge.');
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_29', 'jp_bh_tb_4', 2, 'Day 3', 'Ride to Thimphu', 'A big descent and rolling road into the capital.');
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_30', 'jp_bh_tb_4', 3, 'Day 4', 'Thimphu trails', 'Singletrack above the city and cultural highlights.');
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_31', 'jp_bh_tb_4', 4, 'Day 5', 'Dochula descent', 'Climb (or shuttle) to Dochula, then a spectacular freewheel toward Punakha.');
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_32', 'jp_bh_tb_4', 5, 'Day 6', 'Punakha rafting', 'Gentle white-water on the Mo Chhu beneath the dzong.');
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_33', 'jp_bh_tb_4', 6, 'Day 7', 'Punakha rides', 'Paddy-field trails to Chimi Lhakhang.');
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_34', 'jp_bh_tb_4', 7, 'Day 8', 'Return west', 'Ride and transfer back over the passes.');
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_35', 'jp_bh_tb_4', 8, 'Day 9', 'Tiger''s Nest hike', 'Swap the saddle for boots on the Taktsang path.');
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_36', 'jp_bh_tb_4', 9, 'Day 10', 'Rest & recover', 'Hot-stone bath, market and farewell dinner.');
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_37', 'jp_bh_tb_4', 10, 'Day 11', 'Depart', 'Transfer for your onward flight.');

INSERT INTO "JourneyPackage" ("id", "slug", "country", "name", "kicker", "region", "days", "price", "hero", "gallery", "lead", "overview", "facts", "highlights", "included", "bestTime", "featured", "published", "createdAt", "updatedAt") VALUES 
('jp_bh_tb_5', 'bhutan-vistas-tour', 'Bhutan', 'Bhutan Vistas Tour', 'Short & scenic', 'Paro & Thimphu', '5 Days', 'from USD 1,400', '/best-of-bhutan/bhutan-cultural.jpg', ARRAY['/best-of-bhutan/bhutan-cultural.jpg', '/best-of-bhutan/paro-tshechu.jpg']::TEXT[], 'Short on time, big on Bhutan — the essential highlights of Paro and Thimphu in five easy days.', ARRAY['A perfectly-formed first taste of the kingdom for travellers with a tight schedule. In five unhurried days you see the two valleys that define Bhutan — Paro and the capital Thimphu — without ever feeling rushed.', 'The centrepiece is the hike to the Tiger''s Nest, Bhutan''s most sacred monastery, balanced on its cliff. Around it we fit dzongs, temples, the giant Buddha Dordenma and a taste of Bhutanese food and craft.', 'Ideal as a standalone escape or an add-on to a Nepal or Tibet journey.']::TEXT[], '[{"label":"Duration","value":"5 days"},{"label":"Best time","value":"Year-round"},{"label":"Grade","value":"Easy"},{"label":"Style","value":"Cultural · hotels"}]'::JSONB, ARRAY['Tiger''s Nest monastery hike', 'Buddha Dordenma, Thimphu', 'Rinpung & Thimphu dzongs', 'Great as a Nepal/Tibet add-on']::TEXT[], ARRAY['Bhutan visa & sustainable development fee', 'Comfortable hotels throughout', 'Private guide, driver & transfers', 'All meals, permits and monument fees']::TEXT[], 'Year-round', false, true, NOW(), NOW()) ON CONFLICT ("slug") DO NOTHING;
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_38', 'jp_bh_tb_5', 0, 'Day 1', 'Arrive Paro', 'Scenic flight in; gentle valley walk and welcome dinner.');
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_39', 'jp_bh_tb_5', 1, 'Day 2', 'Thimphu', 'Buddha Dordenma, memorial chorten and the capital''s crafts.');
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_40', 'jp_bh_tb_5', 2, 'Day 3', 'Paro sights', 'Kyichu Lhakhang, the museum and Rinpung Dzong.');
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_41', 'jp_bh_tb_5', 3, 'Day 4', 'Tiger''s Nest', 'The signature hike to Taktsang monastery.');
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_42', 'jp_bh_tb_5', 4, 'Day 5', 'Depart', 'Transfer for your onward flight.');

INSERT INTO "JourneyPackage" ("id", "slug", "country", "name", "kicker", "region", "days", "price", "hero", "gallery", "lead", "overview", "facts", "highlights", "included", "bestTime", "featured", "published", "createdAt", "updatedAt") VALUES 
('jp_bh_tb_6', 'hidden-valley-trek', 'Bhutan', 'Hidden Valley Trek', 'Laya · Remote north', 'Northern Bhutan', '11 Days', 'from USD 3,900', '/best-of-bhutan/druk-path.jpg', ARRAY['/best-of-bhutan/druk-path.jpg', '/best-of-bhutan/bhutan-multi-sports.jpg']::TEXT[], 'Deep into Bhutan''s roadless north to the highland village of Laya, home of the yak-herding Layap people.', ARRAY['This is the wilder Bhutan — a demanding, deeply rewarding route into the high country toward Laya, one of the kingdom''s most remote and culturally distinct villages, where the Layap people still herd yaks and wear their conical bamboo hats.', 'The route goes through old-growth forest and high pasture, past army-guarded frontier country and the hot springs of Gasa, with the great peaks of the northern border — Masagang, Tsendagang — as a constant horizon.', 'It''s a full-service camping journey with a full crew, and it rewards the effort with a rare window into a Himalayan culture few outsiders reach.']::TEXT[], '[{"label":"Duration","value":"11 days"},{"label":"Max altitude","value":"4,700 m"},{"label":"Grade","value":"Strenuous"},{"label":"Style","value":"Full-service camp"}]'::JSONB, ARRAY['The highland village of Laya', 'Layap culture & yak herders', 'Gasa hot springs', 'Northern border peaks']::TEXT[], ARRAY['Bhutan visa & sustainable development fee', 'Full-service camping & hotels in Paro', 'Licensed guide, cook and crew', 'All meals, permits and transfers']::TEXT[], 'Apr–Jun & Sep–Oct', false, true, NOW(), NOW()) ON CONFLICT ("slug") DO NOTHING;
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_43', 'jp_bh_tb_6', 0, 'Day 1', 'Arrive Paro', 'Arrival, briefing and the Tiger''s Nest acclimatisation hike.');
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_44', 'jp_bh_tb_6', 1, 'Day 2', 'Drive to Gasa', 'Long scenic drive to the trailhead in the north.');
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_45', 'jp_bh_tb_6', 2, 'Day 3', 'Gasa hot springs', 'Soak in the famous tshachu before the route begins.');
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_46', 'jp_bh_tb_6', 3, 'Day 4', 'Into the forest', 'Go through old-growth forest to the first high camp.');
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_47', 'jp_bh_tb_6', 4, 'Day 5', 'High pasture', 'Yak country and widening mountain views.');
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_48', 'jp_bh_tb_6', 5, 'Day 6', 'Toward Laya', 'Cross a high shoulder with border peaks ahead.');
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_49', 'jp_bh_tb_6', 6, 'Day 7', 'Laya village', 'Arrive in Laya; time with the Layap community.');
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_50', 'jp_bh_tb_6', 7, 'Day 8', 'Laya rest day', 'Explore, or a short walk to viewpoints and shrines.');
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_51', 'jp_bh_tb_6', 8, 'Day 9', 'Descend', 'Retrace toward the road-head, camping en route.');
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_52', 'jp_bh_tb_6', 9, 'Day 10', 'Return to Paro', 'Drive back to the Paro valley; farewell dinner.');
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_53', 'jp_bh_tb_6', 10, 'Day 11', 'Depart', 'Transfer for your onward flight.');

INSERT INTO "JourneyPackage" ("id", "slug", "country", "name", "kicker", "region", "days", "price", "hero", "gallery", "lead", "overview", "facts", "highlights", "included", "bestTime", "featured", "published", "createdAt", "updatedAt") VALUES 
('jp_bh_tb_7', 'kailash-mansarovar-yatra', 'Tibet', 'Kailash Mansarovar Yatra', 'Sacred kora · Far west Tibet', 'Ngari, Western Tibet', '16 Days', 'from USD 3,200', '/best-of-tibet/kailash-mansarovar.webp', ARRAY['/best-of-tibet/kailash-mansarovar.webp']::TEXT[], 'The great pilgrimage to Mount Kailash and Lake Mansarovar — the spiritual axis of four faiths.', ARRAY['Mount Kailash is holy to Hindus, Buddhists, Jains and Bön alike — the mythic centre of the world. This journey takes you across the vast Tibetan plateau to its foot, and around it on the three-day kora, the pilgrimage circuit that devotees believe cleanses the sins of a lifetime.', 'En route you camp beside the turquoise Lake Mansarovar, the highest freshwater lake of its size on earth, and cross the 5,630 m Dolma La — the physical and spiritual high point of the route.', 'This is a serious high-altitude journey through remote country. We build in careful acclimatisation, carry oxygen and a comprehensive medical kit, and travel with experienced Tibet specialists.']::TEXT[], '[{"label":"Duration","value":"16 days"},{"label":"Max altitude","value":"5,630 m"},{"label":"Grade","value":"Strenuous"},{"label":"Style","value":"Overland + kora"}]'::JSONB, ARRAY['The 3-day Kailash kora', 'Dolma La pass (5,630 m)', 'Sacred Lake Mansarovar', 'The Tibetan plateau overland']::TEXT[], ARRAY['Tibet travel & Kailash area permits', 'Overland transport & support vehicle', 'Guide, cook, camping & lodge nights', 'Oxygen, medical kit and all meals on tour']::TEXT[], 'May–Sep', false, true, NOW(), NOW()) ON CONFLICT ("slug") DO NOTHING;
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_54', 'jp_bh_tb_7', 0, 'Day 1–2', 'Kathmandu', 'Arrival, briefing, permit processing and preparation.');
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_55', 'jp_bh_tb_7', 1, 'Day 3', 'Drive to the border', 'Overland to the Tibet frontier and first plateau night.');
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_56', 'jp_bh_tb_7', 2, 'Day 4–6', 'Acclimatise & drive west', 'Cross the plateau via Saga with acclimatisation stops.');
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_57', 'jp_bh_tb_7', 3, 'Day 7', 'Lake Mansarovar', 'Reach the sacred lake; ritual bath and camp on its shore.');
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_58', 'jp_bh_tb_7', 4, 'Day 8', 'Darchen', 'Drive to the kora trailhead at the foot of Kailash.');
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_59', 'jp_bh_tb_7', 5, 'Day 9', 'Kora day 1', 'Walk to Dirapuk with the north face of Kailash above you.');
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_60', 'jp_bh_tb_7', 6, 'Day 10', 'Kora day 2 · Dolma La', 'The hardest and holiest day, over the 5,630 m pass.');
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_61', 'jp_bh_tb_7', 7, 'Day 11', 'Kora day 3', 'Complete the circuit back to Darchen.');
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_62', 'jp_bh_tb_7', 8, 'Day 12–15', 'Return overland', 'Retrace across the plateau to the border and Kathmandu.');
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_63', 'jp_bh_tb_7', 9, 'Day 16', 'Depart', 'Transfer for your onward flight from Kathmandu.');

INSERT INTO "JourneyPackage" ("id", "slug", "country", "name", "kicker", "region", "days", "price", "hero", "gallery", "lead", "overview", "facts", "highlights", "included", "bestTime", "featured", "published", "createdAt", "updatedAt") VALUES 
('jp_bh_tb_8', 'lhasa-tour', 'Tibet', 'Lhasa Tour from Kathmandu', 'Potala · Jokhang · Roof of the world', 'Central Tibet', '10 Days', 'from USD 1,275', '/best-of-tibet/lhasa-overland.jpg', ARRAY['/best-of-tibet/lhasa-overland.jpg']::TEXT[], 'Fly to the roof of the world for the Potala Palace, the Jokhang and the pilgrim streets of old Lhasa.', ARRAY['A comfortable introduction to Tibet centred on its extraordinary capital. You fly into Lhasa and give yourself time to acclimatise while exploring the greatest monuments of Tibetan Buddhism.', 'The towering Potala Palace, once the Dalai Lama''s winter home, dominates the skyline; the Jokhang temple is the faith''s holiest, ringed by the ever-turning pilgrim circuit of the Barkhor. You''ll also visit the great monastic universities of Sera and Drepung.', 'It''s an easy-paced, hotel-based journey with expert Tibetan guides and all the permits and logistics of travel in Tibet taken care of.']::TEXT[], '[{"label":"Duration","value":"10 days"},{"label":"Max altitude","value":"3,650 m"},{"label":"Grade","value":"Easy"},{"label":"Style","value":"Cultural · hotels"}]'::JSONB, ARRAY['The Potala Palace', 'Jokhang temple & Barkhor circuit', 'Sera & Drepung monasteries', 'Fly in, gentle acclimatisation']::TEXT[], ARRAY['Tibet travel permit & visa support', 'Flights Kathmandu–Lhasa–Kathmandu', 'Hotels, guide and all transfers', 'Monument fees and listed meals']::TEXT[], 'Apr–Oct', false, true, NOW(), NOW()) ON CONFLICT ("slug") DO NOTHING;
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_64', 'jp_bh_tb_8', 0, 'Day 1', 'Kathmandu', 'Arrival and Tibet permit briefing.');
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_65', 'jp_bh_tb_8', 1, 'Day 2', 'Fly to Lhasa', 'Spectacular Himalayan flight; rest to acclimatise.');
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_66', 'jp_bh_tb_8', 2, 'Day 3', 'Potala Palace', 'The former winter palace of the Dalai Lamas.');
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_67', 'jp_bh_tb_8', 3, 'Day 4', 'Jokhang & Barkhor', 'Tibet''s holiest temple and the pilgrim market circuit.');
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_68', 'jp_bh_tb_8', 4, 'Day 5', 'Sera & Drepung', 'The great monastic universities; monk debates at Sera.');
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_69', 'jp_bh_tb_8', 5, 'Day 6', 'Lhasa at leisure', 'Free time or optional Ganden monastery excursion.');
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_70', 'jp_bh_tb_8', 6, 'Day 7', 'Namtso Lake', 'Day trip to the sacred high-altitude lake.');
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_71', 'jp_bh_tb_8', 7, 'Day 8', 'Return to Lhasa', 'Drive back with plateau views.');
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_72', 'jp_bh_tb_8', 8, 'Day 9', 'Fly to Kathmandu', 'Return over the Himalaya.');
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_73', 'jp_bh_tb_8', 9, 'Day 10', 'Depart', 'Transfer for your onward flight.');

INSERT INTO "JourneyPackage" ("id", "slug", "country", "name", "kicker", "region", "days", "price", "hero", "gallery", "lead", "overview", "facts", "highlights", "included", "bestTime", "featured", "published", "createdAt", "updatedAt") VALUES 
('jp_bh_tb_9', 'kathmandu-lhasa-overland-ebc', 'Tibet', 'Kathmandu to Lhasa Overland with EBC', 'Friendship Highway · Everest north', 'Central & Southern Tibet', '15 Days', 'from USD 2,180', '/best-of-tibet/lhasa-withebc.jpg', ARRAY['/best-of-tibet/lhasa-withebc.jpg']::TEXT[], 'The legendary overland across the plateau — Everest''s north face, high passes and the road to Lhasa.', ARRAY['One of the world''s great road journeys: the Friendship Highway from the Nepal border across the Tibetan plateau to Lhasa, taking in the north side of Everest along the way.', 'You''ll stand at Rongbuk, the world''s highest monastery, with the sheer north face of Everest filling the valley, cross a string of 5,000 m passes strung with prayer flags, and pass the turquoise Yamdrok lake and the historic towns of Gyantse and Shigatse.', 'Careful acclimatisation is built into the route, which climbs gradually as it heads east — ending in Lhasa with its great palaces and temples.']::TEXT[], '[{"label":"Duration","value":"15 days"},{"label":"Max altitude","value":"5,200 m (EBC)"},{"label":"Grade","value":"Moderate"},{"label":"Style","value":"Overland"}]'::JSONB, ARRAY['Everest north face at Rongbuk', 'Friendship Highway high passes', 'Yamdrok & the town of Gyantse', 'Ends in Lhasa']::TEXT[], ARRAY['Tibet travel permits & visa support', 'Overland transport & Lhasa–Kathmandu flight', 'Hotels, guesthouses and guide', 'Monument fees and listed meals']::TEXT[], 'Apr–Oct', false, true, NOW(), NOW()) ON CONFLICT ("slug") DO NOTHING;
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_74', 'jp_bh_tb_9', 0, 'Day 1–2', 'Kathmandu', 'Arrival, permits and preparation.');
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_75', 'jp_bh_tb_9', 1, 'Day 3', 'Drive to the border', 'Overland to the Tibet frontier.');
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_76', 'jp_bh_tb_9', 2, 'Day 4–5', 'Onto the plateau', 'Climb to Nyalam and Tingri with acclimatisation.');
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_77', 'jp_bh_tb_9', 3, 'Day 6', 'Everest Base Camp', 'Rongbuk monastery and the north face of Everest.');
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_78', 'jp_bh_tb_9', 4, 'Day 7–8', 'Shigatse', 'Tashilhunpo monastery, seat of the Panchen Lama.');
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_79', 'jp_bh_tb_9', 5, 'Day 9', 'Gyantse', 'The Kumbum stupa and old fortress town.');
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_80', 'jp_bh_tb_9', 6, 'Day 10', 'Yamdrok Lake → Lhasa', 'Over the Kamba La to the turquoise lake, then into Lhasa.');
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_81', 'jp_bh_tb_9', 7, 'Day 11–13', 'Lhasa', 'Potala, Jokhang, Sera and Drepung.');
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_82', 'jp_bh_tb_9', 8, 'Day 14', 'Fly to Kathmandu', 'Return over the Himalaya.');
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_83', 'jp_bh_tb_9', 9, 'Day 15', 'Depart', 'Transfer for your onward flight.');

INSERT INTO "JourneyPackage" ("id", "slug", "country", "name", "kicker", "region", "days", "price", "hero", "gallery", "lead", "overview", "facts", "highlights", "included", "bestTime", "featured", "published", "createdAt", "updatedAt") VALUES 
('jp_bh_tb_10', 'tibet-everest-base-camp', 'Tibet', 'Tibet Everest Base Camp Tour', 'North face · Rongbuk', 'Southern Tibet', '14 Days', 'from USD 1,050', '/best-of-tibet/tibet-everest-base-camp.webp', ARRAY['/best-of-tibet/tibet-everest-base-camp.webp']::TEXT[], 'Drive to the foot of Everest''s dramatic north face and the world''s highest monastery at Rongbuk.', ARRAY['For many, the Tibet side of Everest is the more spectacular — you drive almost to its foot and stand before the sheer, unbroken north face rising more than 3,000 m above you.', 'The journey crosses the plateau via Shigatse and Tingri, over high prayer-flag passes, to Rongbuk monastery and the base-camp viewpoint. Sunset and sunrise on the face, and the night sky at altitude, are unforgettable.', 'It''s a comfortable overland tour — no extended walking required to reach the viewpoint — with acclimatisation built in and all Tibet logistics handled.']::TEXT[], '[{"label":"Duration","value":"14 days"},{"label":"Max altitude","value":"5,200 m"},{"label":"Grade","value":"Easy–Moderate"},{"label":"Style","value":"Overland"}]'::JSONB, ARRAY['Everest north face up close', 'Rongbuk — highest monastery on earth', 'Plateau passes & Tingri', 'No extended walking required']::TEXT[], ARRAY['Tibet travel permits & visa support', 'Overland transport & return flight', 'Hotels, guesthouses and guide', 'Monument fees and listed meals']::TEXT[], 'Apr–Oct', false, true, NOW(), NOW()) ON CONFLICT ("slug") DO NOTHING;
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_84', 'jp_bh_tb_10', 0, 'Day 1–2', 'Kathmandu', 'Arrival and permits.');
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_85', 'jp_bh_tb_10', 1, 'Day 3', 'To the border', 'Overland to the Tibet frontier.');
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_86', 'jp_bh_tb_10', 2, 'Day 4–5', 'Nyalam & Tingri', 'Climb onto the plateau with acclimatisation days.');
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_87', 'jp_bh_tb_10', 3, 'Day 6', 'Everest Base Camp', 'Rongbuk monastery and the north-face viewpoint.');
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_88', 'jp_bh_tb_10', 4, 'Day 7', 'Sunrise on Everest', 'Dawn on the face before continuing.');
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_89', 'jp_bh_tb_10', 5, 'Day 8–10', 'Shigatse & Gyantse', 'Tashilhunpo, the Kumbum and old towns.');
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_90', 'jp_bh_tb_10', 6, 'Day 11–12', 'Lhasa', 'Potala, Jokhang and the monasteries.');
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_91', 'jp_bh_tb_10', 7, 'Day 13', 'Fly to Kathmandu', 'Return over the Himalaya.');
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_92', 'jp_bh_tb_10', 8, 'Day 14', 'Depart', 'Transfer for your onward flight.');

INSERT INTO "JourneyPackage" ("id", "slug", "country", "name", "kicker", "region", "days", "price", "hero", "gallery", "lead", "overview", "facts", "highlights", "included", "bestTime", "featured", "published", "createdAt", "updatedAt") VALUES 
('jp_bh_tb_11', 'lhasa-overland-tour', 'Tibet', 'Lhasa Overland Tour from Kathmandu', 'Plateau crossing · Great towns', 'Central & Southern Tibet', '13 Days', 'from USD 1,970', '/best-of-tibet/lhasa-overland.jpg', ARRAY['/best-of-tibet/lhasa-overland.jpg']::TEXT[], 'The classic overland to Lhasa via Yamdrok Lake, Gyantse and Shigatse — without the Everest detour.', ARRAY['A slightly gentler cousin of the EBC overland, this route follows the Friendship Highway to Lhasa taking in the plateau''s finest towns and lakes, but without the higher Everest side-trip.', 'You''ll cross the Kamba La to the electric-turquoise Yamdrok Lake, visit the tiered Kumbum stupa at Gyantse and the great Tashilhunpo monastery at Shigatse, then arrive in Lhasa for its palaces and temples.', 'The gradual climb east aids acclimatisation, and every permit and logistic of overland Tibet travel is arranged for you.']::TEXT[], '[{"label":"Duration","value":"13 days"},{"label":"Max altitude","value":"4,990 m (Kamba La)"},{"label":"Grade","value":"Easy–Moderate"},{"label":"Style","value":"Overland"}]'::JSONB, ARRAY['Turquoise Yamdrok Lake', 'Gyantse Kumbum stupa', 'Tashilhunpo monastery, Shigatse', 'Ends in Lhasa']::TEXT[], ARRAY['Tibet travel permits & visa support', 'Overland transport & return flight', 'Hotels, guesthouses and guide', 'Monument fees and listed meals']::TEXT[], 'Apr–Oct', false, true, NOW(), NOW()) ON CONFLICT ("slug") DO NOTHING;
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_93', 'jp_bh_tb_11', 0, 'Day 1–2', 'Kathmandu', 'Arrival and permits.');
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_94', 'jp_bh_tb_11', 1, 'Day 3', 'To the border', 'Overland to the Tibet frontier.');
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_95', 'jp_bh_tb_11', 2, 'Day 4–5', 'Onto the plateau', 'Nyalam and Tingri with acclimatisation.');
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_96', 'jp_bh_tb_11', 3, 'Day 6', 'Shigatse', 'Tashilhunpo monastery.');
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_97', 'jp_bh_tb_11', 4, 'Day 7', 'Gyantse', 'The Kumbum stupa and fortress.');
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_98', 'jp_bh_tb_11', 5, 'Day 8', 'Yamdrok Lake → Lhasa', 'Over the Kamba La to the lake, then into Lhasa.');
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_99', 'jp_bh_tb_11', 6, 'Day 9–11', 'Lhasa', 'Potala, Jokhang, Sera and Drepung.');
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_100', 'jp_bh_tb_11', 7, 'Day 12', 'Fly to Kathmandu', 'Return over the Himalaya.');
INSERT INTO "JourneyDay" ("id", "packageId", "order", "day", "title", "text") VALUES 
('jd_bh_tb_101', 'jp_bh_tb_11', 8, 'Day 13', 'Depart', 'Transfer for your onward flight.');

