/**
 * Country hub content — the landing pages reached from the Nepal / Bhutan /
 * Tibet nav items. Each hub has a hero, an intro, a set of "what you can do"
 * highlight tiles, and category sections (Trekking, Luxury, Cultural, Day Trips,
 * Extend Your Trip, …) each with a short overview, a few preview cards and a
 * link to its dedicated page. Cards are pulled from the real trek / journey data
 * where possible.
 */
import { photos } from "./data";

export type HubCard = { name: string; meta: string; href: string; image: string };

export type HubCategory = {
  key: string;
  title: string;
  lead: string;
  /** link to the dedicated page for this category */
  href: string;
  ctaLabel: string;
  cards: HubCard[];
};

export type HubHighlight = { icon: string; title: string; text: string };

export type Country = {
  slug: "nepal" | "bhutan" | "tibet";
  name: string;
  kicker: string;
  hero: string;
  lead: string;
  intro: string[];
  /** quick facts strip */
  facts: { label: string; value: string }[];
  /** "what you can do here" tiles */
  highlights: HubHighlight[];
  categories: HubCategory[];
};

/* ----------------------------------------------------------------- */
/*  NEPAL                                                             */
/* ----------------------------------------------------------------- */
const nepal: Country = {
  slug: "nepal",
  name: "Nepal",
  kicker: "The heart of the Himalaya",
  hero: photos.himalayas,
  lead: "Eight of the world's fourteen 8,000-metre peaks, the greatest trails on earth, and a warmth of welcome you'll carry home.",
  intro: [
    "Nepal is where Paradise Adventure began, and where we know every trail, pass and teahouse by name. From the classic routes to Everest and Annapurna to the roadless, restricted corners few ever reach, this is trekking at its purest — softened by hand-picked lodges and guides who grew up beneath these peaks.",
    "But Nepal is far more than its mountains. Ancient cities and living temples, jungle safaris in the Terai, paragliding over Pokhara's lake, whitewater rivers and helicopter flights to breakfast beneath Everest — everything below is something we can build into your journey.",
  ],
  facts: [
    { label: "8000m peaks", value: "8 of 14" },
    { label: "Trek routes", value: "10+" },
    { label: "Best seasons", value: "Mar–May · Sep–Nov" },
    { label: "Base", value: "Kathmandu" },
  ],
  highlights: [
    { icon: "peak", title: "Legendary treks", text: "Everest, Annapurna, Manaslu and the restricted valleys beyond." },
    { icon: "gem", title: "Five-star comfort", text: "The same great trails walked lodge-to-lodge in luxury." },
    { icon: "compass", title: "Culture & heritage", text: "UNESCO durbar squares, temples and living traditions." },
    { icon: "heli", title: "Adventures & add-ons", text: "Safari, rafting, paragliding and scenic mountain flights." },
  ],
  categories: [
    {
      key: "trekking",
      title: "Trekking in Nepal",
      lead: "Legendary trails and roadless corners — walked at your pace, returned each night to the warmest lodges on the mountain.",
      href: "/treks",
      ctaLabel: "Browse all treks",
      cards: [
        { name: "Everest Base Camp", meta: "12–14 days · Khumbu", href: "/treks?q=everest", image: photos.khumbu },
        { name: "Annapurna Circuit", meta: "12–18 days · Annapurna", href: "/treks?q=annapurna", image: photos.himalayas },
        { name: "Manaslu & Tsum Valley", meta: "18 days · Gorkha", href: "/treks/manaslu-tsum", image: photos.walking },
        { name: "Upper Mustang", meta: "16 days · Trans-Himalaya", href: "/treks/upper-mustang", image: photos.nepal },
      ],
    },
    {
      key: "luxury",
      title: "Luxury Treks",
      lead: "The great trails in five-star comfort — boutique lodges, private chefs and optional heli-legs.",
      href: "/journeys/luxury-treks",
      ctaLabel: "See luxury treks",
      cards: [
        { name: "Luxury Everest View Heli Trek", meta: "7 days · Gentle", href: "/tours/luxury-travel", image: photos.accommodation },
        { name: "Annapurna in Luxury", meta: "9 days · Moderate", href: "/tours/luxury-travel", image: photos.demali },
        { name: "VIP Everest Base Camp", meta: "10 days · Private", href: "/tours/luxury-travel", image: photos.baseCamp },
      ],
    },
    {
      key: "cultural",
      title: "Cultural Tours & Sightseeing",
      lead: "Temples, durbar squares and living traditions across the Kathmandu valley and beyond.",
      href: "/tours/cultural-tours",
      ctaLabel: "Explore cultural tours",
      cards: [
        { name: "Kathmandu Heritage Tour", meta: "3 days · UNESCO sites", href: "/tours/cultural-tours", image: photos.nepal },
        { name: "Glimpse of Nepal", meta: "7 days · Kathmandu & Pokhara", href: "/tours/cultural-tours", image: photos.himalayas },
        { name: "Upper Mustang Tiji Festival", meta: "12 days · Lo Manthang", href: "/tours/cultural-tours", image: photos.snowedIn },
      ],
    },
    {
      key: "day-trips",
      title: "Day Trips",
      lead: "The big Himalayan moments — sunrise flights, day hikes and heli tours — back before dinner.",
      href: "/journeys/day-trips",
      ctaLabel: "View day trips",
      cards: [
        { name: "Everest Base Camp Helicopter Tour", meta: "1 day · Scenic heli", href: "/tours/helicopter-tours", image: photos.demali },
        { name: "Scenic Mountain Flight", meta: "1 hr · Everest range", href: "/tours/helicopter-tours", image: photos.himalayas },
        { name: "Kathmandu with Nagarkot", meta: "1 day · Sunrise & heritage", href: "/tours/cultural-tours", image: photos.nepal },
      ],
    },
    {
      key: "extend",
      title: "Extend Your Trip",
      lead: "Round off the mountains — jungle safari, rafting, paragliding and lakeside days.",
      href: "/journeys/extend-your-trip",
      ctaLabel: "Add an extension",
      cards: [
        { name: "Chitwan Jungle Safari", meta: "2–3 days · Terai", href: "/tours/wildlife-safari", image: photos.walking },
        { name: "Paragliding in Pokhara", meta: "Half day · Lakeside", href: "/journeys/extend-your-trip", image: photos.accommodation },
        { name: "Trishuli River Rafting", meta: "1–2 days · Whitewater", href: "/journeys/extend-your-trip", image: photos.weather },
      ],
    },
  ],
};

