/**
 * Paradise Adventure — content & asset data.
 *
 * Remote photos are hot-linked from the Unsplash CDN (verified 200).
 * Local hero/peak/cloud art lives in /public. See ASSETS.md to swap.
 */

/** Build a sized Unsplash CDN url from a photo id. */
export const uns = (id: string, w = 1600, q = 75) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=${q}`;

/* ----------------------------------------------------------------- */
/*  Local art                                                         */
/* ----------------------------------------------------------------- */
export const art = {
  peaks: ["/mountain1.png", "/mountain2.png", "/mountain3.png"],
  cloudy: "/moutain-cloudy.jpg",
  fog: "/image.png",
  cloud2: "/cloud2.jpg", // white cloud on dark → use with mix-blend-screen
};

/* ----------------------------------------------------------------- */
/*  Real expedition photography (in /public/gallery)                  */
/* ----------------------------------------------------------------- */
/** Build an encoded /gallery URL from a raw filename. */
export const g = (name: string) => `/gallery/${encodeURIComponent(name)}`;

/** Named photos used across the site. */
export const photos = {
  himalayas: g("Himalayas.jpg"),
  nightSky: g("Khumbu Night Sky.jpg"),
  baseCamp: g("Base Camp.jpg"),
  amaBaseCamp: g("Ama Base Camp.jpg.jpeg"),
  c2Ama: g("C2 Ama.png"),
  carries: g("Carries on Ama.jpg"),
  demali: g("Demali Summit Ridge.jpg"),
  khumbu: g("Khumbu.jpg"),
  accommodation: g("Mountain Accomodation.jpg"),
  aspiring1: g("Mt Aspiring-67.jpg"),
  aspiring2: g("Mt Aspiring-86 (3).jpg"),
  aspiring3: g("Mt Aspiring-90 (1).jpg"),
  cook: g("Mt Cook.JPG"),
  nepal: g("Nepal.jpg"),
  prepping: g("Prepping Sysytems.jpg"),
  snowedIn: g("Snowed IN.jpg"),
  walking: g("Walking Khumbu.jpg"),
  weather: g("Weather updates.jpg"),
};

export type GalleryItem = { src: string; alt: string; tall?: boolean };

/** Curated set for the home gallery + the full /gallery page. */
export const galleryPhotos: GalleryItem[] = [
  { src: photos.himalayas, alt: "The Himalaya stretching to the horizon", tall: true },
  { src: photos.carries, alt: "Carrying loads high on Ama Dablam" },
  { src: photos.nightSky, alt: "Night sky over the Khumbu", tall: true },
  { src: photos.baseCamp, alt: "Expedition base camp under the peaks" },
  { src: photos.walking, alt: "Walking out through the Khumbu" },
  { src: photos.demali, alt: "On the Demali summit ridge", tall: true },
  { src: photos.snowedIn, alt: "Snowed in at high camp" },
  { src: photos.cook, alt: "Aoraki / Mt Cook" },
  { src: photos.c2Ama, alt: "Camp 2 on Ama Dablam", tall: true },
  { src: photos.accommodation, alt: "Mountain accommodation on the trail" },
  { src: photos.aspiring1, alt: "Mt Aspiring, New Zealand" },
  { src: photos.prepping, alt: "Prepping systems before a climb" },
  { src: photos.nepal, alt: "Deep in the Nepal Himalaya", tall: true },
  { src: photos.amaBaseCamp, alt: "Ama Dablam base camp" },
  { src: photos.khumbu, alt: "The Khumbu valley" },
  { src: photos.weather, alt: "Checking weather updates at camp" },
  { src: photos.aspiring2, alt: "High on Mt Aspiring" },
  { src: photos.aspiring3, alt: "Ridgeline on Mt Aspiring" },
];

/** Showreel for the gallery. Drop the finished film at /public/gallery/showreel.mp4. */
export const showreel = {
  src: "/gallery/showreel.mp4",
  poster: photos.walking,
  title: "A season in the high places",
  meta: "Film · 2 min",
};

/** Build an encoded /shall path. */
const sh = (name: string) => `/shall/${encodeURIComponent(name)}`;

/** Photographs from our expedition photography team (/public/shall). */
export const shallPhotos: GalleryItem[] = [
  { src: sh("Nepal-36.jpg"), alt: "First light in the Nepal Himalaya", tall: true },
  { src: sh("Nepal-83.jpg"), alt: "On the trail, Nepal" },
  { src: sh("Mt Aspiring-1.jpg"), alt: "Mt Aspiring, New Zealand", tall: true },
  { src: sh("Nepal-101.jpg"), alt: "High village, Nepal" },
  { src: sh("Nepal-128.jpg"), alt: "Prayer flags and peaks" },
  { src: sh("Tama Lakes-39.jpg"), alt: "Tama Lakes, eastern Nepal", tall: true },
  { src: sh("Nepal-169.jpg"), alt: "Glacial valley, Nepal" },
  { src: sh("Nepal-56.jpg"), alt: "Porters on the high trail" },
  { src: sh("Mt Aspiring-88.jpg"), alt: "Alpine ridgeline, Mt Aspiring", tall: true },
  { src: sh("Nepal-181.jpg"), alt: "Monastery in the mountains" },
  { src: sh("Nepal-64.jpg"), alt: "Camp beneath the summits" },
  { src: sh("Nepal-186.jpg"), alt: "Last light on the range" },
  { src: sh("Tama Lakes-60.jpg"), alt: "Sacred lakes at altitude", tall: true },
  { src: sh("Nepal-102.jpg"), alt: "Trail through the high country" },
  { src: sh("Nepal-132.jpg"), alt: "Himalayan portrait" },
];

/**
 * Photography — a service we offer: a dedicated pro team on select departures.
 * The photographer/videographer changes trip to trip, so we announce who's
 * leading each departure in the featured call-out rather than naming a fixed
 * person here.
 */
export const shall = {
  name: "our featured photographer",
  role: "Photography & film",
  feature: sh("Nepal-36.jpg"),
  portrait: sh("Nepal-56.jpg"),
  lead: "An expedition that's equal parts adventure and learning — trek the Himalaya and learn to shoot it.",
  intro:
    "We're building a special kind of departure: a small-group trek where a professional photographer and filmmaker travels with you, not just to document the journey but to teach you as you walk. You'll learn the basics of mountain photography and videography — composition, light, storytelling — hands-on, in some of the most spectacular country on earth. Coming soon; we're shaping the first one now.",
  bio: [
    "Think of it as two trips in one: a genuine offbeat Himalayan trek, and a field workshop that leaves you actually knowing how to capture it. No experience needed — bring a phone or a camera and a bit of curiosity.",
    "Our guiding photographers have spent years shooting across the Himalaya and the Southern Alps, from base-camp life to summit light. They walk as part of the rope team, teaching by your side and sharing the settings, the timing and the eye behind every shot.",
  ],
  offers: [
    "Learn photography & videography basics on the trail",
    "A pro photographer-filmmaker walks with the group",
    "Adventure first — a real offbeat Himalayan trek",
    "All levels welcome — phone or camera, no experience needed",
  ],
};

/** Per-trek photography (overrides the placeholder ids below). */
const trekArt: Record<string, { image: string; gallery: string[] }> = {
  kanchenjunga: { image: "/moutains/kanchenjunga.png", gallery: [photos.baseCamp, photos.walking, photos.demali, photos.nightSky] },
  dolpo: { image: "/moutains/dolpo.png", gallery: [photos.accommodation, photos.snowedIn, photos.weather, photos.khumbu] },
  "makalu-barun": { image: "/treks/makalu-barun.jpg", gallery: [photos.amaBaseCamp, photos.c2Ama, photos.carries, photos.prepping] },
  "nar-phu": { image: "/treks/nar-and-phu.jpg", gallery: [photos.demali, photos.cook, photos.aspiring1, photos.accommodation] },
  "upper-mustang": { image: "/treks/upper-mustang.jpg", gallery: [photos.nepal, photos.himalayas, photos.snowedIn, photos.weather] },
  "manaslu-tsum": { image: "/treks/manaslu-and-tsum.jpg", gallery: [photos.carries, photos.prepping, photos.walking, photos.c2Ama] },
};

/* ----------------------------------------------------------------- */
/*  Featured treks (+ detail-page content)                            */
/* ----------------------------------------------------------------- */
export type ItineraryDay = {
  day: string;
  title: string;
  detail: string;
  /** expandable bullet points shown when the day is opened */
  points?: string[];
  /** optional image shown when the day is expanded */
  dayImage?: string;
};

export type Trek = {
  slug: string;
  name: string;
  region: string;
  meta: string;
  days: string;
  altitude: string;
  grade: string;
  price: string;
  season: string;
  tagline: string;
  blurb: string;
  overview: string[];
  image: string;
  hero: string;
  gallery: string[];
  highlights: string[];
  included: string[];
  itinerary: ItineraryDay[];
  /** admin-uploaded route map (falls back to /map.jpg) */
  mapImage?: string;
  /** short blurb shown on the Map tab */
  mapNote?: string;
  /** rich detail-page sections (admin-editable; empty → derived defaults) */
  approach?: string[];
  permits?: unknown; // { name, note, included }[]
  safety?: unknown; // { title, body }[]
  seasons?: unknown; // { name, months, note, wind, temp, window, crowd, recommended }[]
  /** flagship treks get their own spotlight section on the home page */
  flagship?: boolean;
  /** featured = "Most Popular" spotlight on the treks / mountaineering index */
  featured?: boolean;
  /** "trek" (default) or "peak" — drives detail-page facts & routing */
  kind?: "trek" | "peak";
  /** for peaks: "6000m" | "7000m" */
  band?: string;
};

/** Reasons-to-book shown in the booking sidebar of every detail page. */
export const huxDifference = [
  "15+ years of Himalayan experience",
  "Kathmandu-based, government-licensed operator",
  "Hand-selected lodges & premium comfort",
  "Certified local guides & fair-wage crew",
  "Full rescue insurance & satellite comms on every trip",
];

export const featuredTreks: Trek[] = [
  {
    slug: "kanchenjunga",
    flagship: true,
    featured: true,
    name: "Kanchenjunga",
    region: "Eastern Nepal · Taplejung",
    meta: "Base Camp Circuit",
    days: "24 days",
    altitude: "5,143 m",
    grade: "Strenuous",
    price: "from $3,450",
    season: "Mar–May · Sep–Nov",
    tagline: "The wild eastern frontier",
    blurb:
      "The world's third-highest peak, guarding Nepal's wild eastern frontier. A remote, restricted-area expedition through rhododendron forest, glacial moraine and Limbu villages few outsiders ever reach.",
    overview: [
      "Kanchenjunga sits in a restricted corner of far-eastern Nepal, a long way from the teahouse crowds. Reaching both base camps means committing to real distance, real altitude and real wilderness — and being rewarded with an amphitheatre of 8,000-metre peaks almost nobody else is standing under.",
      "We run it as a 24-day circuit linking the north (Pangpema) and south (Oktang) base camps, walking through Limbu and Sherpa country, sub-tropical forest and high glacial moraine. Small group, local crew, special permits handled end to end.",
    ],
    image: uns("1627119703136-3964f14b7325", 1200),
    hero: uns("1627119703136-3964f14b7325", 2200, 78),
    gallery: [
      uns("1653479261226-41572113d661", 1000),
      uns("1624725412168-a8e69d4f7b36", 1000),
      uns("1596815360169-47166fc5115d", 1000),
      uns("1645033393602-4f7623917853", 1000),
    ],
    highlights: [
      "Both north & south base camps",
      "Restricted-area permits included",
      "Limbu & Sherpa village homestays",
      "Views of 5 of the world's 8,000ers",
    ],
    included: [
      "Restricted-area & national-park permits",
      "Licensed guide + support crew & porters",
      "Teahouse / homestay accommodation",
      "All ground transport to the trailhead",
      "Domestic flights to Bhadrapur",
      "5% funds village schools & health posts",
    ],
    itinerary: [
      { day: "01–02", title: "Fly east → Taplejung", detail: "Fly east and drive to the trailhead through tea country." },
      { day: "03–07", title: "Into the Ghunsa valley", detail: "Climb through forest and Limbu villages toward the high country." },
      { day: "08–12", title: "North Base Camp · Pangpema", detail: "Acclimatise and walk the moraine to the foot of the north face." },
      { day: "13–18", title: "Crossing the high passes", detail: "Sele La and Sinion La link the north and south sides." },
      { day: "19–21", title: "South Base Camp · Oktang", detail: "Stand beneath the south face and the Yalung glacier." },
      { day: "22–24", title: "Descent & return", detail: "Drop back through Tortong and fly out." },
    ],
  },
  {
    slug: "dolpo",
    flagship: true,
    name: "Dolpo",
    region: "Trans-Himalaya · Shey Phoksundo",
    meta: "Upper Dolpo Traverse",
    days: "21 days",
    altitude: "5,360 m",
    grade: "Strenuous",
    price: "from $3,200",
    season: "May–Sep",
    tagline: "The Nepal of a thousand years ago",
    blurb:
      "Behind the Dhaulagiri massif lies a forbidden kingdom — turquoise Phoksundo Lake, ochre-walled gompas and a Bön culture sealed off by high passes. The Nepal of a thousand years ago.",
    overview: [
      "Upper Dolpo is a rain-shadow desert behind the main Himalaya — a Tibetan world of mani walls, ancient Bön monasteries and herders moving salt by yak. It opened to outsiders only recently, and still feels like stepping back a millennium.",
      "Our 21-day traverse begins at the impossibly blue Phoksundo Lake, crosses passes above 5,000 m and visits Shey Gompa beneath Crystal Mountain. It's high, dry and demanding — and one of the last truly remote walks left in Nepal.",
    ],
    image: uns("1609224584184-893bc7157d54", 1200),
    hero: uns("1609224584184-893bc7157d54", 2200, 78),
    gallery: [
      uns("1594309161197-b676ce294b84", 1000),
      uns("1518002054494-3a6f94352e9d", 1000),
      uns("1572109801525-0bb0272e8579", 1000),
      uns("1645033393602-4f7623917853", 1000),
    ],
    highlights: [
      "Turquoise Phoksundo Lake",
      "Shey Gompa & Crystal Mountain",
      "Ancient Bön & Tibetan culture",
      "True trans-Himalayan wilderness",
    ],
    included: [
      "Upper Dolpo restricted permits",
      "Licensed guide + camping crew",
      "Full camping & meals on trek",
      "All ground transport & domestic flights",
      "Pre-trip briefing & gear check",
      "5% funds village schools & health posts",
    ],
    itinerary: [
      { day: "01–03", title: "Fly west → Juphal", detail: "Fly via Nepalgunj into lower Dolpo and start walking." },
      { day: "04–06", title: "Phoksundo Lake", detail: "Reach the turquoise lake and the village of Ringmo." },
      { day: "07–11", title: "Into Upper Dolpo", detail: "Cross the Kang La and enter the restricted high country." },
      { day: "12–15", title: "Shey Gompa & Crystal Mountain", detail: "Visit the heart of Bön Dolpo beneath the sacred peak." },
      { day: "16–19", title: "High passes to Tarap", detail: "Traverse 5,000 m+ passes into the Tarap valley." },
      { day: "20–21", title: "Descent & fly out", detail: "Drop to Dunai and fly back out." },
    ],
  },
  {
    slug: "makalu-barun",
    name: "Makalu Barun",
    region: "Eastern Nepal · Barun Valley",
    meta: "Makalu Base Camp",
    days: "22 days",
    altitude: "5,250 m",
    grade: "Strenuous",
    price: "from $3,300",
    season: "Mar–May · Oct–Nov",
    tagline: "Under the fifth-highest face on earth",
    blurb:
      "A wild, roadless route through the Barun valley — cloud forest, hanging glaciers and the colossal black pyramid of Makalu, the world's fifth-highest peak, with almost nobody else on the trail.",
    overview: [
      "Makalu sits inside a vast conservation area east of Everest, reached only on foot through one of Nepal's last untouched watersheds. The Barun valley climbs from sub-tropical jungle to high glacial moraine in a few days, and the wildlife and plant life along the way are as much the draw as the peak itself.",
      "Our 22-day route works up to Makalu Base Camp beneath the south face, with time to acclimatise and explore the upper valley. Remote, committing and quietly spectacular.",
    ],
    image: "/treks/makalu-barun.jpg",
    hero: "/treks/makalu-barun.jpg",
    gallery: [
      uns("1454496522488-7a8e488e8606", 1000),
      uns("1464822759023-fed622ff2c3b", 1000),
      uns("1506905925346-21bda4d32df4", 1000),
      uns("1469474968028-56623f02e42e", 1000),
    ],
    highlights: [
      "Makalu Base Camp · south face",
      "Barun valley cloud forest",
      "Makalu-Barun conservation area",
      "Genuine roadless wilderness",
    ],
    included: [
      "National-park & conservation permits",
      "Licensed guide + camping crew",
      "Full camping & meals on trek",
      "All ground transport & domestic flights",
      "Pre-trip briefing & gear check",
      "5% funds village schools & health posts",
    ],
    itinerary: [
      { day: "01–03", title: "Fly east → Tumlingtar", detail: "Fly east and drive up to the trailhead at Num." },
      { day: "04–08", title: "Into the Barun", detail: "Climb through forest and the Shipton La into the upper valley." },
      { day: "09–14", title: "Makalu Base Camp", detail: "Acclimatise and walk the moraine beneath the south face." },
      { day: "15–19", title: "High valley & return", detail: "Explore the upper basin, then retrace through the forest." },
      { day: "20–22", title: "Descent & fly out", detail: "Drop to Tumlingtar and fly back out." },
    ],
  },
  {
    slug: "nar-phu",
    name: "Nar & Phu",
    region: "Manang · Hidden Valleys",
    meta: "Nar Phu & Kang La",
    days: "14 days",
    altitude: "5,320 m",
    grade: "Moderate–Strenuous",
    price: "from $2,450",
    season: "Mar–May · Sep–Nov",
    tagline: "Two medieval villages behind a locked gorge",
    blurb:
      "A short, sharp expedition into two Tibetan villages sealed behind a narrow gorge off the Annapurna circuit — chortens, blue sheep, fortress monasteries and the high Kang La pass.",
    overview: [
      "Nar and Phu were closed to outsiders until 2003 and still feel utterly medieval — stone villages, ancient gompas and yak pastures hung beneath fluted peaks. The walk in follows a dramatic gorge that few circuit trekkers ever turn up.",
      "Our 14-day loop visits both villages, crosses the 5,320 m Kang La into Manang and rejoins the classic Annapurna trail — a lot of wild, restricted country for a relatively short trip.",
    ],
    image: "/treks/nar-and-phu.jpg",
    hero: "/treks/nar-and-phu.jpg",
    gallery: [
      uns("1486911278844-a81c5267e227", 1000),
      uns("1454496522488-7a8e488e8606", 1000),
      uns("1519681393784-d120267933ba", 1000),
      uns("1464822759023-fed622ff2c3b", 1000),
    ],
    highlights: [
      "Restricted Nar & Phu villages",
      "Kang La (5,320 m) crossing",
      "Tashi Lhakhang monastery",
      "Links onto the Annapurna circuit",
    ],
    included: [
      "Restricted-area & ACAP permits",
      "Licensed guide + support crew",
      "Teahouse accommodation",
      "All ground transport from the trailhead",
      "Pre-trip briefing & gear check",
      "5% funds village schools & health posts",
    ],
    itinerary: [
      { day: "01–02", title: "Drive → Koto", detail: "Drive to Besisahar and up to the gorge mouth at Koto." },
      { day: "03–05", title: "Into the gorge", detail: "Climb the hidden canyon to Phu village." },
      { day: "06–08", title: "Phu & Nar", detail: "Explore the two villages and their monasteries." },
      { day: "09–11", title: "Kang La → Manang", detail: "Cross the high pass and drop into the Manang valley." },
      { day: "12–14", title: "Descent & return", detail: "Rejoin the circuit and drive back out." },
    ],
  },
  {
    slug: "upper-mustang",
    name: "Upper Mustang",
    region: "Trans-Himalaya · Lo Manthang",
    meta: "Forbidden Kingdom",
    days: "16 days",
    altitude: "3,840 m",
    grade: "Moderate",
    price: "from $2,900",
    season: "Apr–Oct",
    tagline: "The walled city of the old salt road",
    blurb:
      "A high-desert kingdom of ochre cliffs, sky caves and the walled capital of Lo Manthang — a fragment of old Tibet preserved in Nepal's rain shadow, north of the Annapurnas.",
    overview: [
      "Upper Mustang spent centuries as a forbidden Buddhist kingdom on the salt route to Tibet. Wind-carved canyons, cliff-cut cave dwellings and whitewashed gompas lead to Lo Manthang, a still-inhabited walled city of monasteries and a royal palace.",
      "Our 16-day route is moderate underfoot but high and dry, with time in Lo Manthang for the surrounding monasteries and cave complexes. Best walked in summer, when the rest of Nepal is under monsoon.",
    ],
    image: "/treks/upper-mustang.jpg",
    hero: "/treks/upper-mustang.jpg",
    gallery: [
      uns("1506905925346-21bda4d32df4", 1000),
      uns("1469474968028-56623f02e42e", 1000),
      uns("1454496522488-7a8e488e8606", 1000),
      uns("1486911278844-a81c5267e227", 1000),
    ],
    highlights: [
      "Walled city of Lo Manthang",
      "Cliff caves & sky monasteries",
      "Ancient Tibetan salt road",
      "Summer rain-shadow trekking",
    ],
    included: [
      "Upper Mustang restricted permits",
      "Licensed guide + support crew",
      "Teahouse accommodation",
      "All ground transport & domestic flights",
      "Pre-trip briefing & gear check",
      "5% funds village schools & health posts",
    ],
    itinerary: [
      { day: "01–03", title: "Fly → Jomsom", detail: "Fly to Pokhara and on to windy Jomsom to start." },
      { day: "04–07", title: "Up the Kali Gandaki", detail: "Climb the ochre canyons toward Lo country." },
      { day: "08–11", title: "Lo Manthang", detail: "Reach the walled city and explore caves and gompas." },
      { day: "12–14", title: "Eastern valleys", detail: "Loop back through quieter eastern villages." },
      { day: "15–16", title: "Descent & fly out", detail: "Return to Jomsom and fly back out." },
    ],
  },
  {
    slug: "manaslu-tsum",
    name: "Manaslu & Tsum",
    region: "Gorkha · Sacred Hidden Valley",
    meta: "Circuit & Tsum Valley",
    days: "18 days",
    altitude: "5,106 m",
    grade: "Strenuous",
    price: "from $2,750",
    season: "Mar–May · Sep–Nov",
    tagline: "A circuit round the eighth-highest peak",
    blurb:
      "The full loop around Manaslu plus a detour into the sacred Tsum valley — a hidden Buddhist enclave of mani walls and gompas, finishing over the snowbound Larkya La pass.",
    overview: [
      "Manaslu, the world's eighth-highest mountain, is ringed by a restricted circuit that still sees a fraction of the Annapurna crowds. We add the sacred Tsum valley — a sealed-off pocket of Tibetan Buddhism where hunting is forbidden and the old ways hold.",
      "Our 18-day route climbs from rice terraces to high alpine country and crosses the 5,106 m Larkya La, one of the most dramatic pass days in Nepal.",
    ],
    image: "/treks/manaslu-and-tsum.jpg",
    hero: "/treks/manaslu-and-tsum.jpg",
    gallery: [
      uns("1519681393784-d120267933ba", 1000),
      uns("1486911278844-a81c5267e227", 1000),
      uns("1464822759023-fed622ff2c3b", 1000),
      uns("1506905925346-21bda4d32df4", 1000),
    ],
    highlights: [
      "Full Manaslu circuit",
      "Sacred Tsum valley detour",
      "Larkya La (5,106 m) pass",
      "Restricted, low-traffic trails",
    ],
    included: [
      "Manaslu & Tsum restricted permits",
      "Licensed guide + support crew & porters",
      "Teahouse accommodation",
      "All ground transport from the trailhead",
      "Pre-trip briefing & gear check",
      "5% funds village schools & health posts",
    ],
    itinerary: [
      { day: "01–02", title: "Drive → Machha Khola", detail: "Drive west into Gorkha and start up the Budhi Gandaki." },
      { day: "03–06", title: "Into Tsum", detail: "Branch off into the sacred hidden valley and its gompas." },
      { day: "07–11", title: "Onto the circuit", detail: "Rejoin the main circuit and climb toward Samagaun." },
      { day: "12–15", title: "Larkya La", detail: "Cross the high snow pass into the Bimthang valley." },
      { day: "16–18", title: "Descent & return", detail: "Drop to Dharapani and drive back out." },
    ],
  },
  {
    slug: "kanchenjunga-circuit",
    name: "Kanchenjunga Circuit",
    region: "Eastern Nepal · Taplejung",
    meta: "Full North–South Circuit",
    days: "28 days",
    altitude: "5,143 m",
    grade: "Strenuous",
    price: "from $3,950",
    season: "Mar–May · Sep–Nov",
    tagline: "The complete loop of the third-highest mountain",
    blurb:
      "The full circuit linking both base camps of Kanchenjunga over the high Sele La passes — the longest, wildest teahouse trek in Nepal, walked by only a handful of groups a year.",
    overview: [
      "The complete Kanchenjunga circuit is a serious undertaking: nearly a month on foot through restricted country, from sub-tropical forest to glacial moraine and back, with a high-pass traverse linking the north and south sides of the massif.",
      "We walk it at a sustainable pace with built-in acclimatisation, local crew and all permits handled, standing beneath five of the world's eight-thousanders along the way.",
    ],
    image: "/treks/kanchenjunga-circuit.jpg",
    hero: "/treks/kanchenjunga-circuit.jpg",
    gallery: [photos.himalayas, photos.nightSky, photos.walking, photos.snowedIn],
    highlights: ["Full north–south circuit", "Sele La pass traverse", "Five 8,000 m peaks in view", "Deep restricted wilderness"],
    included: [
      "Restricted-area & national-park permits",
      "Licensed guide + full support crew",
      "Teahouse / homestay accommodation",
      "All ground transport & domestic flights",
      "Pre-trip briefing & gear check",
      "5% funds village schools & health posts",
    ],
    itinerary: [
      { day: "01–03", title: "Fly east → trailhead", detail: "Fly east and drive up through tea country to start walking." },
      { day: "04–09", title: "Ghunsa valley", detail: "Climb through forest and Limbu villages to the high north." },
      { day: "10–14", title: "North Base Camp · Pangpema", detail: "Acclimatise beneath the north face on the glacier moraine." },
      { day: "15–21", title: "Sele La traverse", detail: "Cross the linked high passes to the southern side." },
      { day: "22–28", title: "Oktang & descent", detail: "Reach South Base Camp, then descend and fly out." },
    ],
  },
  {
    slug: "lower-dolpo",
    name: "Lower Dolpo",
    region: "Trans-Himalaya · Phoksundo",
    meta: "Phoksundo & Tarap",
    days: "14 days",
    altitude: "5,115 m",
    grade: "Moderate–Strenuous",
    price: "from $2,650",
    season: "Apr–Oct",
    tagline: "Turquoise lakes and Bön valleys, the shorter way",
    blurb:
      "A shorter taste of Dolpo built around the impossibly blue Phoksundo Lake and the Tarap valley — the magic of the trans-Himalaya without the full Upper Dolpo commitment.",
    overview: [
      "Lower Dolpo opens the door to the same rain-shadow world as its upper sibling — Bön gompas, mani walls and yak caravans — on a route that's a fortnight rather than three weeks.",
      "We base the trek around Shey Phoksundo National Park and the Tarap valley, crossing a couple of high passes with time to soak in the lake and the villages.",
    ],
    image: "/treks/lower-dolpo.jpg",
    hero: "/treks/lower-dolpo.jpg",
    gallery: [photos.nepal, photos.khumbu, photos.walking, photos.weather],
    highlights: ["Phoksundo Lake", "Tarap valley & gompas", "Bön & Tibetan culture", "Quiet restricted trails"],
    included: [
      "Lower Dolpo & national-park permits",
      "Licensed guide + camping crew",
      "Full camping & meals on trek",
      "All ground transport & domestic flights",
      "Pre-trip briefing & gear check",
      "5% funds village schools & health posts",
    ],
    itinerary: [
      { day: "01–02", title: "Fly west → Juphal", detail: "Fly via Nepalgunj into Dolpo and start down the valley." },
      { day: "03–05", title: "Phoksundo Lake", detail: "Trek to the turquoise lake and the village of Ringmo." },
      { day: "06–09", title: "Into the Tarap valley", detail: "Cross the high passes into the hidden Tarap." },
      { day: "10–12", title: "Tarap villages", detail: "Visit gompas and meet the herders of the high valley." },
      { day: "13–14", title: "Descent & fly out", detail: "Drop to Dunai and fly back out." },
    ],
  },
  {
    slug: "dhaulagiri-circuit",
    name: "Dhaulagiri Circuit",
    region: "Dhaulagiri Himal · Myagdi",
    meta: "French Col & Dhampus Pass",
    days: "18 days",
    altitude: "5,360 m",
    grade: "Strenuous · Alpine",
    price: "from $3,150",
    season: "Apr–May · Oct–Nov",
    tagline: "A true high-mountain circuit round the seventh-highest peak",
    blurb:
      "A committing camping circuit around Dhaulagiri, the world's seventh-highest mountain — glacier travel, two 5,000 m passes and base camp beneath a wall of ice.",
    overview: [
      "There are no teahouses here. The Dhaulagiri circuit is a full camping expedition that climbs the Myagdi Khola to Dhaulagiri Base Camp, then crosses French Col and Dhampus Pass into the Hidden Valley.",
      "It's one of Nepal's most alpine treks — glacier sections, real altitude and weather — rewarded with raw, close-up high-mountain scenery.",
    ],
    image: "/treks/dhaulagiri-circuit.jpeg",
    hero: "/treks/dhaulagiri-circuit.jpeg",
    gallery: [photos.cook, photos.aspiring1, photos.c2Ama, photos.prepping],
    highlights: ["Dhaulagiri Base Camp", "French Col (5,360 m)", "Hidden Valley & Dhampus Pass", "Full camping expedition"],
    included: [
      "National-park & area permits",
      "Licensed guide + full camping crew",
      "All camping gear & meals",
      "All ground transport from the trailhead",
      "Pre-trip briefing & gear check",
      "5% funds village schools & health posts",
    ],
    itinerary: [
      { day: "01–03", title: "Drive → Beni → Babichaur", detail: "Drive west to Beni and start up the Myagdi Khola." },
      { day: "04–08", title: "Up the Myagdi", detail: "Trek through gorge and forest toward the glacier." },
      { day: "09–12", title: "Dhaulagiri Base Camp", detail: "Acclimatise beneath the north-east face." },
      { day: "13–16", title: "French Col & Hidden Valley", detail: "Cross the high cols into the Hidden Valley." },
      { day: "17–18", title: "Dhampus Pass & descent", detail: "Drop to Marpha and drive back out." },
    ],
  },
  {
    slug: "pikey-peak",
    name: "Pikey Peak",
    region: "Lower Solu · Khumbu fringe",
    meta: "Sherpa Culture & Everest View",
    days: "7 days",
    altitude: "4,065 m",
    grade: "Easy–Moderate",
    price: "from $1,250",
    season: "Oct–Dec · Mar–May",
    tagline: "Said to be the finest Everest viewpoint of all",
    blurb:
      "A short, gentle trek through lower Solu — rhododendron forest, Sherpa villages and monasteries — to a summit Tenzing Norgay called the best view of Everest anywhere.",
    overview: [
      "Pikey Peak is the antidote to the high, hard treks: low altitude, warm Sherpa hospitality and a sunrise summit looking across the whole Himalaya from Dhaulagiri to Kanchenjunga, with Everest dead centre.",
      "It's perfect as a first Himalayan trek, a warm-up, or a culture-rich week for anyone short on time — and it's quiet, far from the Everest crowds.",
    ],
    image: "/treks/pikey-peak.jpg",
    hero: "/treks/pikey-peak.jpg",
    gallery: [photos.khumbu, photos.nepal, photos.himalayas, photos.accommodation],
    highlights: ["Sunrise Everest panorama", "Sherpa villages & monasteries", "Low altitude, big reward", "Great first Himalayan trek"],
    included: [
      "TIMS & local permits",
      "Licensed guide + porters",
      "Teahouse accommodation",
      "All ground transport",
      "Pre-trip briefing",
      "5% funds village schools & health posts",
    ],
    itinerary: [
      { day: "01", title: "Drive → Dhap", detail: "Scenic drive east from the city to the trailhead." },
      { day: "02–03", title: "Into Sherpa country", detail: "Walk through forest and villages toward Pikey." },
      { day: "04", title: "Pikey Peak sunrise", detail: "Pre-dawn climb for the full Himalayan panorama." },
      { day: "05–06", title: "Monasteries & descent", detail: "Visit Thuptenchholing and descend through Solu." },
      { day: "07", title: "Drive back", detail: "Return drive to the city." },
    ],
  },
];

export const getTrek = (slug: string) =>
  featuredTreks.find((t) => t.slug === slug);

// Swap the placeholder photography for the real expedition photos.
featuredTreks.forEach((t) => {
  const a = trekArt[t.slug];
  if (a) {
    t.image = a.image;
    t.hero = a.image;
    t.gallery = a.gallery;
  }
});

/** Treks that get a full spotlight section on the home page. */
export const flagshipTreks = featuredTreks.filter((t) => t.flagship);

/* ----------------------------------------------------------------- */
/*  Why choose us                                                     */
/* ----------------------------------------------------------------- */
export type Feature = { title: string; text: string; icon: string; img: string };

export const features: Feature[] = [
  {
    icon: "compass",
    img: "/why/offbeat-removebg-preview.png",
    title: "Genuinely offbeat",
    text: "No Everest Base Camp queues. We run the restricted, hard-to-reach corners of Nepal — Kanchenjunga, Dolpo, Makalu, Nar Phu.",
  },
  {
    icon: "users",
    img: "/why/small_group-removebg-preview.png",
    title: "Small groups",
    text: "Maximum ten trekkers per departure, walked at a human pace with room to actually meet the place.",
  },
  {
    icon: "shield",
    img: "/why/guide-removebg-preview.png",
    title: "Local expert guides",
    text: "Licensed Nepali guides and porters with decades on the trail — your safety, the language and the lore, all covered.",
  },
  {
    icon: "peak",
    img: "/why/Peaks_in_Monochrome-removebg-preview.png",
    title: "6,000–7,000 m peaks",
    text: "Ready for crampons? Trekking peaks and expedition objectives from Island Peak to Dhaulagiri.",
  },
  {
    icon: "camera",
    img: "/why/download__2_-removebg-preview.png",
    title: "Photography expeditions",
    text: "Once a year a dedicated professional photo team joins a select trek to shoot the whole journey — a service you can book onto.",
  },
  {
    icon: "heart",
    img: "/why/Contribution_capital_icon-removebg-preview.png",
    title: "We give back",
    text: "5% of every booking funds village schools and health posts in the Nepal valleys we trek. Built into the price, no fine print.",
  },
];





/* ----------------------------------------------------------------- */
/*  Mountaineering peaks (full expeditions with detail pages)         */
/* ----------------------------------------------------------------- */
type PeakInput = {
  slug: string;
  name: string;
  height: string;
  region: string;
  days: string;
  priceUSD: number;
  grade: string;
  season: string;
  image: string;
  gallery: string[];
  tagline: string;
  blurb: string;
  highlights: string[];
  featured?: boolean;
};

function makePeak(p: PeakInput): Trek {
  const band = parseInt(p.height.replace(/\D/g, ""), 10) >= 7000 ? "7000m" : "6000m";
  const area = p.region.split("·").pop()?.trim() ?? p.region;
  const approach = p.region.split("·")[0].trim();
  return {
    kind: "peak",
    band,
    featured: !!p.featured,
    slug: p.slug,
    name: p.name,
    region: p.region,
    meta: `${p.height} · ${band} peak`,
    days: p.days,
    altitude: p.height,
    grade: p.grade,
    price: `from $${p.priceUSD.toLocaleString("en-US")}`,
    season: p.season,
    tagline: p.tagline,
    blurb: p.blurb,
    overview: [
      `${p.name} (${p.height}) is one of Nepal's classic ${band} objectives, climbed from a base camp in the ${area} with a careful acclimatisation plan and a strong local climbing crew.`,
      "We run it as a fully guided expedition — fixed lines on the technical ground, experienced Sherpa support and generous summit windows — so you can focus on the climb itself.",
    ],
    image: p.image,
    hero: p.image,
    gallery: p.gallery,
    highlights: p.highlights,
    included: [
      "All climbing & national-park permits",
      "Lead climbing guide + Sherpa crew",
      "Base camp & high-camp tents and meals",
      "Group climbing hardware & fixed ropes",
      "All ground transport & domestic flights",
      "5% funds village schools & health posts",
    ],
    itinerary: [
      { day: "01–02", title: "Arrive & brief", detail: "Gear check, permits and final prep before flying out." },
      { day: "03–06", title: "Trek to base camp", detail: `Walk in through the ${approach} approach to base camp.` },
      { day: "07–10", title: "Acclimatisation rotations", detail: "Carry loads and sleep high to prepare for the summit." },
      { day: "11–13", title: "Summit push", detail: `Move to high camp and climb ${p.name} on the first clear window.` },
      { day: "14–16", title: "Descend & return", detail: "Strike base camp, trek out and fly back." },
    ],
  };
}

