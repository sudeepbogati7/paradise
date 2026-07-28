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
/*                                                                     */
/*  Top items come in three shapes:                                    */
/*   • { href }                    — a plain link (Contact)            */
/*   • { children }                — a simple dropdown list (Company)  */
/*   • { mega }                    — a two-panel mega-menu: a left      */
/*                                   category rail whose active tab     */
/*                                   swaps the right-side link list.    */
/* ----------------------------------------------------------------- */
export type PNavChild = { label: string; href: string; note?: string };

/** One category in a mega-menu: a rail label + the links it reveals. */
export type PNavCategory = {
  label: string;
  /** the category's own landing page (rail item is clickable too) */
  href: string;
  links: PNavChild[];
};

export type PNavItem = {
  label: string;
  href: string;
  children?: PNavChild[];
  mega?: PNavCategory[];
};

export const paradiseNav: PNavItem[] = [
  {
    label: "Nepal",
    href: "/nepal",
    mega: [
      {
        label: "Trekking in Nepal",
        href: "/treks",
        links: [
          { label: "Everest Base Camp Trek", href: "/treks?q=everest" },
          { label: "Everest Base Camp with Helicopter Return", href: "/treks?q=everest" },
          { label: "Annapurna Base Camp Trek", href: "/treks?q=annapurna" },
          { label: "Annapurna Circuit Trek", href: "/treks?q=annapurna" },
          { label: "Manaslu Circuit Trek", href: "/treks/manaslu-tsum" },
          { label: "Manaslu & Tsum Valley Trek", href: "/treks/manaslu-tsum" },
          { label: "Upper Mustang Trek", href: "/treks/upper-mustang" },
          { label: "Kanchenjunga Base Camp Trek", href: "/treks/kanchenjunga" },
          { label: "Upper Dolpo Trek", href: "/treks/dolpo" },
          { label: "Nar & Phu Valley Trek", href: "/treks/nar-phu" },
          { label: "All Nepal treks", href: "/treks" },
        ],
      },
      {
        label: "Luxury Treks",
        href: "/journeys/luxury-treks",
        links: [
          { label: "Luxury Everest View Heli Trek", href: "/tours/luxury-travel" },
          { label: "Annapurna in Luxury", href: "/tours/luxury-travel" },
          { label: "VIP Everest Base Camp Trek", href: "/tours/luxury-travel" },
          { label: "Everest Base Camp Luxury Trek", href: "/tours/luxury-travel" },
          { label: "Luxury EBC Trek with Helicopter Return", href: "/tours/helicopter-tours" },
          { label: "All luxury treks", href: "/journeys/luxury-treks" },
        ],
      },
      {
        label: "Cultural Tour & Sightseeing",
        href: "/tours/cultural-tours",
        links: [
          { label: "Kathmandu Heritage Tour", href: "/tours/cultural-tours" },
          { label: "Glimpse of Nepal", href: "/tours/cultural-tours" },
          { label: "Kathmandu & Pokhara Unveiled", href: "/tours/cultural-tours" },
          { label: "Nepal Heritage Tour", href: "/tours/cultural-tours" },
          { label: "Upper Mustang Tiji Festival Tour", href: "/tours/cultural-tours" },
          { label: "All cultural tours", href: "/tours/cultural-tours" },
        ],
      },
      {
        label: "Luxury Tours",
        href: "/tours/luxury-travel",
        links: [
          { label: "Kathmandu Luxury Tour", href: "/tours/luxury-travel" },
          { label: "Kathmandu & Pokhara Luxury Tour", href: "/tours/luxury-travel" },
          { label: "Best of Nepal", href: "/tours/luxury-travel" },
          { label: "All luxury tours", href: "/tours/luxury-travel" },
        ],
      },
      {
        label: "Day Trips",
        href: "/journeys/day-trips",
        links: [
          { label: "Everest Base Camp Helicopter Tour", href: "/tours/helicopter-tours" },
          { label: "Scenic Mountain Flight (Everest)", href: "/tours/helicopter-tours" },
          { label: "Day Tour to UNESCO Heritage Sites", href: "/tours/cultural-tours" },
          { label: "Kathmandu Uncovered with Nagarkot", href: "/tours/cultural-tours" },
          { label: "All day trips", href: "/journeys/day-trips" },
        ],
      },
      {
        label: "Multi Country Tours",
        href: "/journeys/multi-country",
        links: [
          { label: "Nepal & Tibet — 15 Days", href: "/journeys/multi-country" },
          { label: "Nepal & Bhutan — 15 Days", href: "/journeys/multi-country" },
          { label: "Nepal, Tibet & Bhutan — 20 Days", href: "/journeys/multi-country" },
        ],
      },
      {
        label: "Extend Your Trip",
        href: "/journeys/extend-your-trip",
        links: [
          { label: "Chitwan Jungle Safari", href: "/tours/wildlife-safari" },
          { label: "Bardia Jungle Safari", href: "/tours/wildlife-safari" },
          { label: "Paragliding in Pokhara", href: "/journeys/extend-your-trip" },
          { label: "Trishuli River Rafting", href: "/journeys/extend-your-trip" },
        ],
      },
    ],
  },
  {
    label: "Bhutan",
    href: "/bhutan",
    mega: [
      {
        label: "Cultural Tour & Sightseeing",
        href: "/bhutan",
        links: [
          { label: "Bhutan Vistas Tour — 5 Days", href: "/journeys/trip/bhutan-vistas-tour" },
          { label: "Bhutan Cultural Tour — 10 Days", href: "/journeys/trip/bhutan-cultural-tour" },
          { label: "Hidden Valley — 11 Days", href: "/journeys/trip/hidden-valley-trek" },
          { label: "Bhutan Multi Sports Tour — 11 Days", href: "/journeys/trip/bhutan-multi-sports-tour" },
        ],
      },
      {
        label: "Trekking in Bhutan",
        href: "/bhutan",
        links: [
          { label: "Druk Path Trek — 8 Days", href: "/journeys/trip/druk-path-trek" },
          { label: "Hidden Valley Trek — 11 Days", href: "/journeys/trip/hidden-valley-trek" },
          { label: "Bhutan Multi Sports Tour — 11 Days", href: "/journeys/trip/bhutan-multi-sports-tour" },
        ],
      },
      {
        label: "Festival Tours",
        href: "/bhutan",
        links: [
          { label: "Paro Tshechu Festival — 8 Days", href: "/journeys/trip/paro-tshechu-festival" },
          { label: "All Bhutan journeys", href: "/bhutan" },
        ],
      },
    ],
  },
  {
    label: "Tibet",
    href: "/tibet",
    mega: [
      {
        label: "Cultural Tour & Sightseeing",
        href: "/tibet",
        links: [
          { label: "Lhasa Tour from Kathmandu — 10 Days", href: "/journeys/trip/lhasa-tour" },
          { label: "Lhasa Overland Tour — 13 Days", href: "/journeys/trip/lhasa-overland-tour" },
          { label: "Kathmandu to Lhasa Overland with EBC — 15 Days", href: "/journeys/trip/kathmandu-lhasa-overland-ebc" },
          { label: "Kailash Mansarovar Yatra — 16 Days", href: "/journeys/trip/kailash-mansarovar-yatra" },
        ],
      },
      {
        label: "Everest & Trekking",
        href: "/tibet",
        links: [
          { label: "Tibet Everest Base Camp Tour — 14 Days", href: "/journeys/trip/tibet-everest-base-camp" },
          { label: "All Tibet journeys", href: "/tibet" },
        ],
      },
    ],
  },
  {
    label: "Company",
    href: "/about",
    children: [
      { label: "About Us", href: "/about" },
      { label: "Why Paradise?", href: "/why-paradise" },
      { label: "Legal Documents", href: "/legal" },
      { label: "Terms and Conditions", href: "/legal/terms" },
      { label: "Request a Brochure", href: "/contact" },
      { label: "Blog", href: "/blog" },
      { label: "Meet our Founder", href: "/about#founder" },
    ],
  },
  {
    label: "Guidance",
    href: "/guidance",
    children: [
      { label: "Gear list", href: "/guidance/gear-list" },
      { label: "Altitude & acclimatisation", href: "/guidance/altitude-sickness" },
      { label: "Nepal visa & arrival", href: "/guidance/nepal-visa" },
      { label: "TIMS & trekking permits", href: "/guidance/permits" },
      { label: "When to come & travel tips", href: "/guidance/travel-suggestions" },
      { label: "Travel insurance", href: "/guidance/travel-insurance" },
    ],
  },
  { label: "Contact", href: "/contact" },
];

