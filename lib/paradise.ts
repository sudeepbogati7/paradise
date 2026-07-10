/**
 * PARADISE ADVENTURE — brand content & configuration.
 *
 * Everything the redesigned chrome (top strip, navbar, footer) and the
 * home/static pages need. Trek/peak/blog/gear content is shared and still
 * lives in lib/data.ts.
 */
import { photos } from "./data";

/* ----------------------------------------------------------------- */
/*  Identity                                                          */
/* ----------------------------------------------------------------- */
export const paradise = {
  name: "Paradise Adventure",
  legalName: "Paradise Adventure Pvt. Ltd.",
  tagline: "Luxury treks & journeys across the Himalaya",
  vatPan: "609738337",
  address: "Tokha-2, Kathmandu, Nepal",
  phone: "+977 9851159303",
  phoneHref: "tel:+9779851159303",
  email: "info@paradiseadventurenepal.com",
  whatsapp: "9779851159303", // digits only, international format
  mapsUrl: "https://maps.google.com/?q=Tokha-2,+Kathmandu,+Nepal",
  mapsEmbed:
    "https://www.google.com/maps?q=Tokha-2,+Kathmandu,+Nepal&output=embed",
  social: {
    facebook: "https://facebook.com",
    instagram: "https://instagram.com",
    youtube: "https://youtube.com",
    tripadvisor: "https://tripadvisor.com",
  },
};

/* ----------------------------------------------------------------- */
/*  Navigation                                                        */
/* ----------------------------------------------------------------- */
export type PNavChild = { label: string; href: string; note?: string };
export type PNavItem = { label: string; href: string; children?: PNavChild[] };

export const paradiseNav: PNavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Nepal Treks",
    href: "/treks",
    children: [
      { label: "Kanchenjunga Base Camp", href: "/treks/kanchenjunga", note: "24 days · 5,143 m" },
      { label: "Upper Dolpo Traverse", href: "/treks/dolpo", note: "21 days · 5,360 m" },
      { label: "Upper Mustang — Forbidden Kingdom", href: "/treks/upper-mustang", note: "16 days · 3,840 m" },
      { label: "Manaslu & Tsum Valley", href: "/treks/manaslu-tsum", note: "18 days · 5,106 m" },
      { label: "Nar & Phu Hidden Valleys", href: "/treks/nar-phu", note: "14 days · 5,320 m" },
      { label: "Pikey Peak in Comfort", href: "/treks/pikey-peak", note: "7 days · 4,065 m" },
      { label: "All Nepal treks", href: "/treks", note: "Browse the full collection" },
    ],
  },
  {
    label: "Tours",
    href: "/tours",
    children: [
      { label: "Luxury Travel", href: "/tours/luxury-travel", note: "Private, five-star journeys" },
      { label: "Cultural Tours", href: "/tours/cultural-tours", note: "Kathmandu valley & beyond" },
      { label: "Tibet Tours", href: "/tours/tibet-tours", note: "Lhasa & the high plateau" },
      { label: "Bhutan Tours", href: "/tours/bhutan-tours", note: "The last Himalayan kingdom" },
      { label: "Helicopter Tours", href: "/tours/helicopter-tours", note: "Everest by private heli" },
      { label: "Wildlife Safari", href: "/tours/wildlife-safari", note: "Chitwan & Bardia" },
      { label: "All tours", href: "/tours", note: "The full collection" },
    ],
  },
  { label: "About", href: "/about" },
  { label: "Journal", href: "/blog" },
  { label: "Contact", href: "/#contact" },
];

/* ----------------------------------------------------------------- */
/*  Hero slider (5–6 photos, Ken Burns crossfade)                     */
/* ----------------------------------------------------------------- */
export type HeroSlide = {
  src: string;
  alt: string;
  kicker: string;
  title: [string, string]; // [plain part, italic accent part]
};

export const heroSlides: HeroSlide[] = [
  {
    src: photos.himalayas,
    alt: "The Himalaya stretching to the horizon at dawn",
    kicker: "Luxury Himalayan Trekking",
    title: ["Walk the Himalaya,", "beautifully."],
  },
  {
    src: photos.nightSky,
    alt: "Night sky over the Khumbu",
    kicker: "Nights Worth Staying Awake For",
    title: ["Sleep beneath", "ten thousand stars."],
  },
  {
    src: photos.baseCamp,
    alt: "Expedition base camp beneath the peaks",
    kicker: "Five-Star Care, Base Camp Address",
    title: ["Comfort at", "every altitude."],
  },
  {
    src: photos.khumbu,
    alt: "The Khumbu valley in afternoon light",
    kicker: "Private & Tailor-Made",
    title: ["Your Himalaya,", "your pace."],
  },
  {
    src: photos.walking,
    alt: "Trekkers walking out through the Khumbu",
    kicker: "Expert Local Guides",
    title: ["Guided by those", "born here."],
  },
  {
    src: photos.demali,
    alt: "A summit ridge above the clouds",
    kicker: "Journeys, Elevated",
    title: ["Stand somewhere", "extraordinary."],
  },
];