export const peakExpeditions: Trek[] = [
  makePeak({
    slug: "island-peak",
    featured: true,
    name: "Island Peak",
    height: "6,189 m",
    region: "Khumbu · Imja valley",
    days: "16 days",
    priceUSD: 2950,
    grade: "Trekking peak · PD+",
    season: "Apr–May · Oct–Nov",
    image: "/moutaineerings/island_peak.jpg",
    gallery: [photos.amaBaseCamp, photos.prepping, photos.snowedIn, photos.walking],
    tagline: "Nepal's most popular first 6,000 m summit",
    blurb:
      "Imja Tse — Island Peak — is the classic introduction to Himalayan climbing: a glacier approach, a fixed-rope headwall and a knife-edge summit ridge deep in the Khumbu.",
    highlights: ["Classic first 6,000 m peak", "Imja glacier & headwall", "Pairs with Everest Base Camp", "Big Lhotse & Makalu views"],
  }),
  makePeak({
    slug: "mera-peak",
    name: "Mera Peak",
    height: "6,476 m",
    region: "Hinku · Mera La",
    days: "18 days",
    priceUSD: 3150,
    grade: "Trekking peak · PD",
    season: "Apr–May · Oct–Nov",
    image: "/moutaineerings/mera-peak.webp",
    gallery: [photos.c2Ama, photos.prepping, photos.cook, photos.walking],
    tagline: "The highest trekking peak in Nepal",
    blurb:
      "The highest of Nepal's trekking peaks, Mera is more about altitude and endurance than technical climbing — and rewards you with five 8,000 m peaks on the skyline.",
    highlights: ["Highest trekking peak", "Five 8,000ers from the top", "Remote Hinku approach", "Glacier summit, low technicality"],
  }),
  makePeak({
    slug: "lobuche-east",
    name: "Lobuche East",
    height: "6,119 m",
    region: "Khumbu · Lobuche",
    days: "15 days",
    priceUSD: 2850,
    grade: "Trekking peak · PD+",
    season: "Apr–May · Oct–Nov",
    image: "/moutaineerings/lobuche-east.webp",
    gallery: [photos.c2Ama, photos.prepping, photos.snowedIn, photos.demali],
    tagline: "A sharp, scenic peak above the Khumbu glacier",
    blurb:
      "A genuinely alpine trekking peak above Lobuche village — mixed snow and rock to an airy summit, with the whole Everest skyline at your back.",
    highlights: ["Airy alpine summit", "Everest & Nuptse panorama", "Great EBC add-on", "Real mixed climbing"],
  }),
  makePeak({
    slug: "baruntse",
    name: "Baruntse",
    height: "7,162 m",
    region: "Khumbu · Hunku basin",
    days: "30 days",
    priceUSD: 8900,
    grade: "Expedition · AD",
    season: "Apr–May · Oct",
    image: "/moutaineerings/baruntse.jpg",
    gallery: [photos.c2Ama, photos.snowedIn, photos.prepping, photos.cook],
    tagline: "A committing 7,000 m expedition between giants",
    blurb:
      "Baruntse sits in a remote glacial basin ringed by Everest, Lhotse and Makalu — a serious, fixed-rope 7,000 m expedition for climbers ready to step up.",
    highlights: ["Remote Hunku basin", "Classic south-east ridge", "Surrounded by 8,000ers", "True expedition logistics"],
  }),
  makePeak({
    slug: "himlung-himal",
    name: "Himlung Himal",
    height: "7,126 m",
    region: "Manaslu · Nar Phu",
    days: "27 days",
    priceUSD: 7900,
    grade: "Expedition · PD+/AD",
    season: "Apr–May · Sep–Oct",
    image: "/moutaineerings/himlung_himal.jpg",
    gallery: [photos.demali, photos.c2Ama, photos.prepping, photos.walking],
    tagline: "One of the friendliest first 7,000 m peaks",
    blurb:
      "Tucked behind the Nar Phu valley near the Tibet border, Himlung is widely seen as one of the most achievable 7,000 m peaks — a perfect step toward the 8,000ers.",
    highlights: ["Approachable first 7,000er", "Remote Nar Phu approach", "Strong success rate", "Stepping stone to 8,000 m"],
  }),
  makePeak({
    slug: "putha-hiunchuli",
    name: "Putha Hiunchuli",
    height: "7,246 m",
    region: "Dhaulagiri · Dolpo edge",
    days: "28 days",
    priceUSD: 8200,
    grade: "Expedition · PD+",
    season: "Apr–May · Oct",
    image: "/moutaineerings/putha_hiunchuli.jpg",
    gallery: [photos.snowedIn, photos.demali, photos.prepping, photos.aspiring1],
    tagline: "The western anchor of the Dhaulagiri Himal",
    blurb:
      "Also called Dhaulagiri VII, Putha Hiunchuli rises at the wild western end of the Dhaulagiri range on the edge of Dolpo — a quiet, scenic 7,000 m objective.",
    highlights: ["Remote western Dhaulagiri", "Quiet, low-traffic peak", "Edge of the Dolpo wilderness", "Glaciated summit slopes"],
  }),
  // ---- more 6,000 m objectives ----
  makePeak({
    slug: "chulu-far-east",
    name: "Chulu Far East",
    height: "6,059 m",
    region: "Manang · Annapurna",
    days: "18 days",
    priceUSD: 3050,
    grade: "Trekking peak · PD",
    season: "Apr–May · Oct–Nov",
    image: "/moutaineerings/chulu.jpg",
    gallery: [photos.snowedIn, photos.prepping, photos.c2Ama, photos.nepal],
    tagline: "A friendly first 6,000er on the Annapurna Circuit",
    blurb:
      "Rising above Manang on the Annapurna Circuit, Chulu Far East is one of Nepal's most approachable climbing peaks — a straightforward glacier ascent with a huge panorama over the Annapurnas and Tilicho.",
    highlights: ["Pairs with the Annapurna Circuit", "Non-technical glacier summit", "Annapurna & Tilicho panorama", "Superb first 6,000 m climb"],
  }),
  makePeak({
    slug: "pisang-peak",
    name: "Pisang Peak",
    height: "6,091 m",
    region: "Manang · Annapurna",
    days: "17 days",
    priceUSD: 3100,
    grade: "Trekking peak · PD+",
    season: "Apr–May · Oct–Nov",
    image: "/moutaineerings/pisang-peak.jpg",
    gallery: [photos.walking, photos.snowedIn, photos.prepping, photos.c2Ama],
    tagline: "A shapely pyramid above the Marsyangdi valley",
    blurb:
      "A classic Annapurna-region trekking peak, Pisang is a clean pyramid of snow and rock climbed from a scenic high camp — a step up from the gentlest 6,000ers with a short, satisfying summit ridge.",
    highlights: ["Elegant pyramid summit", "Annapurna Circuit approach", "Snow slope & short ridge", "Great acclimatisation climb"],
  }),
  makePeak({
    slug: "ama-dablam",
    featured: true,
    name: "Ama Dablam",
    height: "6,812 m",
    region: "Khumbu · Everest region",
    days: "26 days",
    priceUSD: 8500,
    grade: "Expedition · TD",
    season: "Apr–May · Oct–Nov",
    image: "/moutaineerings/ama-dablam.jpg",
    gallery: [photos.c2Ama, photos.carries, photos.prepping, photos.demali],
    tagline: "The Matterhorn of the Himalaya",
    blurb:
      "The most beautiful peak in the Khumbu and one of the world's great technical objectives — Ama Dablam's exposed south-west ridge of rock, ice and the famous 'Dablam' hanging glacier is a serious, exhilarating climb for experienced mountaineers.",
    highlights: ["Iconic south-west ridge", "Genuinely technical climbing", "Above Everest Base Camp trail", "For experienced alpinists"],
  }),
  // ---- more 7,000 m objectives ----
  makePeak({
    slug: "pumori",
    name: "Pumori",
    height: "7,161 m",
    region: "Khumbu · Everest region",
    days: "34 days",
    priceUSD: 11500,
    grade: "Expedition · AD+",
    season: "Apr–May · Sep–Oct",
    image: "/moutaineerings/pumori.jpg",
    gallery: [photos.c2Ama, photos.snowedIn, photos.prepping, photos.amaBaseCamp],
    tagline: "Everest's elegant neighbour above Base Camp",
    blurb:
      "Standing directly above Everest Base Camp, Pumori is a striking, committing 7,000 m expedition on snow and ice, with an unrivalled view straight down the Khumbu icefall to Everest, Lhotse and Nuptse.",
    highlights: ["Towers over Everest Base Camp", "Serious snow & ice route", "Unmatched Everest views", "A true expedition step-up"],
  }),
  makePeak({
    slug: "tilicho-peak",
    name: "Tilicho Peak",
    height: "7,134 m",
    region: "Manang · Annapurna",
    days: "30 days",
    priceUSD: 9600,
    grade: "Expedition · AD",
    season: "Apr–May · Oct",
    image: "/moutaineerings/tilicho-peak.jpg",
    gallery: [photos.demali, photos.walking, photos.prepping, photos.nepal],
    tagline: "A remote 7,000er above the world's highest lake",
    blurb:
      "Rising beyond Tilicho Lake in the Annapurna massif, Tilicho Peak is a quiet, seldom-climbed 7,000 m expedition — long glacier approaches and sustained snow slopes to a summit ringed by the Annapurnas and Dhaulagiri.",
    highlights: ["Above famous Tilicho Lake", "Low-traffic Annapurna 7,000er", "Long glaciated approach", "Annapurna & Dhaulagiri views"],
  }),
];