/* ----------------------------------------------------------------- */
/*  Journey category landing pages (/journeys/[category]).            */
/*  Data-driven so the mega-menu category links always resolve.       */
/* ----------------------------------------------------------------- */
export type JourneyCategory = {
  slug: string;
  title: string;
  lead: string;
  intro: string;
  image: string;
  /** how to populate the trip grid on the landing page */
  source:
    | { kind: "treks" }
    | { kind: "tours"; slugs: string[] }
    | { kind: "custom"; items: { name: string; meta: string; href: string; image: string; blurb: string }[] };
};

export const journeyCategories: JourneyCategory[] = [
  {
    slug: "nepal",
    title: "Nepal",
    lead: "Everest, Annapurna and the great trails.",
    intro:
      "Home of our finest journeys — from the classic base-camp treks to the restricted, roadless corners few operators reach. Walk it your way, in five-star comfort.",
    image: photos.himalayas,
    source: { kind: "treks" },
  },
  // NOTE: "luxury-treks" has its own dedicated page at
  // app/journeys/luxury-treks/page.tsx (real treks from the DB + status flags),
  // so it is intentionally NOT listed here — otherwise the [slug] route would
  // pre-render and shadow it.
  {
    slug: "day-trips",
    title: "Day Trips",
    lead: "The Himalaya in a single, unforgettable day.",
    intro:
      "Short on time? Fly to Everest for breakfast, take a scenic mountain flight, or spend a day among the UNESCO heritage sites of the Kathmandu Valley.",
    image: photos.khumbu,
    source: {
      kind: "custom",
      items: [
        { name: "Everest Base Camp Helicopter Tour", meta: "1 Day", href: "/tours/helicopter-tours", image: photos.khumbu, blurb: "Land beneath Everest and be back for lunch." },
        { name: "Scenic Mountain Flight (Everest)", meta: "1 Day", href: "/tours/helicopter-tours", image: photos.himalayas, blurb: "An hour eye-to-eye with the highest peaks on earth." },
        { name: "UNESCO Heritage Day Tour", meta: "1 Day", href: "/tours/cultural-tours", image: photos.nepal, blurb: "Seven World Heritage sites with a storyteller guide." },
        { name: "Kathmandu Uncovered with Nagarkot", meta: "1 Day", href: "/tours/cultural-tours", image: photos.nepal, blurb: "Old-city courtyards and a Himalayan sunrise." },
      ],
    },
  },
  {
    slug: "multi-country",
    title: "Multi-Country Tours",
    lead: "Nepal, Tibet and Bhutan — woven into one journey.",
    intro:
      "Cross the great Himalaya in a single trip. Combine the trails of Nepal, the plateau of Tibet and the kingdom of Bhutan with our teams handling every border and permit.",
    image: photos.demali,
    source: {
      kind: "custom",
      items: [
        { name: "Nepal & Tibet", meta: "15 Days", href: "/contact", image: photos.demali, blurb: "Kathmandu, Lhasa and the road to Everest's north face." },
        { name: "Nepal & Bhutan", meta: "15 Days", href: "/contact", image: photos.nepal, blurb: "The trails of Nepal and the dzongs of the last kingdom." },
        { name: "Nepal, Tibet & Bhutan", meta: "20 Days", href: "/contact", image: photos.himalayas, blurb: "The grand traverse of the three Himalayan lands." },
      ],
    },
  },
  {
    slug: "extend-your-trip",
    title: "Extend Your Trip",
    lead: "Add a wild, warm or watery day to your journey.",
    intro:
      "Come off the mountain into the jungle, onto the river or over the lake. Short add-ons that round out a Himalayan trip.",
    image: photos.nepal,
    source: {
      kind: "custom",
      items: [
        { name: "Chitwan Jungle Safari", meta: "3 Days", href: "/tours/wildlife-safari", image: photos.nepal, blurb: "One-horned rhino and tiger country in the lowland Terai." },
        { name: "Bardia Jungle Safari", meta: "4 Days", href: "/tours/wildlife-safari", image: photos.walking, blurb: "Nepal's wildest, least-visited national park." },
        { name: "Paragliding in Pokhara", meta: "1 Day", href: "/contact", image: photos.himalayas, blurb: "Soar over Phewa Lake beneath the Annapurnas." },
        { name: "Trishuli River Rafting", meta: "1 Day", href: "/contact", image: photos.khumbu, blurb: "White water on the way between Kathmandu and Pokhara." },
      ],
    },
  },
];