/* ----------------------------------------------------------------- */
/*  Hero search                                                       */
/* ----------------------------------------------------------------- */
export type SearchTab = { key: string; label: string; href: string };

export const searchTabs: SearchTab[] = [
  { key: "luxury", label: "Luxury", href: "/treks" },
  { key: "nepal-treks", label: "Nepal Treks", href: "/treks" },
  { key: "tours", label: "Tours", href: "/tours" },
  { key: "cultural", label: "Cultural", href: "/tours/cultural-tours" },
  { key: "tibet", label: "Tibet", href: "/tours/tibet-tours" },
  { key: "bhutan", label: "Bhutan", href: "/tours/bhutan-tours" },
];

export const searchDestinations = [
  "Everest Region",
  "Annapurna Region",
  "Kanchenjunga",
  "Dolpo",
  "Mustang",
  "Manaslu & Tsum",
  "Makalu Barun",
  "Solu · Pikey Peak",
];

export const searchDurations = ["Up to 7 days", "8–14 days", "15–21 days", "22+ days"];

export const searchDifficulties = ["Easy", "Moderate", "Strenuous", "Alpine"];

/* ----------------------------------------------------------------- */
/*  Hero trust strip — four assurances beneath the search card        */
/*  (icon keys resolved to lucide icons in the component)             */
/* ----------------------------------------------------------------- */
export type HeroFeature = { icon: string; title: string; note: string };

/** `icon` is a path to an SVG in /public/stats (recoloured in the component). */
export const heroFeatures: HeroFeature[] = [
  { icon: "/stats/YOexperience.svg", title: "19 Years+", note: "Experience" },
  { icon: "/stats/reviews.svg", title: "3400+", note: "TripAdvisor Reviews" },
  { icon: "/stats/price.svg", title: "Best Price", note: "Guaranteed" },
  { icon: "/stats/sustainability.svg", title: "Committed To", note: "Sustainability" },
];

/* ----------------------------------------------------------------- */
/*  Best sellers — tabbed collections (reference "Best Sellers" row).  */
/*  Each tab selects treks by a predicate over the live DB records so  */
/*  it stays populated as the catalogue changes.                      */
/* ----------------------------------------------------------------- */
export type BestSellerTab = {
  key: string;
  label: string;
  /** either a lucide icon key OR a path to an image in /public (starts with "/") */
  icon: string;
  /** used by the section to pick which treks land under this tab */
  match: "featured" | "luxury" | "short" | "cultural" | "bhutan" | "tibet";
};

export const bestSellerTabs: BestSellerTab[] = [
  { key: "best", label: "Best Sellers for 2026", icon: "flame", match: "featured" },
  { key: "luxury", label: "Luxury & VIP Adventures", icon: "/diamond-icon.svg", match: "luxury" },
  { key: "peak", label: "Peak Climbing", icon: "/peak-climbing.png", match: "cultural" },
  { key: "short", label: "Short Treks", icon: "/short-treks.svg", match: "short" },
  { key: "bhutan", label: "Bhutan Tours", icon: "landmark", match: "bhutan" },
  { key: "tibet", label: "Tibet Tours", icon: "mountain-snow", match: "tibet" },
];

/* ----------------------------------------------------------------- */
/*  "Recently on the Trail" — real guest photos from recent trips.     */
/*  `photo` is a moment from that trek (opens in a lightbox); the       */
/*  client's own guest photos can be swapped in over these later.       */
/* ----------------------------------------------------------------- */
export type Traveller = {
  name: string;
  trek: string;
  initials: string;
  photo: string;
  /** short line shown under the photo in the lightbox */
  caption: string;
};