export const peaks7000 = peakExpeditions.filter((p) => p.band === "7000m");
export const peaks6000 = peakExpeditions.filter((p) => p.band === "6000m");

/** Every bookable expedition (treks + peaks). */
export const allExpeditions: Trek[] = [...featuredTreks, ...peakExpeditions];
export const getExpedition = (slug: string) =>
  allExpeditions.find((e) => e.slug === slug);
export const getPeak = (slug: string) =>
  peakExpeditions.find((e) => e.slug === slug);

/* ----------------------------------------------------------------- */
/*  Stats                                                             */
/* ----------------------------------------------------------------- */
export const stats = [
  { value: 15, suffix: "+", label: "Years crafting journeys" },
  { value: 4800, suffix: "+", label: "Guests hosted" },
  { value: 98, suffix: "%", label: "Would travel again" },
];

/* ----------------------------------------------------------------- */
/*  Testimonials                                                      */
/* ----------------------------------------------------------------- */
export type Testimonial = {
  quote: string;
  name: string;
  trek: string;
  initials: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "Paradise Adventure doesn't just guide; they teach. I walked away from our 6,000 m peak with vastly improved rope work, crampon technique and alpine confidence.",
    name: "Tim",
    trek: "Melbourne, AU · 6,000 m peak",
    initials: "T",
  },
  {
    quote:
      "What sets Paradise Adventure apart is that they don't just 'haul' you up a hill. Dom makes it a point to teach foundational alpine skills — crampon work, ice-axe arrest, crevasse rescue and anchor building. By the time we pushed for our 6,000 m objective, we felt like active partners on the rope rather than clients.",
    name: "Pat M",
    trek: "Auckland, NZ · 6,000 m peak",
    initials: "PM",
  },
  {
    quote:
      "Leading a group across high passes at 5,300 m takes more than technical know-how; it takes a deep respect for the mountains and the local communities. Paradise Adventure's style blends professional capability with genuine, down-to-earth connection. It felt like an authentic old-school expedition, not a packaged tour.",
    name: "Sarah T.",
    trek: "Melbourne, AU · 5,300 m passes",
    initials: "ST",
  },
  {
    quote:
      "High-altitude climbing is as much a mental game as a physical one. Dom's positive energy is infectious. He keeps team morale high, ensures everyone is looking out for one another, and turns a team into a tight-knit family.",
    name: "Mark P.",
    trek: "Los Angeles, US · High-altitude climb",
    initials: "MP",
  },
  {
    quote:
      "Paradise Adventure delivers the exact opposite of a packaged tourist convoy. They curate expeditions to remote valleys and peaks that require real alpine grit but reward you with total isolation. An authentic, crowd-free mountaineering experience.",
    name: "Marcus G",
    trek: "Glasgow, SCT · Offbeat expedition",
    initials: "MG",
  },
  {
    quote:
      "Paradise Adventure takes you where the crowds don't go. Their knowledge of the offbeat trails is incredible, and the logistics were seamless from start to finish.",
    name: "David T.",
    trek: "Singapore, SG · Offbeat trek",
    initials: "DT",
  },
];