/* ----------------------------------------------------------------- */
/*  Extend-your-trip add-ons — richer data for the dedicated add-on   */
/*  layout at /journeys/extend-your-trip. Each wires into the uniform */
/*  BookingChooser (private enquiry).                                 */
/* ----------------------------------------------------------------- */
export type Addon = {
  slug: string;
  name: string;
  category: "Wildlife" | "Adventure" | "Culture" | "Wellness";
  duration: string;
  priceFrom: string;
  image: string;
  blurb: string;
};

export const extendAddons: Addon[] = [
  {
    slug: "chitwan-jungle-safari",
    name: "Chitwan Jungle Safari",
    category: "Wildlife",
    duration: "3 Days",
    priceFrom: "$390",
    image: photos.nepal,
    blurb:
      "Trade thin mountain air for the warm Terai. Dawn jeep drives for one-horned rhino, dugout canoes past gharial crocodiles, and Tharu culture by the fire.",
  },
  {
    slug: "bardia-jungle-safari",
    name: "Bardia Jungle Safari",
    category: "Wildlife",
    duration: "4 Days",
    priceFrom: "$540",
    image: photos.walking,
    blurb:
      "Nepal's wildest, least-visited park — the country's best tiger odds, far from the crowds, in a river-view lodge on the forest edge.",
  },
  {
    slug: "pokhara-paragliding",
    name: "Paragliding in Pokhara",
    category: "Adventure",
    duration: "1 Day",
    priceFrom: "$95",
    image: photos.himalayas,
    blurb:
      "Launch from Sarangkot and soar tandem over Phewa Lake with the whole Annapurna range filling the horizon — the softest thrill in Nepal.",
  },
  {
    slug: "trishuli-rafting",
    name: "Trishuli River Rafting",
    category: "Adventure",
    duration: "1 Day",
    priceFrom: "$65",
    image: photos.khumbu,
    blurb:
      "Grade 3+ white water on the drive between Kathmandu and Pokhara — a half-day of rapids that turns a transfer day into an adventure.",
  },
  {
    slug: "everest-heli-day",
    name: "Everest Base Camp Heli Day",
    category: "Adventure",
    duration: "1 Day",
    priceFrom: "$1,150",
    image: photos.demali,
    blurb:
      "Fly to the foot of Everest, land at Kala Patthar's shoulder and breakfast at the world's highest lodge — back in Kathmandu by lunch.",
  },
  {
    slug: "kathmandu-heritage-day",
    name: "Kathmandu Heritage Day",
    category: "Culture",
    duration: "1 Day",
    priceFrom: "$75",
    image: photos.baseCamp,
    blurb:
      "Seven UNESCO World Heritage sites with a storyteller guide — medieval squares, the great stupas and a Newari feast to finish.",
  },
  {
    slug: "pokhara-lakeside-spa",
    name: "Pokhara Lakeside & Spa",
    category: "Wellness",
    duration: "2 Days",
    priceFrom: "$260",
    image: photos.himalayas,
    blurb:
      "Unwind after the trek: a lakeside boutique stay, a Himalayan-herb spa day and a sunrise from Sarangkot to send you home glowing.",
  },
  {
    slug: "nagarkot-sunrise",
    name: "Nagarkot Sunrise Escape",
    category: "Wellness",
    duration: "2 Days",
    priceFrom: "$180",
    image: photos.nightSky,
    blurb:
      "A quiet ridge-top retreat on the valley rim, ending with a sunrise that runs the length of the range from Annapurna to Everest.",
  },
];