export const travellers: Traveller[] = [
  { name: "Anjali & Arun", trek: "Everest Base Camp Trek", initials: "AA", photo: photos.baseCamp, caption: "At Everest Base Camp, 5,364 m" },
  { name: "Rajesh & Filippa", trek: "Everest Base Camp Trek", initials: "RF", photo: photos.walking, caption: "Walking out through the Khumbu" },
  { name: "Marie Martin", trek: "Annapurna Circuit Trek", initials: "MM", photo: photos.himalayas, caption: "Dawn over the Annapurnas" },
  { name: "Nozokishima & Hisham", trek: "Everest Base Camp Trek", initials: "NH", photo: photos.khumbu, caption: "The Khumbu in afternoon light" },
  { name: "The Whitfield Family", trek: "Luxury Everest Panorama", initials: "WF", photo: photos.accommodation, caption: "Our hand-picked lodge on the trail" },
  { name: "Sofia & Lukas", trek: "Manaslu in Style", initials: "SL", photo: photos.demali, caption: "On the summit ridge above the clouds" },
  { name: "Daniel R.", trek: "Island Peak Expedition", initials: "DR", photo: photos.nightSky, caption: "Ten thousand stars over camp" },
  { name: "Margaux D.", trek: "Tailor-Made Annapurna", initials: "MD", photo: photos.nepal, caption: "A village morning in the middle hills" },
];

/* ----------------------------------------------------------------- */
/*  Review platforms — header strip above the testimonials.           */
/* ----------------------------------------------------------------- */
export type ReviewPlatform = {
  key: string;
  label: string;
  rating: string;
  count: string;
};

export const reviewPlatforms: ReviewPlatform[] = [
  { key: "tripadvisor", label: "Tripadvisor", rating: "5.0", count: "3,443 reviews in TripAdvisor" },
  { key: "google", label: "Google Reviews", rating: "5.0", count: "687 reviews" },
];

/* ----------------------------------------------------------------- */
/*  Platform reviews — curated TripAdvisor / Google reviews shown on    */
/*  the home page and the full /reviews page. Editable content (these   */
/*  mirror external platforms and aren't the internal booking reviews). */
/* ----------------------------------------------------------------- */
export type ReviewSource = "tripadvisor" | "google";

export type PlatformReview = {
  source: ReviewSource;
  author: string;
  /** avatar image path, else initials are shown on a coloured chip */
  avatar?: string;
  initials: string;
  rating: number; // 1..5
  title?: string;
  body: string;
  trek?: string;
};

export const platformReviews: PlatformReview[] = [
  // ---- Tripadvisor ----
  {
    source: "tripadvisor",
    author: "Stuart C",
    initials: "SC",
    rating: 5,
    title: "Amazing trip to EBC with Paradise",
    body: "Paradise Adventure was an awesome company to go with and deal with. Their attention to detail was exceptional. Quick to answer questions prior to the trip and nothing was ever too much trouble on the trail.",
    trek: "Everest Base Camp Trek",
  },
  {
    source: "tripadvisor",
    author: "Holly M",
    initials: "HM",
    rating: 5,
    title: "Amazing!! Highly recommend!",
    body: "Amazing experience!! Our guide Raj was fantastic, alongside his assistant guide and a fabulous team of porters. They made sure we were kept safe and well looked after the whole way.",
    trek: "Annapurna Circuit Trek",
  },
  {
    source: "tripadvisor",
    author: "Faith Rose X",
    initials: "FR",
    rating: 5,
    title: "Highest Hiking",
    body: "My first of many experiences in Nepal. I truly enjoyed the challenge and Paradise Adventure was well organized and made it easy for a first-timer like me to focus on the mountains.",
    trek: "Everest Base Camp Trek",
  },
  {
    source: "tripadvisor",
    author: "Eleanor W.",
    initials: "EW",
    rating: 5,
    title: "Five-star care at 4,900 metres",
    body: "Hot towels at dawn, a chef who remembered my allergies, and guides who felt like old friends by day three. In a league of its own for comfort in the mountains.",
    trek: "Everest Panorama in Comfort",
  },
  {
    source: "tripadvisor",
    author: "James & Priya K.",
    initials: "JK",
    rating: 5,
    title: "Flawless private journey",
    body: "They promised luxury at every step and delivered at every single one. When weather closed the pass our guide re-choreographed the entire itinerary overnight — seamlessly.",
    trek: "Private Mustang Journey",
  },
  {
    source: "tripadvisor",
    author: "Margaux D.",
    initials: "MD",
    rating: 5,
    title: "Comfort without a crowd",
    body: "As a solo traveller I wanted comfort without a crowd. My private departure came with a guide, a porter team and a level of care I didn't know existed in trekking.",
    trek: "Tailor-Made Annapurna",
  },
  // ---- Google ----
  {
    source: "google",
    author: "Holly Margetts",
    initials: "HM",
    rating: 5,
    body: "Amazing experience! Our guide Raj was amazing, alongside his assistant guide and amazing team of porters. They made the experience highly memorable and couldn't recommend enough!",
    trek: "Everest Base Camp Trek",
  },
  {
    source: "google",
    author: "Yi Pei Tan",
    initials: "YT",
    rating: 5,
    body: "Completed the EBC + Gokyo trek with Paradise and it was a mindblowing experience. The immense patience, constant encouragement, and support showed by the crews throughout the trip are the reasons we would return.",
    trek: "EBC + Gokyo Lakes",
  },
  {
    source: "google",
    author: "Flo Nusselder",
    initials: "FN",
    rating: 5,
    body: "I did the 14-day EBC trek and my experience was nothing short of incredible. This was my first high altitude trek and as a female solo traveller completing this trek in the shoulder season felt completely safe.",
    trek: "Everest Base Camp Trek",
  },
  {
    source: "google",
    author: "Daniel R.",
    initials: "DR",
    rating: 5,
    body: "The safety culture is what sold me — satellite comms, daily oximeter checks, a real evacuation plan. The luxury is what brought me back. Summiting Island Peak and returning to fresh espresso is unforgettable.",
    trek: "Island Peak Expedition",
  },
  {
    source: "google",
    author: "Sofia L.",
    initials: "SL",
    rating: 5,
    body: "Every quote was transparent to the rupee, every lodge hand-picked, every sunrise perfectly timed. This is the only way I will see the Himalaya from now on.",
    trek: "Manaslu in Style",
  },
  {
    source: "google",
    author: "The Whitfield Family",
    initials: "WF",
    rating: 5,
    body: "We travelled as a family of five and every age was looked after — gentle pacing for the kids, real challenge for the adults, and a team that felt like part of the family by the end.",
    trek: "Luxury Everest Panorama",
  },
];