/* ----------------------------------------------------------------- */
/*  FAQ                                                               */
/* ----------------------------------------------------------------- */
export type Faq = { q: string; a: string; icon: string; img: string };

export const faqs: Faq[] = [
  {
    q: "Do I need previous trekking experience?",
    a: "For the flagship treks (Kanchenjunga, Dolpo) you should be a fit, regular hiker comfortable with multi-day walks and altitude. We grade every trip and are happy to suggest a build-up route if you're newer to it.",
    icon: "gauge",
    img: "/faq/previous-trek.png",
  },
  {
    q: "How do the restricted-area permits work?",
    a: "Upper Dolpo and Kanchenjunga both sit in restricted zones that require special permits and a registered guide. We arrange every permit end-to-end — it's all included in your trip price.",
    icon: "flag",
    img: photos.demali,
  },
  {
    q: "How big are the groups?",
    a: "Ten trekkers maximum, often fewer. Smaller groups move at a human pace, tread lighter and mean you actually get to know your guides and each other.",
    icon: "users",
    img: "/faq/group.png",
  },
  {
    q: "What's this about giving back?",
    a: "Five percent of every booking goes directly to community-run village schools and health posts in the Nepal valleys we trek through. It's built into the price — no upsell, reported back each season.",
    icon: "heart",
    img: "/faq/donation.png",
  },
  {
    q: "When is the best time to go?",
    a: "Spring (Mar–May) and autumn (Sep–Nov) are prime for most Himalayan treks. Dolpo, in the rain shadow, is best in summer (May–Sep) when the rest of Nepal is wet.",
    icon: "calendar",
    img: photos.weather,
  },
  {
    q: "Is travel insurance required?",
    a: "Yes — comprehensive insurance covering high-altitude trekking and helicopter evacuation is mandatory on all our trips. We'll point you to providers we trust.",
    icon: "shield",
    img: "/faq/helicopter-revive-insurance.png",
  },
  {
    q: "Can I join as a solo traveller?",
    a: "Absolutely — plenty of people come on their own. You'll join a small group of like-minded trekkers, and by the second tea house you won't feel solo at all. We can pair you in a twin room to keep costs down, or arrange a single supplement if you'd prefer your own space.",
    icon: "users",
    img: photos.walking,
  },
  {
    q: "How do payments and deposits work?",
    a: "A 20% deposit confirms your place, with the balance due 45 days before departure. You can pay securely by card (Stripe) or by bank transfer with a proof-of-payment upload — whichever suits you. Full terms are in our Booking & Cancellation Policy.",
    icon: "flag",
    img: photos.prepping,
  },
];