export const getJourneyCategory = (slug: string) =>
  journeyCategories.find((c) => c.slug === slug);

/* ----------------------------------------------------------------- */
/*  Hero (video background)                                           */
/* ----------------------------------------------------------------- */
export const hero = {
  /** H.264 background film (MP4 only — no WebM variant for this source) */
  video: "/15130947_1920_1080_30fps.mp4",
  videoWebm: null as string | null,
  /** shown until the video is ready — a gallery frame that suits the hero */
  poster: "/hero-poster-220945.jpg",
  heading: "Redefining Himalayan Luxury",
  /** three phrases shown beneath the heading */
  pillars: ["Private Treks", "Elite Service", "Extraordinary Experiences"],
};

/** Hero stat row — icon paths point to /public/stats. */
export const heroStats: { value: string; label: string; icon: string }[] = [
  { value: "500+", label: "Treks & Tours", icon: "/stats/trek-tours.png" },
  { value: "10,000+", label: "Happy Travelers", icon: "/stats/happy-travellers.svg" },
  { value: "24/7", label: "Customer Support", icon: "/stats/support.svg" },
  { value: "100%", label: "Customizable Itineraries", icon: "/stats/custom-itenaries.svg" },
];

/** Quick-link chips shown directly beneath the hero search bar. */
export const heroPopular: { label: string; href: string }[] = [
  { label: "Everest Base Camp", href: "/treks?q=everest" },
  { label: "Annapurna", href: "/treks?q=annapurna" },
  { label: "Luxury Treks", href: "/journeys/luxury-treks" },
  { label: "Bhutan", href: "/tours/bhutan-tours" },
  { label: "Helicopter Tours", href: "/tours/helicopter-tours" },
];