/* ----------------------------------------------------------------- */
/*  Journey to the Himalayan Lands — Nepal / Bhutan / Tibet cards.     */
/* ----------------------------------------------------------------- */
export type RegionCard = {
  key: string;
  name: string;
  blurb: string;
  href: string;
  image: string;
  /** big or small tile in the mosaic */
  span: "wide" | "tall" | "std";
};

export const regionCards: RegionCard[] = [
  {
    key: "nepal",
    name: "Nepal",
    blurb: "Everest, Annapurna and the great trails — home of our finest treks.",
    href: "/treks",
    image: photos.himalayas,
    span: "wide",
  },
  {
    key: "bhutan",
    name: "Bhutan",
    blurb: "The last Himalayan kingdom — dzongs, festivals and the Tiger's Nest.",
    href: "/tours/bhutan-tours",
    image: photos.khumbu,
    span: "std",
  },
  {
    key: "tibet",
    name: "Tibet",
    blurb: "Lhasa, the Potala and the high plateau to Everest's north face.",
    href: "/tours/tibet-tours",
    image: photos.demali,
    span: "std",
  },
];

/* ----------------------------------------------------------------- */
/*  Activities we offer — five signature ways to travel.              */
/* ----------------------------------------------------------------- */
export type Activity = {
  name: string;
  note: string;
  href: string;
  image: string;
  badge?: string;
};

export const activities: Activity[] = [
  { name: "Trekking in Nepal", note: "Legendary trails, luxury lodges", href: "/treks", image: photos.walking, badge: "Popular" },
  { name: "Climbing & Expedition", note: "6,000–8,000 m peaks", href: "/treks", image: photos.demali, badge: "Epic" },
  { name: "Cultural & Sightseeing", note: "UNESCO heritage tours", href: "/tours/cultural-tours", image: photos.nepal },
  { name: "Mountain Biking", note: "Off-road Himalayan rides", href: "/tours", image: photos.khumbu },
  { name: "Luxury Travel", note: "Private, five-star journeys", href: "/tours/luxury-travel", image: photos.accommodation, badge: "VIP" },
];

/* ----------------------------------------------------------------- */
/*  Popular Everest Base Camp options — 3-way comparison cards.        */
/* ----------------------------------------------------------------- */
export type EbcOption = {
  key: string;
  name: string;
  href: string;
  duration: string;
  priceFrom: string;
  badge: string;
  best?: boolean;
  points: string[];
};