/* ----------------------------------------------------------------- */
/*  Gallery (masonry)                                                 */
/* ----------------------------------------------------------------- */
/** Home-gallery preview (first slots of the curated set). */
export const galleryImages = galleryPhotos.slice(0, 7);

export const INSTAGRAM_URL = "https://instagram.com";

/** Scenes for the footer band. */
export const footerScenes = [
  photos.khumbu,
  photos.nepal,
  photos.himalayas,
  photos.baseCamp,
  photos.demali,
];

/* ----------------------------------------------------------------- */
/*  Navigation                                                        */
/* ----------------------------------------------------------------- */
/* ----------------------------------------------------------------- */
/*  Founder / story copy                                              */
/* ----------------------------------------------------------------- */
export const about = {
  mission: {
    eyebrow: "Our story",
    title: "The Himalaya deserves to be seen beautifully.",
    body: [
      "Paradise Adventure was born from a simple conviction: the greatest mountains on earth deserve to be experienced fully — not endured. Founded in Kathmandu by guides who grew up beneath these peaks, we set out to build the journeys we always wished existed.",
      "Every itinerary is designed in-house and walked by us first. We hand-select the lodges with the finest views, curate every menu, and pace each day so there is always time for the light on the ridgeline and a second cup of coffee at sunrise.",
      "We are a fully licensed, government-certified Nepali company — not a reseller of someone else's trip. Our guides are salaried and certified, our porters carry insured loads, and every departure runs with rescue insurance, satellite communication and daily health checks.",
      "From your first airport pickup to your farewell dinner, one team sweats every detail so all you have to do is walk, look up and be moved.",
    ],
  },
  upThere: {
    eyebrow: "The Paradise philosophy",
    title: "Luxury is attention, not excess.",
    body: [
      "Real luxury at altitude isn't marble bathrooms — it's a warm towel at the lodge door, a guide who noticed you slowed before you did, a room positioned for the sunrise you came for. It is a hundred small decisions made in your favour before you thought to ask.",
      "Something still shifts up there. Your problems weigh less, your capacity surprises you, and the people you walk with become part of the story. Our job is simply to remove every friction between you and that feeling.",
    ],
  },
  bespoke: {
    eyebrow: "Tailor-made",
    title: "Dreaming of something entirely yours?",
    body: "A private departure for two. A family celebration at altitude. A peak you've circled for years. Talk to us — every Paradise journey begins as a conversation with a travel designer.",
  },
};