/* ----------------------------------------------------------------- */
/*  BHUTAN                                                            */
/* ----------------------------------------------------------------- */
const bhutan: Country = {
  slug: "bhutan",
  name: "Bhutan",
  kicker: "The last Himalayan kingdom",
  hero: "/best-of-bhutan/paro-tshechu.jpg",
  lead: "Dzongs, masked festivals and the cliff-clinging Tiger's Nest — a kingdom that measures success in happiness.",
  intro: [
    "Bhutan opens to only a fortunate few, and rewards them with a Himalaya untouched by mass tourism: fortress-monasteries above cloud-filled valleys, prayer-flag passes, and the famous Tiger's Nest balanced on its 900-metre cliff.",
    "Whether you come for a spectacular Tshechu festival, a gentle cultural circuit through Paro, Thimphu and Punakha, or a high trek toward Laya, every Bhutan journey is private, unhurried and handled end to end — visa, flights and all.",
  ],
  facts: [
    { label: "Entry", value: "Curated & permitted" },
    { label: "Icon", value: "Tiger's Nest" },
    { label: "Best seasons", value: "Mar–May · Sep–Nov" },
    { label: "Gateway", value: "Paro" },
  ],
  highlights: [
    { icon: "dzong", title: "Dzongs & valleys", text: "Paro, Thimphu, Punakha and the Phobjikha crane valley." },
    { icon: "compass", title: "Festivals", text: "The masked cham dances of the great Tshechus." },
    { icon: "peak", title: "Himalayan treks", text: "Druk Path, Jumolhari and the remote north to Laya." },
    { icon: "gem", title: "Private & unhurried", text: "Boutique hotels, a personal guide, every detail handled." },
  ],
  categories: [
    {
      key: "cultural",
      title: "Cultural Tours & Sightseeing",
      lead: "The unhurried grand tour — dzongs, temples and the valleys that define Bhutan.",
      href: "/journeys/trip/bhutan-cultural-tour",
      ctaLabel: "Explore cultural tours",
      cards: [
        { name: "Bhutan Cultural Tour", meta: "10 days · West & central", href: "/journeys/trip/bhutan-cultural-tour", image: "/best-of-bhutan/bhutan-cultural.jpg" },
        { name: "Bhutan Vistas Tour", meta: "5 days · Paro & Thimphu", href: "/journeys/trip/bhutan-vistas-tour", image: "/best-of-bhutan/bhutan-cultural.jpg" },
      ],
    },
    {
      key: "festival",
      title: "Festival Tours",
      lead: "Time your visit to a Tshechu — days of sacred masked dance in a dzong courtyard.",
      href: "/journeys/trip/paro-tshechu-festival",
      ctaLabel: "See festival tours",
      cards: [
        { name: "Paro Tshechu Festival", meta: "8 days · Spring", href: "/journeys/trip/paro-tshechu-festival", image: "/best-of-bhutan/paro-tshechu.jpg" },
      ],
    },
    {
      key: "trekking",
      title: "Trekking in Bhutan",
      lead: "High ridges, alpine lakes and remote highland villages — Bhutan on foot.",
      href: "/journeys/trip/druk-path-trek",
      ctaLabel: "See Bhutan treks",
      cards: [
        { name: "Druk Path Trek", meta: "8 days · Paro → Thimphu", href: "/journeys/trip/druk-path-trek", image: "/best-of-bhutan/druk-path.jpg" },
        { name: "Hidden Valley Trek", meta: "11 days · Laya", href: "/journeys/trip/hidden-valley-trek", image: "/best-of-bhutan/druk-path.jpg" },
        { name: "Bhutan Multi Sports Tour", meta: "11 days · Bike · raft · hike", href: "/journeys/trip/bhutan-multi-sports-tour", image: "/best-of-bhutan/bhutan-multi-sports.jpg" },
      ],
    },
  ],
};