export const ebcOptions: EbcOption[] = [
  {
    key: "classic",
    name: "Everest Base Camp Trek",
    href: "/treks",
    duration: "14 Days",
    priceFrom: "from $1,890",
    badge: "Best of the Best",
    best: true,
    points: [
      "Scenic flight to Lukla",
      "Hand-picked luxury lodges",
      "5-star acclimatisation pacing",
      "Kala Patthar sunrise on Everest",
      "Private guide & porter team",
      "Full rescue insurance & O₂ checks",
    ],
  },
  {
    key: "heli-return",
    name: "EBC Trek with Helicopter Return",
    href: "/tours/helicopter-tours",
    duration: "12 Days",
    priceFrom: "from $2,690",
    badge: "Comfort",
    points: [
      "Trek up, fly out by private heli",
      "Skip the long descent days",
      "Everest breakfast fly-past",
      "Premium lodges throughout",
      "Ideal for limited holidays",
      "All permits & flights included",
    ],
  },
  {
    key: "luxury",
    name: "Everest Base Camp Luxury Trek",
    href: "/tours/luxury-travel",
    duration: "15 Days",
    priceFrom: "from $4,200",
    badge: "Signature",
    points: [
      "Finest lodges on the trail",
      "Helicopter connections on demand",
      "Dedicated travel designer",
      "Curated dining at altitude",
      "Daily health & O₂ monitoring",
      "Completely private departure",
    ],
  },
];

/* ----------------------------------------------------------------- */
/*  Associated-with partner logos (placeholder slots — real partner    */
/*  logos supplied by the client). Reuses the certification marks.     */
/* ----------------------------------------------------------------- */
export const partnerNote =
  "Proud members & partners of Nepal's leading tourism and mountaineering bodies.";

/* ----------------------------------------------------------------- */
/*  About (text-only home section)                                    */
/* ----------------------------------------------------------------- */
export const aboutParadise = {
  eyebrow: "About Paradise Adventure",
  /** Sentence fragments; the italic accents render in serif italic orange. */
  title: [
    { text: "The Himalaya, " },
    { text: "without compromise.", accent: true },
  ],
  body: [
    "For most of trekking history you had to choose: see the greatest mountains on earth, or be comfortable. Paradise Adventure exists to end that choice. We craft luxury treks, cultural tours and private journeys across Nepal, Tibet and Bhutan — the same legendary trails, walked with hand-selected lodges, curated dining and a team that sweats every detail so you never have to.",
    "We are a fully licensed, Kathmandu-based company built by guides who grew up beneath these peaks. Every itinerary is designed in-house, every guide is certified and salaried fairly, and every departure is backed by rescue insurance, satellite communication and daily health checks. From your first airport pickup to your last farewell dinner, you are attended to with the care of a five-star hotel — at five thousand metres.",
    "Small groups. Private departures. Seasoned Sherpa crews. This is the Himalaya as it should be experienced — fully, safely and beautifully.",
  ],
  stats: [
    { value: 15, suffix: "+", label: "Years crafting journeys" },
    { value: 4800, suffix: "+", label: "Guests hosted" },
    { value: 98, suffix: "%", label: "Would travel again" },
    { value: 24, suffix: "/7", label: "Concierge support" },
  ],
};

/* ----------------------------------------------------------------- */
/*  Why choose us — 6 numbered glow cards (per brand reference)       */
/* ----------------------------------------------------------------- */
export type WhyCard = {
  num: string;
  icon: string; // lucide icon key resolved in the component
  glow: string; // rgb triplet for the card's neon edge
  title: string;
  lead: string;
  body: string;
};

