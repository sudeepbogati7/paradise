/**
 * Seeds JourneyPackage + JourneyDay from the existing static journeys.ts data.
 * Run once with: npx tsx prisma/seedJourneys.ts
 *
 * Safe to re-run — skips any slug that already exists.
 */

import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

type JourneyDay = { day: string; title: string; text: string };

const journeys: {
  slug: string;
  country: "Bhutan" | "Tibet";
  name: string;
  kicker: string;
  region: string;
  days: string;
  price: string;
  hero: string;
  gallery: string[];
  lead: string;
  overview: string[];
  facts: { label: string; value: string }[];
  highlights: string[];
  itinerary: JourneyDay[];
  included: string[];
  bestTime: string;
}[] = [
  // ──────────────────────── BHUTAN ────────────────────────
  {
    slug: "druk-path-trek",
    country: "Bhutan",
    name: "Druk Path Trek",
    kicker: "Paro → Thimphu · High lakes",
    region: "Western Bhutan",
    days: "8 Days",
    price: "from USD 2,760",
    hero: "/best-of-bhutan/druk-path.jpg",
    gallery: ["/best-of-bhutan/druk-path.jpg", "/best-of-bhutan/bhutan-cultural.jpg"],
    lead: "The classic ridge walk between Bhutan's two great valleys — alpine lakes, blue-pine forest and dzongs at either end.",
    overview: [
      "The Druk Path is Bhutan's most-loved short trek — a high, dry ridge route linking Paro and Thimphu over just a handful of unhurried days. You climb quickly out of the Paro valley into ancient blue-pine and rhododendron forest, then follow a chain of clear alpine lakes trout-rich and rimmed by prayer flags.",
      "On clear mornings the eastern Himalaya line the horizon, Gangkhar Puensum — the world's highest unclimbed peak — among them. Nights are spent in comfortable full-service camp, with our crew, kitchen and a warm mess tent carried and set up for you.",
      "It bookends beautifully with Bhutan's icons: the cliff-clinging Tiger's Nest monastery above Paro before you set off, and the fortress-monastery of Thimphu when you descend.",
    ],
    facts: [
      { label: "Duration", value: "8 days" },
      { label: "Max altitude", value: "4,235 m" },
      { label: "Grade", value: "Moderate" },
      { label: "Style", value: "Full-service camp" },
    ],
    highlights: [
      "Tiger's Nest (Taktsang) monastery",
      "Alpine lakes of Jimilang & Simkota",
      "Views to Gangkhar Puensum",
      "Paro & Thimphu dzongs",
    ],
    itinerary: [
      { day: "Day 1", title: "Arrive Paro", text: "Fly into Paro's mountain-ringed airstrip — one of the world's most dramatic approaches — and settle into your hotel. Evening walk to Rinpung Dzong." },
      { day: "Day 2", title: "Tiger's Nest & acclimatise", text: "Hike to the Taktsang monastery clinging to a 900 m cliff, then rest and prepare for the trail." },
      { day: "Day 3", title: "Paro → Jele Dzong", text: "Climb steadily out of the valley through blue-pine forest to camp beneath the ruined Jele Dzong." },
      { day: "Day 4", title: "Jele → Jangchulakha", text: "Ridge walking with the first big Himalayan views; camp in high yak pasture." },
      { day: "Day 5", title: "Jangchulakha → Jimilang Tsho", text: "Reach the trout-filled Jimilang lake, a highlight of the route." },
      { day: "Day 6", title: "Jimilang → Simkota Tsho", text: "Over the trek's high points past Janetso lake to camp by Simkota." },
      { day: "Day 7", title: "Descend to Thimphu", text: "Cross Phume La with panoramic peaks, then drop through forest to Thimphu; farewell dinner." },
      { day: "Day 8", title: "Depart", text: "Transfer to Paro for your onward flight." },
    ],
    included: [
      "Bhutan visa & sustainable development fee",
      "All accommodation & full-service camping",
      "Licensed Bhutanese guide & trek crew",
      "All meals, permits and internal transfers",
    ],
    bestTime: "Mar–May & Sep–Nov",
  },
  {
    slug: "paro-tshechu-festival",
    country: "Bhutan",
    name: "Paro Tshechu Festival",
    kicker: "Masked dance · Living tradition",
    region: "Paro Valley",
    days: "8 Days",
    price: "from USD 2,850",
    hero: "/best-of-bhutan/paro-tshechu.jpg",
    gallery: ["/best-of-bhutan/paro-tshechu.jpg", "/best-of-bhutan/bhutan-cultural.jpg"],
    lead: "Time your visit to Bhutan's most spectacular festival — days of masked cham dances in the courtyard of Rinpung Dzong.",
    overview: [
      "Once a year the Paro valley fills with colour for the Tshechu — a religious festival where monks and laymen perform the sacred cham, whirling masked dances that dramatise the triumph of good over evil and bless all who watch.",
      "We place you in the heart of it, with reserved viewing and a guide who unpacks the meaning behind every mask and movement. On the final dawn a giant applique thangka, the Thongdrel, is unfurled across the dzong wall — seeing it is said to cleanse a lifetime of sin.",
      "Around the festival we weave the essential Bhutan: the Tiger's Nest, the capital Thimphu, and the glacial Chele La pass with its ridgeline of prayer flags.",
    ],
    facts: [
      { label: "Duration", value: "8 days" },
      { label: "Season", value: "Spring festival" },
      { label: "Grade", value: "Easy" },
      { label: "Style", value: "Cultural · hotels" },
    ],
    highlights: [
      "Reserved Tshechu festival viewing",
      "Dawn Thongdrel unfurling",
      "Tiger's Nest monastery",
      "Chele La pass (3,988 m)",
    ],
    itinerary: [
      { day: "Day 1", title: "Arrive Paro", text: "Scenic Himalayan flight into Paro; evening orientation and welcome dinner." },
      { day: "Day 2", title: "Thimphu", text: "Drive to the capital — the giant Buddha Dordenma, weekend market and the crafts of the Zorig Chusum school." },
      { day: "Day 3", title: "Thimphu → Paro", text: "Return over the hills, stopping at Simtokha Dzong; prepare for the festival." },
      { day: "Day 4", title: "Paro Tshechu", text: "A full festival day in the dzong courtyard with reserved seating for the cham dances." },
      { day: "Day 5", title: "Thongdrel dawn", text: "Pre-dawn to witness the giant Thongdrel unfurled, then a relaxed valley afternoon." },
      { day: "Day 6", title: "Tiger's Nest", text: "Hike to Taktsang, Bhutan's spiritual heart, high on its cliff." },
      { day: "Day 7", title: "Chele La", text: "Drive to Bhutan's highest motorable pass for Himalayan views and prayer-flag ridges." },
      { day: "Day 8", title: "Depart", text: "Transfer for your onward flight from Paro." },
    ],
    included: [
      "Bhutan visa & sustainable development fee",
      "Boutique & heritage hotels throughout",
      "Reserved festival viewing & expert guide",
      "All meals, permits and transfers",
    ],
    bestTime: "Spring (festival dates vary)",
  },
  {
    slug: "bhutan-cultural-tour",
    country: "Bhutan",
    name: "Bhutan Cultural Tour",
    kicker: "Dzongs · Valleys · Temples",
    region: "Western & Central Bhutan",
    days: "10 Days",
    price: "from USD 3,540",
    hero: "/best-of-bhutan/bhutan-cultural.jpg",
    gallery: ["/best-of-bhutan/bhutan-cultural.jpg", "/best-of-bhutan/paro-tshechu.jpg"],
    lead: "The unhurried grand tour — Paro, Thimphu, Punakha and the Phobjikha valley of the black-necked cranes.",
    overview: [
      "This is Bhutan at a gentle, immersive pace: the fortress-monasteries and temples of the west, then east over the Dochula pass — 108 chortens above a sea of cloud — into the warm rice-terraced Punakha valley.",
      "You'll cross Bhutan's most beautiful dzong at the confluence of two rivers, walk to the fertility temple of Chimi Lhakhang through paddy fields, and continue to the glacial bowl of Phobjikha, winter home of the rare black-necked cranes.",
      "Throughout, you stay in characterful boutique hotels and travel with a guide steeped in Bhutanese Buddhism, history and the quiet philosophy of Gross National Happiness.",
    ],
    facts: [
      { label: "Duration", value: "10 days" },
      { label: "Best time", value: "Year-round" },
      { label: "Grade", value: "Easy" },
      { label: "Style", value: "Boutique hotels" },
    ],
    highlights: [
      "Punakha Dzong at the river confluence",
      "Dochula pass & 108 chortens",
      "Phobjikha valley & black-necked cranes",
      "Tiger's Nest monastery",
    ],
    itinerary: [
      { day: "Day 1", title: "Arrive Paro", text: "Land in Paro and ease in with a valley walk and welcome dinner." },
      { day: "Day 2", title: "Paro sights", text: "Kyichu Lhakhang, the National Museum and Rinpung Dzong." },
      { day: "Day 3", title: "Thimphu", text: "The capital's Buddha Dordenma, memorial chorten and traditional crafts." },
      { day: "Day 4", title: "Dochula → Punakha", text: "Cross the chorten-crowned Dochula pass into the warm Punakha valley." },
      { day: "Day 5", title: "Punakha", text: "The magnificent Punakha Dzong and a paddy-field walk to Chimi Lhakhang." },
      { day: "Day 6", title: "Phobjikha valley", text: "Drive to the glacial Phobjikha bowl; Gangtey monastery and crane centre." },
      { day: "Day 7", title: "Phobjikha → Paro", text: "Return west through changing forest and farmland." },
      { day: "Day 8", title: "Tiger's Nest", text: "The signature hike to Taktsang monastery." },
      { day: "Day 9", title: "Paro at leisure", text: "A free day for markets, a farmhouse lunch or a hot-stone bath." },
      { day: "Day 10", title: "Depart", text: "Transfer for your onward flight." },
    ],
    included: [
      "Bhutan visa & sustainable development fee",
      "Boutique & heritage hotels throughout",
      "Private guide, driver & all transfers",
      "All meals, permits and monument fees",
    ],
    bestTime: "Year-round",
  },
  {
    slug: "bhutan-multi-sports-tour",
    country: "Bhutan",
    name: "Bhutan Multi Sports Tour",
    kicker: "Bike · Raft · Hike",
    region: "Western Bhutan",
    days: "11 Days",
    price: "Price on request",
    hero: "/best-of-bhutan/bhutan-multi-sports.jpg",
    gallery: ["/best-of-bhutan/bhutan-multi-sports.jpg", "/best-of-bhutan/druk-path.jpg"],
    lead: "An active take on the kingdom — mountain-bike the passes, raft the Mo Chhu and hike to the Tiger's Nest.",
    overview: [
      "For travellers who'd rather feel Bhutan than watch it go by, this active journey strings together the country's best mountain-biking descents, a gentle white-water raft through the Punakha valley, and the classic hikes — all wrapped in the same rich culture.",
      "You'll freewheel down from high passes with the Himalaya ahead, paddle beneath the great Punakha Dzong, and still make time for temples, farmhouse meals and hot-stone baths to soothe tired legs.",
      "Support vehicles shadow every ride, bikes and safety kit are provided, and the pace flexes to your fitness.",
    ],
    facts: [
      { label: "Duration", value: "11 days" },
      { label: "Best time", value: "Spring & autumn" },
      { label: "Grade", value: "Active · Moderate" },
      { label: "Style", value: "Bike · raft · hike" },
    ],
    highlights: [
      "Mountain-bike descents from the passes",
      "Rafting the Mo Chhu river",
      "Tiger's Nest & Punakha Dzong",
      "Support vehicles throughout",
    ],
    itinerary: [
      { day: "Day 1", title: "Arrive Paro", text: "Bike fitting and an easy valley spin to shake off the flight." },
      { day: "Day 2", title: "Paro rides", text: "Warm-up trails and the National Museum ridge." },
      { day: "Day 3", title: "Ride to Thimphu", text: "A big descent and rolling road into the capital." },
      { day: "Day 4", title: "Thimphu trails", text: "Singletrack above the city and cultural highlights." },
      { day: "Day 5", title: "Dochula descent", text: "Climb (or shuttle) to Dochula, then a spectacular freewheel toward Punakha." },
      { day: "Day 6", title: "Punakha rafting", text: "Gentle white-water on the Mo Chhu beneath the dzong." },
      { day: "Day 7", title: "Punakha rides", text: "Paddy-field trails to Chimi Lhakhang." },
      { day: "Day 8", title: "Return west", text: "Ride and transfer back over the passes." },
      { day: "Day 9", title: "Tiger's Nest hike", text: "Swap the saddle for boots on the Taktsang path." },
      { day: "Day 10", title: "Rest & recover", text: "Hot-stone bath, market and farewell dinner." },
      { day: "Day 11", title: "Depart", text: "Transfer for your onward flight." },
    ],
    included: [
      "Bhutan visa & sustainable development fee",
      "Quality bikes, helmets & safety kit",
      "Rafting with certified guides",
      "Support vehicle, meals, permits & transfers",
    ],
    bestTime: "Spring & autumn",
  },
  {
    slug: "bhutan-vistas-tour",
    country: "Bhutan",
    name: "Bhutan Vistas Tour",
    kicker: "Short & scenic",
    region: "Paro & Thimphu",
    days: "5 Days",
    price: "from USD 1,400",
    hero: "/best-of-bhutan/bhutan-cultural.jpg",
    gallery: ["/best-of-bhutan/bhutan-cultural.jpg", "/best-of-bhutan/paro-tshechu.jpg"],
    lead: "Short on time, big on Bhutan — the essential highlights of Paro and Thimphu in five easy days.",
    overview: [
      "A perfectly-formed first taste of the kingdom for travellers with a tight schedule. In five unhurried days you see the two valleys that define Bhutan — Paro and the capital Thimphu — without ever feeling rushed.",
      "The centrepiece is the hike to the Tiger's Nest, Bhutan's most sacred monastery, balanced on its cliff. Around it we fit dzongs, temples, the giant Buddha Dordenma and a taste of Bhutanese food and craft.",
      "Ideal as a standalone escape or an add-on to a Nepal or Tibet journey.",
    ],
    facts: [
      { label: "Duration", value: "5 days" },
      { label: "Best time", value: "Year-round" },
      { label: "Grade", value: "Easy" },
      { label: "Style", value: "Cultural · hotels" },
    ],
    highlights: [
      "Tiger's Nest monastery hike",
      "Buddha Dordenma, Thimphu",
      "Rinpung & Thimphu dzongs",
      "Great as a Nepal/Tibet add-on",
    ],
    itinerary: [
      { day: "Day 1", title: "Arrive Paro", text: "Scenic flight in; gentle valley walk and welcome dinner." },
      { day: "Day 2", title: "Thimphu", text: "Buddha Dordenma, memorial chorten and the capital's crafts." },
      { day: "Day 3", title: "Paro sights", text: "Kyichu Lhakhang, the museum and Rinpung Dzong." },
      { day: "Day 4", title: "Tiger's Nest", text: "The signature hike to Taktsang monastery." },
      { day: "Day 5", title: "Depart", text: "Transfer for your onward flight." },
    ],
    included: [
      "Bhutan visa & sustainable development fee",
      "Comfortable hotels throughout",
      "Private guide, driver & transfers",
      "All meals, permits and monument fees",
    ],
    bestTime: "Year-round",
  },
  {
    slug: "hidden-valley-trek",
    country: "Bhutan",
    name: "Hidden Valley Trek",
    kicker: "Laya · Remote north",
    region: "Northern Bhutan",
    days: "11 Days",
    price: "from USD 3,900",
    hero: "/best-of-bhutan/druk-path.jpg",
    gallery: ["/best-of-bhutan/druk-path.jpg", "/best-of-bhutan/bhutan-multi-sports.jpg"],
    lead: "Deep into Bhutan's roadless north to the highland village of Laya, home of the yak-herding Layap people.",
    overview: [
      "This is the wilder Bhutan — a demanding, deeply rewarding route into the high country toward Laya, one of the kingdom's most remote and culturally distinct villages, where the Layap people still herd yaks and wear their conical bamboo hats.",
      "The route goes through old-growth forest and high pasture, past army-guarded frontier country and the hot springs of Gasa, with the great peaks of the northern border — Masagang, Tsendagang — as a constant horizon.",
      "It's a full-service camping journey with a full crew, and it rewards the effort with a rare window into a Himalayan culture few outsiders reach.",
    ],
    facts: [
      { label: "Duration", value: "11 days" },
      { label: "Max altitude", value: "4,700 m" },
      { label: "Grade", value: "Strenuous" },
      { label: "Style", value: "Full-service camp" },
    ],
    highlights: [
      "The highland village of Laya",
      "Layap culture & yak herders",
      "Gasa hot springs",
      "Northern border peaks",
    ],
    itinerary: [
      { day: "Day 1", title: "Arrive Paro", text: "Arrival, briefing and the Tiger's Nest acclimatisation hike." },
      { day: "Day 2", title: "Drive to Gasa", text: "Long scenic drive to the trailhead in the north." },
      { day: "Day 3", title: "Gasa hot springs", text: "Soak in the famous tshachu before the route begins." },
      { day: "Day 4", title: "Into the forest", text: "Go through old-growth forest to the first high camp." },
      { day: "Day 5", title: "High pasture", text: "Yak country and widening mountain views." },
      { day: "Day 6", title: "Toward Laya", text: "Cross a high shoulder with border peaks ahead." },
      { day: "Day 7", title: "Laya village", text: "Arrive in Laya; time with the Layap community." },
      { day: "Day 8", title: "Laya rest day", text: "Explore, or a short walk to viewpoints and shrines." },
      { day: "Day 9", title: "Descend", text: "Retrace toward the road-head, camping en route." },
      { day: "Day 10", title: "Return to Paro", text: "Drive back to the Paro valley; farewell dinner." },
      { day: "Day 11", title: "Depart", text: "Transfer for your onward flight." },
    ],
    included: [
      "Bhutan visa & sustainable development fee",
      "Full-service camping & hotels in Paro",
      "Licensed guide, cook and crew",
      "All meals, permits and transfers",
    ],
    bestTime: "Apr–Jun & Sep–Oct",
  },

  // ──────────────────────── TIBET ────────────────────────
  {
    slug: "kailash-mansarovar-yatra",
    country: "Tibet",
    name: "Kailash Mansarovar Yatra",
    kicker: "Sacred kora · Far west Tibet",
    region: "Ngari, Western Tibet",
    days: "16 Days",
    price: "from USD 3,200",
    hero: "/best-of-tibet/kailash-mansarovar.webp",
    gallery: ["/best-of-tibet/kailash-mansarovar.webp"],
    lead: "The great pilgrimage to Mount Kailash and Lake Mansarovar — the spiritual axis of four faiths.",
    overview: [
      "Mount Kailash is holy to Hindus, Buddhists, Jains and Bön alike — the mythic centre of the world. This journey takes you across the vast Tibetan plateau to its foot, and around it on the three-day kora, the pilgrimage circuit that devotees believe cleanses the sins of a lifetime.",
      "En route you camp beside the turquoise Lake Mansarovar, the highest freshwater lake of its size on earth, and cross the 5,630 m Dolma La — the physical and spiritual high point of the route.",
      "This is a serious high-altitude journey through remote country. We build in careful acclimatisation, carry oxygen and a comprehensive medical kit, and travel with experienced Tibet specialists.",
    ],
    facts: [
      { label: "Duration", value: "16 days" },
      { label: "Max altitude", value: "5,630 m" },
      { label: "Grade", value: "Strenuous" },
      { label: "Style", value: "Overland + kora" },
    ],
    highlights: [
      "The 3-day Kailash kora",
      "Dolma La pass (5,630 m)",
      "Sacred Lake Mansarovar",
      "The Tibetan plateau overland",
    ],
    itinerary: [
      { day: "Day 1–2", title: "Kathmandu", text: "Arrival, briefing, permit processing and preparation." },
      { day: "Day 3", title: "Drive to the border", text: "Overland to the Tibet frontier and first plateau night." },
      { day: "Day 4–6", title: "Acclimatise & drive west", text: "Cross the plateau via Saga with acclimatisation stops." },
      { day: "Day 7", title: "Lake Mansarovar", text: "Reach the sacred lake; ritual bath and camp on its shore." },
      { day: "Day 8", title: "Darchen", text: "Drive to the kora trailhead at the foot of Kailash." },
      { day: "Day 9", title: "Kora day 1", text: "Walk to Dirapuk with the north face of Kailash above you." },
      { day: "Day 10", title: "Kora day 2 · Dolma La", text: "The hardest and holiest day, over the 5,630 m pass." },
      { day: "Day 11", title: "Kora day 3", text: "Complete the circuit back to Darchen." },
      { day: "Day 12–15", title: "Return overland", text: "Retrace across the plateau to the border and Kathmandu." },
      { day: "Day 16", title: "Depart", text: "Transfer for your onward flight from Kathmandu." },
    ],
    included: [
      "Tibet travel & Kailash area permits",
      "Overland transport & support vehicle",
      "Guide, cook, camping & lodge nights",
      "Oxygen, medical kit and all meals on tour",
    ],
    bestTime: "May–Sep",
  },
  {
    slug: "lhasa-tour",
    country: "Tibet",
    name: "Lhasa Tour from Kathmandu",
    kicker: "Potala · Jokhang · Roof of the world",
    region: "Central Tibet",
    days: "10 Days",
    price: "from USD 1,275",
    hero: "/best-of-tibet/lhasa-overland.jpg",
    gallery: ["/best-of-tibet/lhasa-overland.jpg"],
    lead: "Fly to the roof of the world for the Potala Palace, the Jokhang and the pilgrim streets of old Lhasa.",
    overview: [
      "A comfortable introduction to Tibet centred on its extraordinary capital. You fly into Lhasa and give yourself time to acclimatise while exploring the greatest monuments of Tibetan Buddhism.",
      "The towering Potala Palace, once the Dalai Lama's winter home, dominates the skyline; the Jokhang temple is the faith's holiest, ringed by the ever-turning pilgrim circuit of the Barkhor. You'll also visit the great monastic universities of Sera and Drepung.",
      "It's an easy-paced, hotel-based journey with expert Tibetan guides and all the permits and logistics of travel in Tibet taken care of.",
    ],
    facts: [
      { label: "Duration", value: "10 days" },
      { label: "Max altitude", value: "3,650 m" },
      { label: "Grade", value: "Easy" },
      { label: "Style", value: "Cultural · hotels" },
    ],
    highlights: [
      "The Potala Palace",
      "Jokhang temple & Barkhor circuit",
      "Sera & Drepung monasteries",
      "Fly in, gentle acclimatisation",
    ],
    itinerary: [
      { day: "Day 1", title: "Kathmandu", text: "Arrival and Tibet permit briefing." },
      { day: "Day 2", title: "Fly to Lhasa", text: "Spectacular Himalayan flight; rest to acclimatise." },
      { day: "Day 3", title: "Potala Palace", text: "The former winter palace of the Dalai Lamas." },
      { day: "Day 4", title: "Jokhang & Barkhor", text: "Tibet's holiest temple and the pilgrim market circuit." },
      { day: "Day 5", title: "Sera & Drepung", text: "The great monastic universities; monk debates at Sera." },
      { day: "Day 6", title: "Lhasa at leisure", text: "Free time or optional Ganden monastery excursion." },
      { day: "Day 7", title: "Namtso Lake", text: "Day trip to the sacred high-altitude lake." },
      { day: "Day 8", title: "Return to Lhasa", text: "Drive back with plateau views." },
      { day: "Day 9", title: "Fly to Kathmandu", text: "Return over the Himalaya." },
      { day: "Day 10", title: "Depart", text: "Transfer for your onward flight." },
    ],
    included: [
      "Tibet travel permit & visa support",
      "Flights Kathmandu–Lhasa–Kathmandu",
      "Hotels, guide and all transfers",
      "Monument fees and listed meals",
    ],
    bestTime: "Apr–Oct",
  },
  {
    slug: "kathmandu-lhasa-overland-ebc",
    country: "Tibet",
    name: "Kathmandu to Lhasa Overland with EBC",
    kicker: "Friendship Highway · Everest north",
    region: "Central & Southern Tibet",
    days: "15 Days",
    price: "from USD 2,180",
    hero: "/best-of-tibet/lhasa-withebc.jpg",
    gallery: ["/best-of-tibet/lhasa-withebc.jpg"],
    lead: "The legendary overland across the plateau — Everest's north face, high passes and the road to Lhasa.",
    overview: [
      "One of the world's great road journeys: the Friendship Highway from the Nepal border across the Tibetan plateau to Lhasa, taking in the north side of Everest along the way.",
      "You'll stand at Rongbuk, the world's highest monastery, with the sheer north face of Everest filling the valley, cross a string of 5,000 m passes strung with prayer flags, and pass the turquoise Yamdrok lake and the historic towns of Gyantse and Shigatse.",
      "Careful acclimatisation is built into the route, which climbs gradually as it heads east — ending in Lhasa with its great palaces and temples.",
    ],
    facts: [
      { label: "Duration", value: "15 days" },
      { label: "Max altitude", value: "5,200 m (EBC)" },
      { label: "Grade", value: "Moderate" },
      { label: "Style", value: "Overland" },
    ],
    highlights: [
      "Everest north face at Rongbuk",
      "Friendship Highway high passes",
      "Yamdrok & the town of Gyantse",
      "Ends in Lhasa",
    ],
    itinerary: [
      { day: "Day 1–2", title: "Kathmandu", text: "Arrival, permits and preparation." },
      { day: "Day 3", title: "Drive to the border", text: "Overland to the Tibet frontier." },
      { day: "Day 4–5", title: "Onto the plateau", text: "Climb to Nyalam and Tingri with acclimatisation." },
      { day: "Day 6", title: "Everest Base Camp", text: "Rongbuk monastery and the north face of Everest." },
      { day: "Day 7–8", title: "Shigatse", text: "Tashilhunpo monastery, seat of the Panchen Lama." },
      { day: "Day 9", title: "Gyantse", text: "The Kumbum stupa and old fortress town." },
      { day: "Day 10", title: "Yamdrok Lake → Lhasa", text: "Over the Kamba La to the turquoise lake, then into Lhasa." },
      { day: "Day 11–13", title: "Lhasa", text: "Potala, Jokhang, Sera and Drepung." },
      { day: "Day 14", title: "Fly to Kathmandu", text: "Return over the Himalaya." },
      { day: "Day 15", title: "Depart", text: "Transfer for your onward flight." },
    ],
    included: [
      "Tibet travel permits & visa support",
      "Overland transport & Lhasa–Kathmandu flight",
      "Hotels, guesthouses and guide",
      "Monument fees and listed meals",
    ],
    bestTime: "Apr–Oct",
  },
  {
    slug: "tibet-everest-base-camp",
    country: "Tibet",
    name: "Tibet Everest Base Camp Tour",
    kicker: "North face · Rongbuk",
    region: "Southern Tibet",
    days: "14 Days",
    price: "from USD 1,050",
    hero: "/best-of-tibet/tibet-everest-base-camp.webp",
    gallery: ["/best-of-tibet/tibet-everest-base-camp.webp"],
    lead: "Drive to the foot of Everest's dramatic north face and the world's highest monastery at Rongbuk.",
    overview: [
      "For many, the Tibet side of Everest is the more spectacular — you drive almost to its foot and stand before the sheer, unbroken north face rising more than 3,000 m above you.",
      "The journey crosses the plateau via Shigatse and Tingri, over high prayer-flag passes, to Rongbuk monastery and the base-camp viewpoint. Sunset and sunrise on the face, and the night sky at altitude, are unforgettable.",
      "It's a comfortable overland tour — no extended walking required to reach the viewpoint — with acclimatisation built in and all Tibet logistics handled.",
    ],
    facts: [
      { label: "Duration", value: "14 days" },
      { label: "Max altitude", value: "5,200 m" },
      { label: "Grade", value: "Easy–Moderate" },
      { label: "Style", value: "Overland" },
    ],
    highlights: [
      "Everest north face up close",
      "Rongbuk — highest monastery on earth",
      "Plateau passes & Tingri",
      "No extended walking required",
    ],
    itinerary: [
      { day: "Day 1–2", title: "Kathmandu", text: "Arrival and permits." },
      { day: "Day 3", title: "To the border", text: "Overland to the Tibet frontier." },
      { day: "Day 4–5", title: "Nyalam & Tingri", text: "Climb onto the plateau with acclimatisation days." },
      { day: "Day 6", title: "Everest Base Camp", text: "Rongbuk monastery and the north-face viewpoint." },
      { day: "Day 7", title: "Sunrise on Everest", text: "Dawn on the face before continuing." },
      { day: "Day 8–10", title: "Shigatse & Gyantse", text: "Tashilhunpo, the Kumbum and old towns." },
      { day: "Day 11–12", title: "Lhasa", text: "Potala, Jokhang and the monasteries." },
      { day: "Day 13", title: "Fly to Kathmandu", text: "Return over the Himalaya." },
      { day: "Day 14", title: "Depart", text: "Transfer for your onward flight." },
    ],
    included: [
      "Tibet travel permits & visa support",
      "Overland transport & return flight",
      "Hotels, guesthouses and guide",
      "Monument fees and listed meals",
    ],
    bestTime: "Apr–Oct",
  },
  {
    slug: "lhasa-overland-tour",
    country: "Tibet",
    name: "Lhasa Overland Tour from Kathmandu",
    kicker: "Plateau crossing · Great towns",
    region: "Central & Southern Tibet",
    days: "13 Days",
    price: "from USD 1,970",
    hero: "/best-of-tibet/lhasa-overland.jpg",
    gallery: ["/best-of-tibet/lhasa-overland.jpg"],
    lead: "The classic overland to Lhasa via Yamdrok Lake, Gyantse and Shigatse — without the Everest detour.",
    overview: [
      "A slightly gentler cousin of the EBC overland, this route follows the Friendship Highway to Lhasa taking in the plateau's finest towns and lakes, but without the higher Everest side-trip.",
      "You'll cross the Kamba La to the electric-turquoise Yamdrok Lake, visit the tiered Kumbum stupa at Gyantse and the great Tashilhunpo monastery at Shigatse, then arrive in Lhasa for its palaces and temples.",
      "The gradual climb east aids acclimatisation, and every permit and logistic of overland Tibet travel is arranged for you.",
    ],
    facts: [
      { label: "Duration", value: "13 days" },
      { label: "Max altitude", value: "4,990 m (Kamba La)" },
      { label: "Grade", value: "Easy–Moderate" },
      { label: "Style", value: "Overland" },
    ],
    highlights: [
      "Turquoise Yamdrok Lake",
      "Gyantse Kumbum stupa",
      "Tashilhunpo monastery, Shigatse",
      "Ends in Lhasa",
    ],
    itinerary: [
      { day: "Day 1–2", title: "Kathmandu", text: "Arrival and permits." },
      { day: "Day 3", title: "To the border", text: "Overland to the Tibet frontier." },
      { day: "Day 4–5", title: "Onto the plateau", text: "Nyalam and Tingri with acclimatisation." },
      { day: "Day 6", title: "Shigatse", text: "Tashilhunpo monastery." },
      { day: "Day 7", title: "Gyantse", text: "The Kumbum stupa and fortress." },
      { day: "Day 8", title: "Yamdrok Lake → Lhasa", text: "Over the Kamba La to the lake, then into Lhasa." },
      { day: "Day 9–11", title: "Lhasa", text: "Potala, Jokhang, Sera and Drepung." },
      { day: "Day 12", title: "Fly to Kathmandu", text: "Return over the Himalaya." },
      { day: "Day 13", title: "Depart", text: "Transfer for your onward flight." },
    ],
    included: [
      "Tibet travel permits & visa support",
      "Overland transport & return flight",
      "Hotels, guesthouses and guide",
      "Monument fees and listed meals",
    ],
    bestTime: "Apr–Oct",
  },
];

async function main() {
  console.log("Seeding JourneyPackages...");
  let created = 0;
  let skipped = 0;

  for (const j of journeys) {
    const exists = await prisma.journeyPackage.findUnique({ where: { slug: j.slug } });
    if (exists) {
      console.log(`  skip: ${j.slug} (already exists)`);
      skipped++;
      continue;
    }

    await prisma.journeyPackage.create({
      data: {
        slug: j.slug,
        country: j.country,
        name: j.name,
        kicker: j.kicker,
        region: j.region,
        days: j.days,
        price: j.price,
        hero: j.hero,
        gallery: j.gallery,
        lead: j.lead,
        overview: j.overview,
        facts: j.facts,
        highlights: j.highlights,
        included: j.included,
        bestTime: j.bestTime,
        published: true,
        itinerary: {
          create: j.itinerary.map((d, i) => ({
            order: i,
            day: d.day,
            title: d.title,
            text: d.text,
          })),
        },
      },
    });

    console.log(`  ✓ ${j.name} (${j.country})`);
    created++;
  }

  console.log(`\nDone. Created: ${created}, Skipped: ${skipped}`);
  await prisma.$disconnect();
}

main().catch((e) => {
  console.error(e);
  prisma.$disconnect();
  process.exit(1);
});