/* ----------------------------------------------------------------- */
/*  TIBET                                                             */
/* ----------------------------------------------------------------- */
const tibet: Country = {
  slug: "tibet",
  name: "Tibet",
  kicker: "The roof of the world",
  hero: "/best-of-tibet/kailash-mansarovar.webp",
  lead: "The Potala, the plateau and Everest's north face — a high, sacred land unlike anywhere on earth.",
  intro: [
    "Tibet sits higher than almost anywhere people live — a vast plateau of turquoise lakes, prayer-flag passes and monasteries that have shaped a faith. From the palaces of Lhasa to the sheer north face of Everest at Rongbuk, it is the most otherworldly of Himalayan journeys.",
    "We run Tibet as comfortable overland tours and the great Kailash pilgrimage, with every permit, flight and plateau logistic arranged and careful acclimatisation built into each route.",
  ],
  facts: [
    { label: "Avg. altitude", value: "3,600 m+" },
    { label: "Icon", value: "Potala · Kailash" },
    { label: "Best seasons", value: "Apr–Oct" },
    { label: "Gateway", value: "Lhasa · Kathmandu" },
  ],
  highlights: [
    { icon: "potala", title: "Lhasa & the Potala", text: "The palaces, the Jokhang and the pilgrim Barkhor." },
    { icon: "peak", title: "Everest north face", text: "Drive to Rongbuk, the world's highest monastery." },
    { icon: "compass", title: "Sacred Kailash", text: "The great kora around the holiest mountain of four faiths." },
    { icon: "gem", title: "All permits handled", text: "Overland logistics and acclimatisation, sorted for you." },
  ],
  categories: [
    {
      key: "cultural",
      title: "Cultural Tours & Overland",
      lead: "Lhasa, the plateau and the Friendship Highway — comfortable, permit-handled journeys.",
      href: "/journeys/trip/lhasa-tour",
      ctaLabel: "Explore Tibet tours",
      cards: [
        { name: "Lhasa Tour from Kathmandu", meta: "10 days · Fly in", href: "/journeys/trip/lhasa-tour", image: "/best-of-tibet/lhasa-overland.jpg" },
        { name: "Kathmandu → Lhasa Overland with EBC", meta: "15 days · Everest north", href: "/journeys/trip/kathmandu-lhasa-overland-ebc", image: "/best-of-tibet/lhasa-withebc.jpg" },
        { name: "Lhasa Overland Tour", meta: "13 days · Yamdrok & Gyantse", href: "/journeys/trip/lhasa-overland-tour", image: "/best-of-tibet/lhasa-overland.jpg" },
      ],
    },
    {
      key: "everest",
      title: "Everest & High Plateau",
      lead: "Stand beneath Everest's dramatic north face — no trekking required to reach the viewpoint.",
      href: "/journeys/trip/tibet-everest-base-camp",
      ctaLabel: "See Everest tours",
      cards: [
        { name: "Tibet Everest Base Camp Tour", meta: "14 days · Rongbuk", href: "/journeys/trip/tibet-everest-base-camp", image: "/best-of-tibet/tibet-everest-base-camp.webp" },
      ],
    },
    {
      key: "pilgrimage",
      title: "Sacred Pilgrimage",
      lead: "The great kora around Mount Kailash and the shores of Lake Mansarovar.",
      href: "/journeys/trip/kailash-mansarovar-yatra",
      ctaLabel: "See the Kailash yatra",
      cards: [
        { name: "Kailash Mansarovar Yatra", meta: "16 days · Ngari", href: "/journeys/trip/kailash-mansarovar-yatra", image: "/best-of-tibet/kailash-mansarovar.webp" },
      ],
    },
  ],
};

export const countries: Country[] = [nepal, bhutan, tibet];

export const getCountry = (slug: string) => countries.find((c) => c.slug === slug);