export const whyParadise: WhyCard[] = [
  {
    num: "01",
    icon: "users",
    glow: "240 123 29", // orange
    title: "Expert Local Guides",
    lead: "Born and raised in the Himalayas with 15+ years of experience.",
    body: "Our guides are not just professionals — they are storytellers, mountain experts and trusted companions. Born and raised in the very mountains they guide through, every trail, every village and every hidden viewpoint is personal to them. With 15+ years of guiding experience and certifications from Nepal's top mountaineering institutes, your safety and experience are in the finest hands.",
  },
  {
    num: "02",
    icon: "shield",
    glow: "52 224 161", // emerald
    title: "Safety First",
    lead: "Full rescue insurance, satellite communication and emergency protocols.",
    body: "Every trek with Paradise Adventure is backed by a comprehensive safety framework. This includes full rescue insurance, satellite phones on all high-altitude routes, first aid certified guides on every trip and detailed emergency evacuation protocols. We conduct daily health monitoring and acclimatization checks so you can push boundaries knowing you are always protected.",
  },
  {
    num: "03",
    icon: "tag",
    glow: "212 162 78", // gold
    title: "Best Price Guarantee",
    lead: "Complete transparency — no hidden costs, no surprise fees, ever.",
    body: "We believe in radical transparency. Every quote you receive from Paradise Adventure is complete — accommodation, meals, permits, transport and guide fees are all included. No surprise charges at the end, no hidden fees buried in fine print. If you find a better price for the same quality experience anywhere else, we will match it without question.",
  },
  {
    num: "04",
    icon: "map",
    glow: "139 108 255", // violet
    title: "Tailor-Made Itineraries",
    lead: "Every journey custom built around you — your pace, your passion.",
    body: "We do not believe in one-size-fits-all adventures. Whether you have 7 days or 30, whether you seek a gentle cultural walk or a summit attempt, our team designs your itinerary from scratch around your exact requirements. Your fitness level, dietary needs, accommodation preferences and personal interests are all woven into a journey that is uniquely and completely yours.",
  },
  {
    num: "05",
    icon: "award",
    glow: "86 156 255", // blue
    title: "Government Licensed",
    lead: "Officially certified by the Nepal Tourism Board — your assurance of trust.",
    body: "Paradise Adventure is fully registered and officially certified by the Nepal Tourism Board and the Trekking Agencies' Association of Nepal (TAAN). Our company meets all regulatory standards set by the Government of Nepal. When you book with us, you are booking with a legitimate, accountable and fully insured agency that stands behind every promise it makes.",
  },
  {
    num: "06",
    icon: "gem",
    glow: "255 74 158", // pink
    title: "Luxury At Every Step",
    lead: "Hand-selected lodges, fine dining and premium comfort throughout.",
    body: "The mountains do not have to mean roughing it. Paradise Adventure redefines what luxury means in the Himalayas — hand-selected teahouses and lodges with the finest views, curated menus featuring local and international cuisine, premium sleeping equipment and exclusive experiences that most trekkers never access. From your first night to your last, every moment is attended to with the care of a five-star hotel.",
  },
];

/* ----------------------------------------------------------------- */
/*  Why Paradise — six reasons (home grid + /why-paradise detail).      */
/*  `illo` is a key resolved to a hand-drawn SVG in whyIllustrations.   */
/* ----------------------------------------------------------------- */
export type WhyReason = {
  key: string;
  illo: "experts" | "safety" | "value" | "service" | "responsible" | "guaranteed";
  title: string;
  /** short line for the home grid */
  lead: string;
  /** long-form paragraphs for the detail page */
  detail: string[];
  /** supporting bullet points on the detail page */
  points: string[];
  /** photo shown beside the detail section */
  image: string;
};