/** Shared "why we give back" copy (landing + about) — Nepal-first giving. */
export const giveBack = {
  eyebrow: "Why we give back",
  title: "Why we give back.",
  body: [
    "We put a share of every booking straight back into the valleys we walk — funding community-run village schools and health posts in regions like Dolpo, Kanchenjunga and the Solu Khumbu.",
    "Local first: we back Nepali, community-led causes in the places our treks actually pass through — not a charity on the other side of the world.",
  ],
  charity: "village schools & health posts",
};

export type NavChild = { label: string; href: string; note?: string; icon?: string };
export type NavItem = {
  label: string;
  href: string;
  columns?: number; // mega-menu column count (default 1)
  children?: NavChild[];
  cta?: { label: string; href: string };
  badge?: string; // small info pill shown beside the label (e.g. "coming soon")
};

/** Primary navigation — several items expand a floating mega-menu. */
export const nav: NavItem[] = [
  {
    label: "Treks",
    href: "/treks",
    columns: 2,
    cta: { label: "View all treks", href: "/treks" },
    children: [
      { label: "Kanchenjunga Base Camp", href: "/treks/kanchenjunga", icon: "tent", note: "24 days · 5,143 m" },
      { label: "Kanchenjunga Circuit", href: "/treks/kanchenjunga-circuit", icon: "route", note: "28 days · 5,143 m" },
      { label: "Upper Dolpo Trek", href: "/treks/dolpo", icon: "mappin", note: "21 days · 5,360 m" },
      { label: "Lower Dolpo Trek", href: "/treks/lower-dolpo", icon: "mappin", note: "14 days · 5,115 m" },
      { label: "Tsum Valley Trek", href: "/treks/manaslu-tsum", icon: "compass", note: "18 days · 5,106 m" },
      { label: "Dhaulagiri Circuit", href: "/treks/dhaulagiri-circuit", icon: "route", note: "18 days · 5,360 m" },
      { label: "Pikey Peak Trek", href: "/treks/pikey-peak", icon: "mountain", note: "7 days · 4,065 m" },
    ],
  },
  {
    label: "Mountaineering",
    href: "/mountaineering",
    cta: { label: "View all peaks", href: "/mountaineering" },
    children: [
      { label: "7000m Peaks", href: "/mountaineering?band=7000m", icon: "mountain", note: "Expedition objectives" },
      { label: "6000m Peaks", href: "/mountaineering?band=6000m", icon: "peak", note: "Trekking peaks · first summits" },
      { label: "Mountaineering guide", href: "/mountaineering/guide", icon: "users", note: "Skills, training & how it works" },
    ],
  },
  {
    label: "About",
    href: "/about",
    cta: { label: "About Paradise Adventure", href: "/about" },
    children: [
      { label: "Our story", href: "/about#our-story", icon: "compass", note: "Why Paradise Adventure exists" },
      { label: "Our team", href: "/about#our-team", icon: "users", note: "The people who get you up there" },
      { label: "Certifications & associations", href: "/about#certifications", icon: "shield", note: "Licensed & accredited" },
      { label: "Why us", href: "/about#why-us", icon: "star", note: "What sets us apart" },
      { label: "Testimonials", href: "/about#testimonials", icon: "heart", note: "Words from the rope team" },
    ],
  },
  {
    label: "Explore",
    href: "/blog",
    cta: { label: "Read the journal", href: "/blog" },
    children: [
      { label: "Blog & stories", href: "/blog", icon: "compass", note: "Guides & field notes" },
      { label: "Photo gallery", href: "/gallery", icon: "camera", note: "From our expeditions" },
      { label: "Trip guidance", href: "/guidance", icon: "shield", note: "Gear, permits & altitude" },
    ],
  },
  { label: "Contact", href: "/#contact" },
];