/* ----------------------------------------------------------------- */
/*  Hero slider (legacy — retained for any photo-slider use)          */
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
    image: "/bhutan.jpg",
    span: "std",
  },
  {
    key: "tibet",
    name: "Tibet",
    blurb: "Lhasa, the Potala and the high plateau to Everest's north face.",
    href: "/tours/tibet-tours",
    image: "/tibet.jpg",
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

// Mirrors the Nepal nav categories — each links to a real page. No repeats,
// and only experiences we actually run.
export const activities: Activity[] = [
  { name: "Trekking in Nepal", note: "Legendary trails, luxury lodges", href: "/treks", image: photos.walking },
  { name: "Luxury Treks", note: "The great trails, five-star comfort", href: "/journeys/luxury-treks", image: photos.accommodation },
  { name: "Cultural Tour & Sightseeing", note: "UNESCO heritage journeys", href: "/tours/cultural-tours", image: photos.nepal },
  { name: "Luxury Tours", note: "Private, tailor-made escapes", href: "/tours/luxury-travel", image: photos.himalayas },
  { name: "Day Trips", note: "The Himalaya in a single day", href: "/journeys/day-trips", image: photos.khumbu },
  { name: "Multi Country Tours", note: "Nepal · Tibet · Bhutan", href: "/journeys/multi-country", image: photos.demali },
  { name: "Extend Your Trip", note: "Jungle, river & lakeside add-ons", href: "/journeys/extend-your-trip", image: photos.snowedIn },
];

/* ----------------------------------------------------------------- */
/*  Best of Bhutan / Best of Tibet — curated trip cards.              */
/* ----------------------------------------------------------------- */
export type CountryTrip = {
  name: string;
  days: string;
  price: string;
  image: string;
  href: string;
};

export const bhutanTrips: CountryTrip[] = [
  { name: "Druk Path Trek", days: "8 Days", price: "from USD 2,760", image: "/best-of-bhutan/druk-path.jpg", href: "/journeys/trip/druk-path-trek" },
  { name: "Paro Tshechu Festival", days: "8 Days", price: "from USD 2,850", image: "/best-of-bhutan/paro-tshechu.jpg", href: "/journeys/trip/paro-tshechu-festival" },
  { name: "Bhutan Cultural Tour", days: "10 Days", price: "from USD 3,540", image: "/best-of-bhutan/bhutan-cultural.jpg", href: "/journeys/trip/bhutan-cultural-tour" },
  { name: "Bhutan Multi Sports Tour", days: "11 Days", price: "Price on request", image: "/best-of-bhutan/bhutan-multi-sports.jpg", href: "/journeys/trip/bhutan-multi-sports-tour" },
  { name: "Bhutan Vistas Tour", days: "5 Days", price: "from USD 1,400", image: "/best-of-bhutan/bhutan-cultural.jpg", href: "/journeys/trip/bhutan-vistas-tour" },
  { name: "Hidden Valley Trek", days: "11 Days", price: "from USD 3,900", image: "/best-of-bhutan/druk-path.jpg", href: "/journeys/trip/hidden-valley-trek" },
];

export const tibetTrips: CountryTrip[] = [
  { name: "Kailash Mansarovar Yatra", days: "16 Days", price: "from USD 3,200", image: "/best-of-tibet/kailash-mansarovar.webp", href: "/journeys/trip/kailash-mansarovar-yatra" },
  { name: "Lhasa Tour from Kathmandu", days: "10 Days", price: "from USD 1,275", image: "/best-of-tibet/lhasa-overland.jpg", href: "/journeys/trip/lhasa-tour" },
  { name: "Kathmandu to Lhasa Overland with EBC", days: "15 Days", price: "from USD 2,180", image: "/best-of-tibet/lhasa-withebc.jpg", href: "/journeys/trip/kathmandu-lhasa-overland-ebc" },
  { name: "Tibet Everest Base Camp Tour", days: "14 Days", price: "from USD 1,050", image: "/best-of-tibet/tibet-everest-base-camp.webp", href: "/journeys/trip/tibet-everest-base-camp" },
  { name: "Lhasa Overland Tour from Kathmandu", days: "13 Days", price: "from USD 1,970", image: "/best-of-tibet/lhasa-overland.jpg", href: "/journeys/trip/lhasa-overland-tour" },
];

/* ----------------------------------------------------------------- */
/*  Speak-to-an-expert CTA band                                       */
/* ----------------------------------------------------------------- */
export const expertCta = {
  title: "Speak to an Expert",
  body:
    "Need assistance with your booking? Our experts from various countries are here to help. Feel free to reach out with any questions or concerns.",
  actionLabel: "Schedule a Call",
  actionHref: "/contact",
  personName: "Deepak Thapa",
  personCountry: "Nepal",
};

/* ----------------------------------------------------------------- */
/*  Popular Everest Base Camp options — 3-way comparison cards.        */
/* ----------------------------------------------------------------- */
/* ----------------------------------------------------------------- */
/*  Popular Luxury Trek options — carousel cards (TrekCard shape).      */
/* ----------------------------------------------------------------- */
export type LuxuryTrek = {
  slug: string;
  href: string;
  name: string;
  region: string;
  days: string;
  altitude: string;
  grade: string;
  price: string;
  image: string;
  tagline: string;
};

export const luxuryTreks: LuxuryTrek[] = [
  { slug: "ebc-luxury", href: "/tours/luxury-travel", name: "Everest Base Camp Luxury Trek", region: "Khumbu · Everest", days: "15 Days", altitude: "5,364 m", grade: "Signature", price: "from $4,200", image: photos.baseCamp, tagline: "The classic pilgrimage, walked in five-star comfort." },
  { slug: "ebc-heli", href: "/tours/helicopter-tours", name: "EBC Trek with Helicopter Return", region: "Khumbu · Everest", days: "12 Days", altitude: "5,364 m", grade: "Comfort", price: "from $2,690", image: photos.khumbu, tagline: "Trek up, fly out — skip the long descent days." },
  { slug: "everest-view-heli", href: "/tours/luxury-travel", name: "Luxury Everest View Heli Trek", region: "Khumbu · Everest", days: "7 Days", altitude: "3,880 m", grade: "Gentle", price: "from $3,400", image: photos.himalayas, tagline: "Everest at dawn, back to the lodge for breakfast." },
  { slug: "annapurna-luxury", href: "/tours/luxury-travel", name: "Annapurna in Luxury", region: "Annapurna", days: "9 Days", altitude: "3,210 m", grade: "Moderate", price: "from $2,950", image: photos.walking, tagline: "Rhododendron trails and infinity-view lodges." },
  { slug: "vip-ebc", href: "/tours/luxury-travel", name: "VIP Everest Base Camp Trek", region: "Khumbu · Everest", days: "10 Days", altitude: "5,364 m", grade: "Private", price: "from $5,600", image: photos.demali, tagline: "Fully private, heli-assisted, no compromises." },
  { slug: "manaslu-style", href: "/treks/manaslu-tsum", name: "Manaslu in Style", region: "Manaslu", days: "14 Days", altitude: "5,106 m", grade: "Strenuous", price: "from $3,800", image: photos.snowedIn, tagline: "The wild circuit with the softest landings." },
  { slug: "mustang-luxury", href: "/treks/upper-mustang", name: "Upper Mustang — Private", region: "Trans-Himalaya", days: "12 Days", altitude: "3,840 m", grade: "Moderate", price: "from $4,100", image: photos.nepal, tagline: "The forbidden kingdom, on your own schedule." },
];

export type EbcOption = {
  key: string;
  name: string;
  href: string;
  image: string;
  region: string;
  duration: string;
  altitude: string;
  grade: string;
  season: string;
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
    image: photos.baseCamp,
    region: "Khumbu · Everest",
    duration: "14 Days",
    altitude: "5,364 m",
    grade: "Moderate",
    season: "Mar–May · Sep–Nov",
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
    image: photos.khumbu,
    region: "Khumbu · Everest",
    duration: "12 Days",
    altitude: "5,364 m",
    grade: "Moderate",
    season: "Mar–May · Sep–Nov",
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
    image: photos.himalayas,
    region: "Khumbu · Everest",
    duration: "15 Days",
    altitude: "5,364 m",
    grade: "Signature",
    season: "Mar–May · Sep–Nov",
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
  illo: "experts" | "safety" | "value" | "map" | "ribbon" | "diamond";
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
    title: "Expert Local Guides",
    lead: "Born and raised in the Himalayas with 15+ years of experience.",
    detail: [
      "Our guides are not just professionals — they are storytellers, mountain experts and trusted companions. Born and raised in the very mountains they guide through, every trail, every village and every hidden viewpoint is personal to them.",
      "With 15+ years of guiding experience and certifications from Nepal's top mountaineering institutes, your safety and experience are in the finest hands.",
    ],
    points: [
      "Born-and-raised local guides & Sherpa crews",
      "15+ years of guiding experience",
      "Certified by Nepal's leading mountaineering institutes",
      "Deep local knowledge of trails, weather and culture",
    ],
    image: photos.walking,
  },
  {
    key: "safety",
    illo: "safety",
    title: "Safety First",
    lead: "Full rescue insurance, satellite communication and emergency protocols.",
    detail: [
      "Every trek with Paradise Adventure is backed by a comprehensive safety framework. This includes full rescue insurance, satellite phones on all high-altitude routes, first aid certified guides on every trip and detailed emergency evacuation protocols.",
      "We conduct daily health monitoring and acclimatization checks so you can push boundaries knowing you are always protected.",
    ],
    points: [
      "Full rescue insurance on every departure",
      "Satellite communication on high routes",
      "First-aid certified guides on every trip",
      "Daily health & acclimatization checks",
    ],
    image: photos.prepping,
  },
  {
    key: "value",
    illo: "value",
    title: "Best Price Guarantee",
    lead: "Complete transparency — no hidden costs, no surprise fees, ever.",
    detail: [
      "We believe in radical transparency. Every quote you receive from Paradise Adventure is complete — accommodation, meals, permits, transport and guide fees are all included. No surprise charges at the end, no hidden fees buried in fine print.",
      "If you find a better price for the same quality experience anywhere else, we will match it without question.",
    ],
    points: [
      "All-inclusive, fully transparent pricing",
      "No hidden costs or surprise fees, ever",
      "Best-price guarantee on comparable trips",
      "Everything included: permits, meals & transport",
    ],
    image: photos.accommodation,
  },
  {
    key: "tailor-made",
    illo: "map",
    title: "Tailor-Made Itineraries",
    lead: "Every journey custom built around you — your pace, your passion.",
    detail: [
      "We do not believe in one-size-fits-all adventures. Whether you have 7 days or 30, whether you seek a gentle cultural walk or a summit attempt, our team designs your itinerary from scratch around your exact requirements.",
      "Your fitness level, dietary needs, accommodation preferences and personal interests are all woven into a journey that is uniquely and completely yours.",
    ],
    points: [
      "Itineraries built from scratch around you",
      "Any length — from 7 days to 30",
      "Fitness, dietary & accommodation preferences",
      "Private departures on your dates",
    ],
    image: photos.baseCamp,
  },
  {
    key: "licensed",
    illo: "ribbon",
    title: "Government Licensed",
    lead: "Officially certified by the Nepal Tourism Board — your assurance of trust.",
    detail: [
      "Paradise Adventure is fully registered and officially certified by the Nepal Tourism Board and the Trekking Agencies Association of Nepal (TAAN). Our company meets all regulatory standards set by the Government of Nepal.",
      "When you book with us, you are booking with a legitimate, accountable and fully insured agency that stands behind every promise it makes.",
    ],
    points: [
      "Certified by the Nepal Tourism Board",
      "Member of TAAN",
      "Meets all Government of Nepal standards",
      "Legitimate, accountable & fully insured",
    ],
    image: photos.nepal,
  },
  {
    key: "luxury",
    illo: "diamond",
    title: "Luxury At Every Step",
    lead: "Hand-selected lodges, fine dining and premium comfort throughout.",
    detail: [
      "The mountains do not have to mean roughing it. Paradise Adventure redefines what luxury means in the Himalayas — hand-selected teahouses and lodges with the finest views, curated menus featuring local and international cuisine, premium sleeping equipment and exclusive experiences that most trekkers never access.",
      "From your first night to your last, every moment is attended to with the care of a five-star hotel.",
    ],
    points: [
      "Hand-selected lodges with the finest views",
      "Curated local & international dining",
      "Premium sleeping equipment",
      "Exclusive, access-all experiences",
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
export type PFaq = { q: string; a: string; img: string };

export const paradiseFaqs: PFaq[] = [
  {
    q: "What makes a Paradise Adventure trek 'luxury'?",
    a: "Hand-selected lodges and teahouses with the best views and private rooms wherever they exist, curated menus, premium sleeping equipment, smaller groups, en-route surprises and a dedicated team whose only job is your comfort. Same legendary trails — a completely different way to walk them.",
    img: photos.accommodation,
  },
  {
    q: "Do I need previous trekking experience?",
    a: "No. Many of our guests are first-time trekkers. Every journey is graded honestly and custom-paced, and our tailor-made itineraries let us match the route to your fitness — from gentle cultural walks to high passes and summits.",
    img: "/faq/previous-trek.png",
  },
  {
    q: "Can everything be arranged privately, just for us?",
    a: "Yes — private departures are our speciality. Couples, families and small groups of friends can have any itinerary run exclusively for them, with a private guide, porter team and vehicle, on the dates that suit you.",
    img: "/faq/group.png",
  },
  {
    q: "How do you manage safety and altitude?",
    a: "Every departure carries full rescue insurance, satellite communication and first-aid certified guides. We build generous acclimatisation into every itinerary, monitor your health daily with pulse oximetry, and maintain detailed helicopter evacuation protocols on all high routes.",
    img: "/faq/helicopter-revive-insurance.png",
  },
  {
    q: "When is the best time to trek in Nepal?",
    a: "Spring (March–May) and autumn (September–November) offer the most reliable skies. The rain-shadow kingdoms of Mustang and Dolpo are at their finest in summer, and lower luxury lodge circuits are wonderful in winter. Tell us your dates — we will design around them.",
    img: photos.himalayas,
  },
  {
    q: "What is included in the price?",
    a: "Everything stated, nothing hidden: accommodation, meals, permits, domestic flights, ground transport, guides and porters. Our Best Price Guarantee means the quote you receive is complete — and if you find a better price for the same quality, we match it.",
    img: photos.walking,
  },
  {
    q: "How do payments and deposits work?",
    a: "A 20% deposit confirms your journey, with the balance due 45 days before departure. Pay securely by card or bank transfer. Full terms live in our Booking & Cancellation Policy.",
    img: photos.nepal,
  },
  {
    q: "Is travel insurance required?",
    a: "Yes — comprehensive insurance covering trekking to your itinerary's maximum altitude and helicopter evacuation is required on every journey. We are happy to recommend specialist providers our guests trust.",
    img: "/faq/solo-traveller.jpg",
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

/* ----------------------------------------------------------------- */
/*  Footer — link columns (Destinations · Activities · Company ·       */
/*  Useful Links) and the worldwide representatives block.            */
/* ----------------------------------------------------------------- */
export const footerDestinations = [
  { label: "Nepal", href: "/journeys/nepal" },
  { label: "Bhutan", href: "/tours/bhutan-tours" },
  { label: "Tibet", href: "/tours/tibet-tours" },
  { label: "Multi Country", href: "/journeys/multi-country" },
];

export const footerActivities = [
  { label: "Trekking in Nepal", href: "/treks" },
  { label: "Luxury Treks", href: "/journeys/luxury-treks" },
  { label: "Cultural Tours", href: "/tours/cultural-tours" },
  { label: "Day Trips", href: "/journeys/day-trips" },
];

export const footerCompany = [
  { label: "About Us", href: "/about" },
  { label: "Meet Our Team", href: "/about#our-team" },
  { label: "Why Paradise?", href: "/why-paradise" },
  { label: "Contact Us", href: "/contact" },
];

export const footerUseful = [
  { label: "Blog", href: "/blog" },
  { label: "Terms and Conditions", href: "/legal/terms" },
  { label: "Refund Policy", href: "/legal/refund" },
  { label: "Privacy Policy", href: "/legal/privacy" },
  { label: "Site Map", href: "/legal" },
];

export type Representative = {
  name: string;
  country: string;
  phone: string;
  whatsapp: boolean;
  photo?: string;
};

export const representatives: Representative[] = [
  { name: "Deepak Thapa", country: "Nepal", phone: "+977 9851233710", whatsapp: true, photo: "/deepak-thapa.jpg" },
  { name: "Bibek Basnet", country: "Nepal", phone: "+977 9851102225", whatsapp: true, photo: "/Bibek-Basnet.jpg" },
  { name: "Kathy", country: "USA", phone: "+1 8773060650", whatsapp: false },
  { name: "Melanie", country: "Switzerland", phone: "+41 765662003", whatsapp: true },
  { name: "Abex", country: "Indonesia", phone: "+62 81270160460", whatsapp: true },
  { name: "Sihyoung", country: "South Korea", phone: "+82 1093401692", whatsapp: true },
];

export const headOffice = {
  label: "Head Office",
  address: "A-One Business Complex, Thamel, Kathmandu, Nepal",
  phones: ["+977 14523719", "+977 14523720"],
  hours: "10:00 AM to 6:00 PM",
  email: "info@paradiseadventurenepal.com",
  sosLabel: "Emergency SOS (24/7)",
  sosWhatsapp: "+977 9851102225",
  sosMobile: "+977 9802002225",
};