export const whyReasons: WhyReason[] = [
  {
    key: "experts",
    illo: "experts",
    title: "Local Himalayan Experts",
    lead: "Dedicated local professionals who work exclusively for Paradise Adventure.",
    detail: [
      "Our guides are not hired for a single season — they are salaried, full-time professionals born and raised in the very mountains they guide through. Every trail, every village and every hidden viewpoint is personal to them.",
      "With 15+ years of guiding experience and certifications from Nepal's top mountaineering institutes, they are storytellers, mountain experts and trusted companions. Booking with us means an authentic Himalayan experience led by the people who call it home.",
    ],
    points: [
      "Born-and-raised local guides & Sherpa crews",
      "Certified by Nepal's leading mountaineering institutes",
      "Fairly salaried, full-time — not seasonal hires",
      "Deep local knowledge of trails, weather and culture",
    ],
    image: photos.walking,
  },
  {
    key: "safety",
    illo: "safety",
    title: "High Standard of Safety",
    lead: "Your safe and secure trip is our top priority, on every route.",
    detail: [
      "Every trek with Paradise Adventure is backed by a comprehensive safety framework: full rescue insurance, satellite phones on all high-altitude routes, first-aid certified guides on every trip and detailed emergency evacuation protocols.",
      "We conduct daily health monitoring and acclimatisation checks with pulse oximetry, and build generous acclimatisation into every itinerary — so you can push boundaries knowing you are always protected.",
    ],
    points: [
      "Full rescue insurance on every departure",
      "Satellite communication on high routes",
      "First-aid certified guides & daily O₂ checks",
      "Helicopter evacuation protocols in place",
    ],
    image: photos.prepping,
  },
  {
    key: "value",
    illo: "value",
    title: "Unbeatable Value",
    lead: "Carefully curated itineraries with the best possible services for the price.",
    detail: [
      "We believe in radical transparency. Every quote you receive is complete — accommodation, meals, permits, transport and guide fees are all included. No surprise charges at the end, no hidden fees buried in fine print.",
      "We carefully curate each itinerary with the best possible services to guarantee value for money. If you find a better price for the same quality experience anywhere else, we will match it without question.",
    ],
    points: [
      "All-inclusive, fully transparent pricing",
      "No hidden costs or surprise fees, ever",
      "Best-price guarantee on comparable trips",
      "Hand-picked lodges and services throughout",
    ],
    image: photos.accommodation,
  },
  {
    key: "service",
    illo: "service",
    title: "Top-Notch Service",
    lead: "Well-experienced professional guides and staff at your service throughout.",
    detail: [
      "From your first airport pickup to your last farewell dinner, you are attended to with the care of a five-star hotel — at five thousand metres. Well-experienced professional guides and staff are at your service to provide the best quality trip experience.",
      "Small groups, private departures and seasoned crews mean the attention never wavers. Every detail is anticipated so you can simply be present in the mountains.",
    ],
    points: [
      "Attentive, five-star hospitality at altitude",
      "Small groups & private departures",
      "Experienced, dedicated support crews",
      "Every logistic handled end to end",
    ],
    image: photos.baseCamp,
  },
  {
    key: "responsible",
    illo: "responsible",
    title: "Socially Responsible",
    lead: "Giving back to society through charity work and local participation.",
    detail: [
      "Paradise Adventure believes in giving back to the communities that make our journeys possible. We support various charity works and actively encourage local participation in social causes across the regions we travel.",
      "From fair porter wages and load limits to community and school support in the villages along our trails, responsible travel is built into how we operate — not an afterthought.",
    ],
    points: [
      "Fair porter wages and enforced load limits",
      "Community & school support along our trails",
      "Charity partnerships in the regions we travel",
      "Leave-no-trace, eco-friendly practices",
    ],
    image: photos.nepal,
  },
  {
    key: "guaranteed",
    illo: "guaranteed",
    title: "Guaranteed Departures",
    lead: "Once your booking is confirmed, your trip is guaranteed to run.",
    detail: [
      "Our trips have guaranteed departure dates. Once your booking is confirmed, your trip is guaranteed to run irrespective of the number of participants — so you can book flights and time off with total confidence.",
      "No last-minute cancellations for low numbers, no scrambling to rebook. When we confirm a date, we honour it.",
    ],
    points: [
      "Confirmed dates run regardless of group size",
      "Book flights & leave with confidence",
      "No cancellations for low numbers",
      "Flexible private departures on request",
    ],
    image: photos.himalayas,
  },
];

export const whyParadiseIntro =
  "We have been helping you explore the Himalayas since 2011. With local experts in Nepal, Bhutan & Tibet, we are dedicated to promoting eco-friendly and responsible tourism for your unforgettable Himalayan adventure.";

/* ----------------------------------------------------------------- */
/*  Testimonials — luxury tone                                        */
/* ----------------------------------------------------------------- */
export type PTestimonial = {
  quote: string;
  name: string;
  meta: string;
  initials: string;
};

export const paradiseTestimonials: PTestimonial[] = [
  {
    quote:
      "I have stayed in five-star hotels with less attentive service than our camp at 4,900 metres. Hot towels at dawn, a chef who remembered my allergies, and guides who felt like old friends by day three. Paradise Adventure is in a league of its own.",
    name: "Eleanor W.",
    meta: "London, UK · Everest panorama in comfort",
    initials: "EW",
  },
  {
    quote:
      "They promised luxury at every step and delivered at every single one. The lodges were the finest on the trail, the pacing was flawless, and when weather closed the pass our guide re-choreographed the entire itinerary overnight — seamlessly.",
    name: "James & Priya K.",
    meta: "Singapore · Private Mustang journey",
    initials: "JK",
  },
  {
    quote:
      "As a solo traveller I wanted comfort without a crowd. My private departure came with a guide, a porter team and a level of care I didn't know existed in trekking. I've already booked Bhutan with them for next spring.",
    name: "Margaux D.",
    meta: "Paris, FR · Tailor-made Annapurna",
    initials: "MD",
  },
  {
    quote:
      "The safety culture is what sold me — satellite comms, daily oximeter checks, a real evacuation plan. The luxury is what brought me back. Summiting Island Peak and returning to fresh espresso is an experience I will never forget.",
    name: "Daniel R.",
    meta: "Toronto, CA · Island Peak expedition",
    initials: "DR",
  },
  {
    quote:
      "Every quote was transparent to the rupee, every lodge hand-picked, every sunrise perfectly timed. This is the only way I will see the Himalaya from now on.",
    name: "Sofia L.",
    meta: "Melbourne, AU · Manaslu in style",
    initials: "SL",
  },
];