/** Compact link set used in the footer columns. */
export const navLinks = [
  { label: "Treks", href: "/treks" },
  { label: "Mountaineering", href: "/mountaineering" },
  { label: "Photography", href: "/photography" },
  { label: "Gallery", href: "/gallery" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
  { label: "Guidance", href: "/guidance" },
  { label: "Contact", href: "/#contact" },
];

/** Site-wide contact / social config — swap these for the real ones. */
export const site = {
  // WhatsApp number in international format, digits only (no +, spaces or dashes).
  whatsapp: "9779851159303",
  // Human-readable form for display (tel: links, footer, etc.).
  whatsappDisplay: "+977 9851159303",
  email: "info@paradiseadventurenepal.com",
};

/** Bank details shown on the manual bank-transfer payment option. Placeholders. */
export const bankDetails = {
  bankName: "Nabil Bank Ltd.",
  accountName: "Paradise Adventure Pvt. Ltd.",
  accountNumber: "0123 4567 8901 2345",
  swift: "NARBNPKA",
  branch: "Tokha, Kathmandu, Nepal",
  currencyNote:
    "Transfers accepted in USD or NPR equivalent. Please email your reference to info@paradiseadventurenepal.com.",
};

/* ----------------------------------------------------------------- */
/*  Our team + accreditation (About page)                            */
/* ----------------------------------------------------------------- */
export type TeamMember = { name: string; role: string; tag: string; meta: string; note: string; img: string };

export const team: TeamMember[] = [
  { name: "Deepak Thapa", role: "Founder & senior guide", tag: "Founder", meta: "500+ journeys led", note: "Born beneath these peaks; built Paradise Adventure to share them properly.", img: "/deepak-thapa.jpg" },
  { name: "Pemba Sherpa", role: "Head of expeditions", tag: "Mountain lead", meta: "High-altitude mountain guide", note: "Leads from the front on the high peaks — calm, certified and endlessly patient.", img: photos.aspiring3 },
  { name: "Bibek Basnet", role: "Guest experience & operations", tag: "The engine", meta: "Keeps it all running", note: "Makes every lodge, flight, permit and airport pickup line up flawlessly.", img: "/Bibek-Basnet.jpg" },
  { name: "Dr. Sylvia Rai", role: "Expedition doctor", tag: "Medical", meta: "MB ChB, MS, BMedSci (Hons)", note: "Watches over every guest's health from Kathmandu to the highest camp.", img: "/shall/photograher.jpeg" },
];

/** Only certifications with a logo present in /public/certs are shown. */
export const certifications = [
  { name: "Nepal Mountaineering Association", short: "NMA", logo: "/certs/nma.png" },
  { name: "Trekking Agencies' Association of Nepal", short: "TAAN", logo: "/certs/taan.jpg" },
  { name: "Nepal Tourism Board", short: "NTB", logo: "/certs/ntb.png" },
  { name: "Wilderness First Responder", short: "WFR", logo: "/certs/wilderness-first.png" },
  { name: "IFMGA mountain guides", short: "IFMGA", logo: "/certs/IFMGA.jpg.jpeg" },
  { name: "Tripadvisor", short: "Tripadvisor", logo: "/certs/TRIP.png" },
  { name: "Leave No Trace", short: "LNT", logo: "/certs/leave-no-trace.png" },
];

/* ----------------------------------------------------------------- */
/*  Guidance topics (/guidance)                                      */
/* ----------------------------------------------------------------- */
export type GuideTopic = {
  slug: string;
  icon: string;
  title: string;
  /** Short one-liner used in the sticky index + section subtitle. */
  lead: string;
  /** Rich, informative body copy (2–4 paragraphs). */
  intro: string[];
  /** Illustration image + alt for the section. */
  image: string;
  imageAlt: string;
  /** Key take-away bullets. */
  points?: string[];
  /** Optional highlighted tip/callout shown in a box. */
  tip?: { title: string; body: string };
};

export const guidance: GuideTopic[] = [
  {
    slug: "gear-list",
    icon: "shield",
    title: "Gear list",
    lead: "Pack light, pack right — the full kit list, sorted by category.",
    intro: [
      "Getting your kit right is the difference between quietly enjoying a Himalayan trek and enduring it. The trails are long, the temperature can swing from t-shirt warmth at midday to well below freezing at night, and once you leave the road there is nowhere to buy the thing you forgot. So we send every trekker a personalised kit list on booking, tuned to the specific trek, season and altitude.",
      "The list below is the backbone of that kit, grouped into six categories so you can pack — and check off — one section at a time. Aim for a single soft duffel (around 12–15 kg) that a porter carries, plus a daypack of 25–35 litres that stays with you for water, layers, snacks, camera and documents.",
      "Two rules save most people: build a layering system rather than one heavy jacket, and break your boots in for several weeks before you fly. Everything else is refinement.",
    ],
    image: "/guidance/trekking-gears.jpg",
    imageAlt: "Trekking gear laid out and ready to pack",
    tip: {
      title: "Weight tip",
      body: "Porters carry a limited, insured load, so keep your duffel to the weight we specify for your trek. Wear your heaviest layers and boots on the flight in — it saves duffel weight and means you still have them if a bag is delayed.",
    },
  },
  {
    slug: "altitude-sickness",
    icon: "gauge",
    title: "Altitude & acclimatisation",
    lead: "The single biggest risk at altitude — and how our itineraries manage it.",
    intro: [
      "Above roughly 2,500 m the air holds less oxygen, and your body needs time to adapt. Acute Mountain Sickness (AMS) is the mild, common form — headache, poor sleep, nausea, loss of appetite. Left unchecked it can progress to the serious, life-threatening forms (HACE and HAPE). The good news: with a sensible ascent profile it is almost entirely preventable, and it has nothing to do with fitness — strong, young trekkers are just as susceptible.",
      "Every Paradise Adventure itinerary is built around the golden rule of \"climb high, sleep low\": we gain height gradually, build acclimatisation days into the schedule above 3,500 m, and never rush the profile to save a day. Your guide checks in with the group daily and carries a pulse oximeter and emergency oxygen.",
      "Your job is simpler: walk at a slow, conversational pace, drink far more water than feels natural (3–4 litres a day), eat even when your appetite fades, and tell your guide the moment you feel off. Symptoms that are getting worse mean one thing — descend. There is no summit or pass worth pushing through it for.",
    ],
    image: photos.snowedIn,
    imageAlt: "A high, snow-bound camp where acclimatisation matters most",
    points: [
      "Ascend gradually — extra rest/acclimatisation nights built in above 3,500 m",
      "Hydrate hard (3–4 L/day) and walk at a conversational pace",
      "Know the signs: headache, nausea, poor sleep, dizziness, breathlessness at rest",
      "Never ascend with worsening symptoms — the fix is always to descend",
      "Guides carry a pulse oximeter and emergency oxygen; talk to them early",
    ],
    tip: {
      title: "Ask about Diamox",
      body: "Acetazolamide (Diamox) can help prevent AMS on faster profiles. It's a personal medical decision — discuss it with your own doctor before you travel and carry it if they advise it.",
    },
  },
  {
    slug: "nepal-visa",
    icon: "mappin",
    title: "Nepal visa & arrival",
    lead: "Visa on arrival is simple — here's exactly what to bring.",
    intro: [
      "Most nationalities can get a tourist visa on arrival at Kathmandu's Tribhuvan International Airport or at land borders, so you don't need to arrange anything with an embassy beforehand. Visas come in 15-, 30- and 90-day options, payable in cash (USD is easiest) at the airport.",
      "You can save yourself the longest queue by completing the online application at Nepal's official immigration portal within 15 days of arrival, printing the receipt, and bringing it with you. Have a passport-sized photo ready either way.",
      "When you land, our team meets you on the other side of immigration and transfers you to your hotel — one less thing to think about after a long flight.",
    ],
    image: "/guidance/nepal-visa.jpg",
    imageAlt: "Nepal visa and passport for arrival in Kathmandu",
    points: [
      "Passport valid 6+ months with at least one blank page",
      "One passport photo + USD cash for the visa fee",
      "15 / 30 / 90-day tourist visas available on arrival",
      "Apply online beforehand (immigration.gov.np) to skip the queue",
    ],
  },
  {
    slug: "permits",
    icon: "flag",
    title: "TIMS & trekking permits",
    lead: "The paperwork the mountains require — all arranged by us.",
    intro: [
      "Trekking in Nepal is regulated, and the offbeat regions we specialise in are the most regulated of all. Depending on your route you may need a TIMS (Trekkers' Information Management System) card, national-park or conservation-area entry permits, and — for places like Upper Dolpo, Kanchenjunga, Mustang and Manaslu — a Restricted-Area Permit that legally requires a registered guide and a minimum group size.",
      "This is where a homegrown operator earns its keep. We arrange every permit end-to-end, handle the registrations and checkpoints, and build the cost into your trip price so there are no surprises. You simply bring your passport and photos; we do the rest.",
      "It also means you're trekking legally and responsibly. The permit fees fund conservation and local communities, and the guide requirement in restricted zones is a genuine safety measure in some of the remotest country on earth.",
    ],
    image: photos.demali,
    imageAlt: "A remote, restricted-area summit ridge",
    points: [
      "TIMS card for trekking regions",
      "National-park & conservation-area entry permits",
      "Restricted-area permits (Dolpo, Kanchenjunga, Mustang, Manaslu…)",
      "Climbing permits for trekking & expedition peaks",
    ],
    tip: {
      title: "All included",
      body: "Every permit your itinerary needs is arranged by us and included in the trip price. You never have to queue at a government office or work out which permit applies where.",
    },
  },
  {
    slug: "travel-suggestions",
    icon: "compass",
    title: "When to come & travel tips",
    lead: "Seasons, timing and the small things that make a trip smoother.",
    intro: [
      "The two prime trekking seasons are spring (March–May), when the rhododendron forests bloom and the days lengthen, and autumn (September–November), which brings the clearest, most stable skies of the year. Winter treks are possible on lower routes for those who don't mind the cold, while the summer monsoon (June–August) is best avoided in most regions — though the rain-shadow lands like Dolpo and Mustang stay dry and are at their best.",
      "However fixed your dates, arrive in Kathmandu a day or two before the trek starts. Domestic flights to mountain airstrips are weather-dependent and can shift, and that buffer turns a stressful missed connection into a relaxed extra day exploring the city. Leave a spare day at the end for the same reason.",
      "On the trail, pack a soft duffel for the porters and a comfortable daypack for yourself, carry small-denomination cash for tea houses and tips, and download offline maps and a good book — evenings are long, mobile signal is patchy, and that's rather the point.",
    ],
    image: photos.walking,
    imageAlt: "Walking out through the Khumbu on a clear autumn day",
    points: [
      "Best seasons: spring (Mar–May) & autumn (Sep–Nov)",
      "Arrive 1–2 days early to buffer weather-dependent mountain flights",
      "Pack a soft duffel for porters, a comfortable daypack for yourself",
      "Carry small cash for tea houses, tips and the odd hot shower",
    ],
  },
  {
    slug: "travel-insurance",
    icon: "heart",
    title: "Travel insurance",
    lead: "Mandatory on every trip — and it must cover the right things.",
    intro: [
      "Comprehensive travel insurance is a non-negotiable condition of joining any Paradise Adventure trip, and not all policies are equal. In the mountains, the two things that matter most are the maximum altitude your policy covers and whether it includes helicopter search, rescue and evacuation — because if someone needs to come off the mountain fast, a helicopter is often the only way, and it is expensive.",
      "Check the small print: your policy must cover trekking (and, on climbs, mountaineering) up to the maximum altitude of your specific itinerary. A standard holiday policy usually stops well below where we go. It should also cover medical treatment, emergency repatriation and trip cancellation.",
      "We're happy to point you towards specialist providers other trekkers have used and trusted. Bring your policy number and the insurer's 24-hour emergency line — we keep a copy on file for the trip, just in case.",
    ],
    image: "/guidance/travel-insurance.jpg",
    imageAlt: "Travel insurance documents for a high-altitude trek",
    points: [
      "Cover to your trek's (or climb's) maximum altitude",
      "Helicopter search, rescue & evacuation included",
      "Medical treatment, repatriation and trip cancellation",
      "We'll point you to specialist providers we trust",
    ],
    tip: {
      title: "Bring the details",
      body: "Carry your policy number and the insurer's 24-hour emergency phone number, and send us a copy before departure. If it's ever needed, minutes matter.",
    },
  },
];

/* ----------------------------------------------------------------- */
/*  Blog / journal                                                   */
/* ----------------------------------------------------------------- */
export type BlogPost = {
  slug: string;
  title: string;
  category: string;
  date: string; // display date
  readTime: string;
  image: string;
  excerpt: string;
  content: { heading: string; paragraphs: string[] }[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "upper-dolpo-forbidden-kingdom",
    title: "Upper Dolpo: Inside Nepal's Last Forbidden Kingdom",
    category: "Destinations",
    date: "12 Jun, 2026",
    readTime: "7 min read",
    image: photos.nepal,
    excerpt:
      "Beyond the Dhaulagiri massif lies a roadless Buddhist kingdom that stayed closed to outsiders until 1989. Here's what it's really like to walk it.",
    content: [
      {
        heading: "A kingdom out of time",
        paragraphs: [
          "Tucked behind the Himalaya in Nepal's remote north-west, Upper Dolpo feels less like a trek and more like time travel. The landscape is high desert — ochre cliffs, turquoise lakes and whitewashed gompas that have looked the same for six centuries. This is the land made famous by Peter Matthiessen's The Snow Leopard, and it still rewards patience the way it did then.",
          "Because the region sits in the rain shadow of the Dhaulagiri and Kanjiroba massifs, the culture here is Tibetan to the core. Villages like Saldang and Shimen keep the old Bon and Buddhist traditions alive, and the rhythm of yak caravans and barley harvests sets the pace of every day on the trail.",
        ],
      },
      {
        heading: "Permits and access",
        paragraphs: [
          "Upper Dolpo is a restricted area. You'll need a special permit (currently USD 500 for the first 10 days, plus the Shey Phoksundo National Park fee), and you must travel with a registered agency and a licensed guide — solo trekking isn't allowed. We handle the paperwork end to end.",
          "Access is part of the adventure. Most itineraries fly Kathmandu–Nepalgunj–Juphal, then walk from there. There are no roads into the upper valleys, which is exactly why they remain so untouched.",
        ],
      },
      {
        heading: "When to go and what to expect",
        paragraphs: [
          "The rain shadow makes Dolpo one of the few Nepal regions trekkable through the monsoon (June–August), when the rest of the country is socked in. Spring and autumn are reliable too, though high passes like the Kang La and Saldang La can hold snow.",
          "Expect long days, basic camping (there are few teahouses up high), and altitudes above 5,000 m. Come fit, come acclimatised, and come ready for one of the last genuinely wild treks left in the Himalaya.",
        ],
      },
    ],
  },
  {
    slug: "kanchenjunga-base-camp-guide",
    title: "Kanchenjunga Base Camp: A Complete Trekking Guide",
    category: "Trek guides",
    date: "08 Jun, 2026",
    readTime: "9 min read",
    image: photos.himalayas,
    excerpt:
      "The world's third-highest peak guards Nepal's far east — remote, restricted and gloriously uncrowded. Everything you need to plan the trek.",
    content: [
      {
        heading: "Why Kanchenjunga",
        paragraphs: [
          "At 8,586 m, Kanchenjunga is the third-highest mountain on Earth and the highest in India's and Nepal's eastern Himalaya. Yet a fraction of the trekkers who queue for Everest Base Camp ever make it here. The reward for the extra effort is solitude, raw scenery and a corridor of villages largely untouched by mass tourism.",
          "The trek threads through subtropical forest, terraced Limbu and Rai farmland, and finally up into glacial moraine beneath a wall of 7,000- and 8,000-metre peaks.",
        ],
      },
      {
        heading: "The route — north and south",
        paragraphs: [
          "There are two base camps. Pangpema (North Base Camp, 5,143 m) sits beneath Kanchenjunga's vast north face; Oktang (South Base Camp) looks up at the Yalung Glacier. The classic circuit links both over the Sele La passes, making a full loop of roughly three weeks.",
          "Most departures start from Taplejung after a flight to Bhadrapur. From there it's a steady, scenic build through Ghunsa and Khambachen before the final push to the moraine.",
        ],
      },
      {
        heading: "Fitness, altitude and timing",
        paragraphs: [
          "This is a committing trek — long days, real remoteness and limited evacuation options, so good fitness and proper acclimatisation matter. Kanchenjunga is a restricted area requiring a permit and a minimum of two trekkers with a registered guide.",
          "Spring (March–May) brings rhododendron forests in bloom; autumn (October–November) delivers the clearest mountain views. We avoid the monsoon here — the eastern hills get the brunt of it.",
        ],
      },
    ],
  },
  {
    slug: "altitude-sickness-high-passes",
    title: "Altitude Sickness on Nepal's High Passes: How to Stay Safe",
    category: "Trek smart",
    date: "02 Jun, 2026",
    readTime: "6 min read",
    image: photos.weather,
    excerpt:
      "Acute Mountain Sickness is the single biggest risk above 3,500 m — and it's almost entirely preventable. Here's how we manage it.",
    content: [
      {
        heading: "What actually happens at altitude",
        paragraphs: [
          "As you climb, the air thins and every breath carries less oxygen. Your body adapts — breathing faster, making more red blood cells — but that adaptation takes time. Push up too quickly and you risk Acute Mountain Sickness (AMS): headache, nausea, poor sleep and fatigue.",
          "Left unchecked, AMS can progress to the serious, life-threatening forms — HACE (brain) and HAPE (lungs). The single most important thing to understand is that altitude illness is about the rate of ascent, not your fitness. Strong, young trekkers get it too.",
        ],
      },
      {
        heading: "The golden rules of acclimatisation",
        paragraphs: [
          "Climb high, sleep low. Above 3,000 m, we limit the gain in sleeping altitude to roughly 300–500 m per night and build in rest days. Hydrate hard, walk at a conversational pace, and never ignore a headache that won't shift.",
          "Our itineraries are deliberately unhurried for exactly this reason — extra nights above 3,500 m aren't padding, they're safety. Diamox can help, but it's a supplement to good pacing, not a substitute.",
        ],
      },
      {
        heading: "Knowing when to descend",
        paragraphs: [
          "The rule is simple and absolute: if symptoms are worsening, you go down. A few hundred metres of descent often resolves AMS completely. Our guides are trained to spot the warning signs early and carry the means to respond.",
          "Every trip runs with comprehensive medical cover and a clear evacuation plan. Respect the mountain's timeline and the high passes will reward you.",
        ],
      },
    ],
  },
  {
    slug: "beyond-everest-base-camp",
    title: "Why We Skip Everest Base Camp — and Where We Go Instead",
    category: "Offbeat Nepal",
    date: "28 May, 2026",
    readTime: "5 min read",
    image: photos.demali,
    excerpt:
      "Everest Base Camp sees thousands of trekkers a season. We walk the other way — into valleys that still feel like discovery.",
    content: [
      {
        heading: "The cost of the crowds",
        paragraphs: [
          "There's nothing wrong with wanting to see Everest. But the classic Base Camp trail now carries enormous foot traffic in peak season — busy lodges, queues on the trail and a wilderness experience that can feel anything but wild.",
          "We built Paradise Adventure around the opposite idea: the corners of Nepal most travellers never see, where the trail is yours and the welcome in each village is genuine.",
        ],
      },
      {
        heading: "Our five favourite alternatives",
        paragraphs: [
          "Kanchenjunga for raw 8,000 m drama in the far east. Upper and Lower Dolpo for high-desert Tibetan culture. Nar Phu for hidden medieval villages off the Annapurna Circuit. Makalu-Barun for pristine cloud forest and the Barun valley. And Tsum, a sacred hidden valley on the Manaslu side.",
          "Every one of these delivers the scale of Everest without the scrum — and the permits that keep them restricted are exactly what keeps them special.",
        ],
      },
      {
        heading: "Going offbeat, responsibly",
        paragraphs: [
          "Remote travel carries responsibility. We run small groups, employ local guides and porters, and put 5% of every booking into village schools and health posts in the regions we trek.",
          "Walking the other way isn't just better for you — done right, it's better for the places and people you're walking through.",
        ],
      },
    ],
  },
  {
    slug: "best-time-restricted-regions",
    title: "Best Time to Trek Nepal's Restricted Regions",
    category: "Planning",
    date: "20 May, 2026",
    readTime: "6 min read",
    image: photos.khumbu,
    excerpt:
      "Dolpo, Mustang and Nar Phu each have their own weather windows. Time it right and you'll have the trail almost to yourself.",
    content: [
      {
        heading: "Spring (March–May)",
        paragraphs: [
          "Spring is prime time across most of Nepal. Days lengthen, temperatures climb and the mid-hills erupt with rhododendron blossom. Higher passes are clearing of winter snow by late March, and the stable weather makes for reliable mountain views.",
          "It's our favourite window for the eastern treks like Kanchenjunga and Makalu, where the forests are at their best.",
        ],
      },
      {
        heading: "Autumn (September–November)",
        paragraphs: [
          "After the monsoon washes the haze from the sky, autumn delivers the crispest, clearest mountain panoramas of the year. The trails are dry, the air is settled and the harvest is in across the villages.",
          "It's the most popular season for good reason — though in the restricted regions, 'popular' still means quiet by Himalayan standards.",
        ],
      },
      {
        heading: "The rain-shadow secret: trekking in monsoon",
        paragraphs: [
          "Here's the trick few travellers know: Dolpo, Upper Mustang and parts of Nar Phu sit in the Himalaya's rain shadow. While the rest of Nepal is under monsoon cloud from June to August, these high-desert valleys stay relatively dry and trekkable.",
          "If you want genuine solitude and a green-season escape, the rain-shadow regions are the answer. We run dedicated monsoon departures into Dolpo and Mustang for exactly this reason.",
        ],
      },
    ],
  },
];

export const getPost = (slug: string) => blogPosts.find((p) => p.slug === slug);

/* ----------------------------------------------------------------- */
/*  Detail-page shared data (tabs: includes, gear, dates, reviews)    */
/* ----------------------------------------------------------------- */
/** Standard "not included" list, shown alongside each trek's `included`. */
export const notIncluded = [
  "International flights to/from Nepal",
  "Travel & high-altitude insurance",
  "Personal trekking & climbing gear",
  "Nepal entry visa fees",
  "Tips for guides and porters",
  "Personal expenses (drinks, wifi, laundry)",
];

export type GearTier = "Must Have" | "Recommended" | "Optional";
export type GearItem = { name: string; note: string; tier: GearTier };
export type GearCategory = { key: string; title: string; icon: string; items: GearItem[] };

/** A practical Himalaya packing checklist, shared across treks/peaks. */
export const gearList: GearCategory[] = [
  {
    key: "clothing",
    title: "Clothing & Layers",
    icon: "shield",
    items: [
      { name: "Moisture-wicking base layer (top & bottom)", note: "Synthetic or merino wool — avoid cotton", tier: "Must Have" },
      { name: "Fleece jacket or mid-layer", note: "For warmth at high altitude", tier: "Must Have" },
      { name: "Waterproof & windproof outer jacket", note: "Gore-Tex or similar recommended", tier: "Must Have" },
      { name: "Down jacket or insulated vest", note: "Lightweight packable down recommended", tier: "Must Have" },
      { name: "Trekking trousers (2–3 pairs)", note: "Quick-dry fabric preferred", tier: "Must Have" },
      { name: "Warm hat, sun hat & buff", note: "Cover ears above 3,000 m", tier: "Must Have" },
      { name: "Gloves — liner + insulated", note: "Two pairs for the high passes", tier: "Recommended" },
    ],
  },
  {
    key: "footwear",
    title: "Footwear",
    icon: "route",
    items: [
      { name: "Broken-in waterproof trekking boots", note: "Ankle support is essential", tier: "Must Have" },
      { name: "Camp shoes / sandals", note: "To rest your feet at teahouses", tier: "Recommended" },
      { name: "Trekking socks (4–5 pairs)", note: "Wool or synthetic — avoid cotton", tier: "Must Have" },
      { name: "Gaiters", note: "For snow and scree sections", tier: "Optional" },
    ],
  },
  {
    key: "camping",
    title: "Camping & Sleeping",
    icon: "tent",
    items: [
      { name: "Sleeping bag (rated −10 °C or lower)", note: "Teahouse blankets are thin", tier: "Must Have" },
      { name: "Sleeping bag liner", note: "Adds warmth and keeps it clean", tier: "Recommended" },
      { name: "Trekking backpack (50–60 L)", note: "Waterproof cover or pack liner", tier: "Must Have" },
      { name: "Daypack (20–30 L)", note: "For essentials while porter carries the main bag", tier: "Recommended" },
      { name: "Dry bags / waterproof stuff sacks", note: "Keep electronics and clothes dry", tier: "Must Have" },
    ],
  },
  {
    key: "documents",
    title: "Documents & Money",
    icon: "flag",
    items: [
      { name: "Valid passport (6+ months validity)", note: "Required for all permits and check-ins", tier: "Must Have" },
      { name: "Nepal visa", note: "On arrival at Kathmandu airport or online", tier: "Must Have" },
      { name: "Travel insurance documents", note: "Must cover altitude & helicopter evacuation", tier: "Must Have" },
      { name: "Passport photos & permit copies", note: "Several spare passport photos", tier: "Recommended" },
      { name: "Nepali Rupees (cash)", note: "ATMs are unavailable on most trails", tier: "Must Have" },
    ],
  },
  {
    key: "health",
    title: "Health & Safety",
    icon: "heart",
    items: [
      { name: "Personal first-aid kit", note: "Plus any prescription medication", tier: "Must Have" },
      { name: "Sun protection (SPF 50, lip balm)", note: "UV is intense at altitude", tier: "Must Have" },
      { name: "Glacier glasses / UV sunglasses", note: "Category 3–4 for snow", tier: "Must Have" },
      { name: "Water purification (tablets/filter)", note: "Refill safely on the trail", tier: "Must Have" },
      { name: "Diamox (consult your doctor)", note: "For acclimatisation, if advised", tier: "Optional" },
    ],
  },
  {
    key: "electronics",
    title: "Electronics & Extras",
    icon: "gauge",
    items: [
      { name: "Headtorch + spare batteries", note: "For early starts and teahouses", tier: "Must Have" },
      { name: "Power bank (20000 mAh+)", note: "Charging is costly and unreliable on trail", tier: "Must Have" },
      { name: "Universal travel adapter", note: "Nepal uses Type C, D and M sockets", tier: "Recommended" },
      { name: "Camera or smartphone", note: "The scenery deserves documenting", tier: "Optional" },
      { name: "Trekking poles", note: "Save your knees on the descents", tier: "Recommended" },
    ],
  },
];

export type Review = { name: string; country: string; rating: number; date: string; text: string };

/** Sample traveller reviews, shared across detail pages. */
export const reviews: Review[] = [
  { name: "Felicite Black", country: "Australia", rating: 5, date: "Nov 2025", text: "I was terrified it would be too hard — but the pacing was perfect. Standing at the pass with tears in my eyes, I understood why people keep coming back to Nepal." },
  { name: "Marcus Lindqvist", country: "Sweden", rating: 5, date: "Oct 2025", text: "Genuinely offbeat. We barely saw another group for days. The guides were superb — calm, funny and rock-solid on safety." },
  { name: "Priya Nair", country: "United Kingdom", rating: 5, date: "May 2025", text: "Small group, huge mountains. Every logistic was handled so I could just walk and take it all in. Already planning the next one." },
  { name: "Daniel Okafor", country: "Canada", rating: 4, date: "Apr 2025", text: "Tough but unforgettable. The acclimatisation days made all the difference. Teahouses were basic in the best way." },
];

/** Deterministic sample departures for a trek/peak (no live dates → SSG-safe). */
export function departures(slug: string) {
  const dates = ["15 Mar 2026", "02 Apr 2026", "21 Apr 2026", "12 May 2026", "18 Sep 2026", "06 Oct 2026"];
  const n = slug.length;
  return dates.map((date, i) => {
    const spots = 2 + ((n * (i + 3)) % 8);
    return { date, spots, status: spots <= 3 ? "Almost full" : "Available" as const };
  });
}
