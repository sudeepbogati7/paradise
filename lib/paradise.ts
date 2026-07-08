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
    label: "Mountaineering",
    href: "/mountaineering",
    children: [
      { label: "7000 m Expeditions", href: "/mountaineering?band=7000m", note: "Baruntse, Himlung, Pumori…" },
      { label: "6000 m Peaks", href: "/mountaineering?band=6000m", note: "Island, Mera, Lobuche…" },
      { label: "Mountaineering guide", href: "/mountaineering/guide", note: "Skills, training & how it works" },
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
    kicker: "Mountaineering, Elevated",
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
  { key: "mountaineering", label: "Mountaineering", href: "/mountaineering" },
  { key: "tours", label: "Tours", href: "/tours" },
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
    "For most of trekking history you had to choose: see the greatest mountains on earth, or be comfortable. Paradise Adventure exists to end that choice. We craft luxury treks, mountaineering expeditions and private journeys across Nepal, Tibet and Bhutan — the same legendary trails, walked with hand-selected lodges, curated dining and a team that sweats every detail so you never have to.",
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
  { label: "Mountaineering", href: "/mountaineering" },
  { label: "Cultural Tours", href: "/tours/cultural-tours" },
  { label: "Luxury Travel", href: "/tours/luxury-travel" },
  { label: "Tibet Tours", href: "/tours/tibet-tours" },
  { label: "Bhutan Tours", href: "/tours/bhutan-tours" },
  { label: "Helicopter Tours", href: "/tours/helicopter-tours" },
  { label: "Wildlife Safari", href: "/tours/wildlife-safari" },
];

export const footerBlurb =
  "Your trusted gateway to the Himalayas. We craft extraordinary trekking, mountaineering and travel experiences across Nepal, Tibet and Bhutan — with heart, expertise and an unshakeable commitment to your safety and satisfaction.";