/* ----------------------------------------------------------------- */
/*  FAQ — luxury trekking                                             */
/* ----------------------------------------------------------------- */
export type PFaq = { q: string; a: string };

export const paradiseFaqs: PFaq[] = [
  {
    q: "What makes a Paradise Adventure trek 'luxury'?",
    a: "Hand-selected lodges and teahouses with the best views and private rooms wherever they exist, curated menus, premium sleeping equipment, smaller groups, en-route surprises and a dedicated team whose only job is your comfort. Same legendary trails — a completely different way to walk them.",
  },
  {
    q: "Do I need previous trekking experience?",
    a: "No. Many of our guests are first-time trekkers. Every journey is graded honestly and custom-paced, and our tailor-made itineraries let us match the route to your fitness — from gentle cultural walks to high passes and summits.",
  },
  {
    q: "Can everything be arranged privately, just for us?",
    a: "Yes — private departures are our speciality. Couples, families and small groups of friends can have any itinerary run exclusively for them, with a private guide, porter team and vehicle, on the dates that suit you.",
  },
  {
    q: "How do you manage safety and altitude?",
    a: "Every departure carries full rescue insurance, satellite communication and first-aid certified guides. We build generous acclimatisation into every itinerary, monitor your health daily with pulse oximetry, and maintain detailed helicopter evacuation protocols on all high routes.",
  },
  {
    q: "When is the best time to trek in Nepal?",
    a: "Spring (March–May) and autumn (September–November) offer the most reliable skies. The rain-shadow kingdoms of Mustang and Dolpo are at their finest in summer, and lower luxury lodge circuits are wonderful in winter. Tell us your dates — we will design around them.",
  },
  {
    q: "What is included in the price?",
    a: "Everything stated, nothing hidden: accommodation, meals, permits, domestic flights, ground transport, guides and porters. Our Best Price Guarantee means the quote you receive is complete — and if you find a better price for the same quality, we match it.",
  },
  {
    q: "How do payments and deposits work?",
    a: "A 20% deposit confirms your journey, with the balance due 45 days before departure. Pay securely by card or bank transfer. Full terms live in our Booking & Cancellation Policy.",
  },
  {
    q: "Is travel insurance required?",
    a: "Yes — comprehensive insurance covering trekking to your itinerary's maximum altitude and helicopter evacuation is required on every journey. We are happy to recommend specialist providers our guests trust.",
  },
];

/* ----------------------------------------------------------------- */
/*  Newsletter + footer                                               */
/* ----------------------------------------------------------------- */
export const newsletter = {
  titlePlain: "Subscribe & Get ",
  titleAccent: "10% Off",
  blurb:
    "Join 2,000+ travellers. Get exclusive deals, trek guides and Nepal travel inspiration.",
};

export const footerQuickLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Our Team", href: "/about#our-team" },
  { label: "Gallery", href: "/gallery" },
  { label: "Blog", href: "/blog" },
  { label: "Contact Us", href: "/#contact" },
  { label: "Privacy Policy", href: "/legal/privacy" },
  { label: "Terms & Conditions", href: "/legal/terms" },
  { label: "Refund Policy", href: "/legal/refund" },
];

export const footerServices = [
  { label: "Nepal Treks", href: "/treks" },
  { label: "Cultural Tours", href: "/tours/cultural-tours" },
  { label: "Luxury Travel", href: "/tours/luxury-travel" },
  { label: "Tibet Tours", href: "/tours/tibet-tours" },
  { label: "Bhutan Tours", href: "/tours/bhutan-tours" },
  { label: "Helicopter Tours", href: "/tours/helicopter-tours" },
  { label: "Wildlife Safari", href: "/tours/wildlife-safari" },
];

export const footerBlurb =
  "Your trusted gateway to the Himalayas. We craft extraordinary trekking, cultural and luxury travel experiences across Nepal, Tibet and Bhutan — with heart, expertise and an unshakeable commitment to your safety and satisfaction.";
