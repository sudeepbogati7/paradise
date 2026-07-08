/**
 * PARADISE ADVENTURE — tour pages (Tours menu).
 *
 * Static, illustration-led journey pages: Luxury Travel, Cultural Tours,
 * Tibet, Bhutan, Helicopter Tours and Wildlife Safari. Photography for
 * Tibet/Bhutan/safari will be supplied by the client later — until then the
 * pages lead with the brand's SVG line illustrations, and `gallery` is only
 * set where our existing Himalayan photo library genuinely fits.
 */
import { photos } from "./data";

export type TourHighlight = { icon: string; title: string; text: string };
export type TourExperience = { title: string; text: string };
export type TourStep = { label: string; title: string; text: string };

export type Tour = {
  slug: string;
  name: string;
  /** short menu/card label when different from name */
  short?: string;
  kicker: string;
  /** illustration key resolved in the page component */
  illo: "luxury" | "pagoda" | "potala" | "dzong" | "heli" | "rhino";
  lead: string;
  intro: string[];
  meta: { duration: string; bestTime: string; style: string };
  highlights: TourHighlight[];
  experiences: TourExperience[];
  journey: TourStep[];
  gallery?: { src: string; alt: string }[];
  ctaNote: string;
};

export const tours: Tour[] = [
  {
    slug: "luxury-travel",
    name: "Luxury Travel",
    kicker: "Private, Five-Star Journeys",
    illo: "luxury",
    lead: "Nepal at its most refined — private guides, heritage suites and helicopters on standby.",
    intro: [
      "This is the Himalaya without a single rough edge: heritage hotels in Kathmandu, hand-picked mountain lodges with the finest views on the trail, private transfers throughout and a dedicated travel designer on call from the moment you land.",
      "Walk as little or as much as you like. Fly by helicopter to breakfast beneath Everest, sip espresso above the clouds, and return each evening to turned-down sheets and a menu written around you. Every itinerary is private and built from a blank page.",
    ],
    meta: { duration: "5–21 days", bestTime: "Year-round", style: "Private · tailor-made" },
    highlights: [
      { icon: "gem", title: "Heritage & boutique stays", text: "Rana-palace suites in Kathmandu, luxury lodges in the hills — every night hand-selected." },
      { icon: "users", title: "Private everything", text: "Your own guide, driver and coordinator. No group, no schedule but yours." },
      { icon: "heli", title: "Helicopter connections", text: "Skip the long drives — fly between valleys and land for lunch at altitude." },
      { icon: "utensils", title: "Curated dining", text: "From Newari feasts to lodge chefs briefed on your preferences before you arrive." },
    ],
    experiences: [
      { title: "Everest breakfast by private heli", text: "Lift off from Kathmandu at dawn, trace the Khumbu ice-fall from the air and sit down to breakfast at 3,900 m with the world's highest mountain filling the window." },
      { title: "Luxury lodge circuit, Annapurna", text: "Walk lodge-to-lodge through rhododendron forest and Gurung villages — never more than a gentle day apart — with hot showers, fireplaces and infinity views at every stop." },
      { title: "Kathmandu after hours", text: "Private evening access to courtyards and shrines with a historian guide, followed by dinner in a candle-lit Rana palace." },
      { title: "Champagne sunset at Sarangkot", text: "The entire Annapurna range turns rose-gold above Pokhara's lake while your table is set on a private terrace." },
    ],
    journey: [
      { label: "Day 1–2", title: "Arrive in style", text: "Fast-tracked through the airport, private transfer to a heritage suite, and an evening walk through old Kathmandu with your personal guide." },
      { label: "Day 3–5", title: "Into the hills", text: "Helicopter to the Annapurna foothills and begin a gentle luxury-lodge traverse — walking mornings, spa afternoons." },
      { label: "Day 6–7", title: "The Everest moment", text: "Dawn helicopter to Kala Patthar's flank for the close-up of Everest, then breakfast at the world's highest luxury lodge." },
      { label: "Day 8+", title: "Yours entirely", text: "Extend into Chitwan's jungle, Pokhara's lakeside, or a private cultural immersion — your designer builds it around you." },
    ],
    gallery: [
      { src: photos.accommodation, alt: "A hand-selected mountain lodge on the trail" },
      { src: photos.himalayas, alt: "The Himalaya at first light" },
      { src: photos.khumbu, alt: "The Khumbu valley from above" },
      { src: photos.nightSky, alt: "Night sky over the high Himalaya" },
    ],
    ctaNote: "Every luxury journey is private and priced to its design — tell us your dates and dreams.",
  },
  {
    slug: "cultural-tours",
    name: "Cultural Tours",
    kicker: "Living Heritage of the Valley",
    illo: "pagoda",
    lead: "Seven UNESCO World Heritage sites, living goddesses and thousand-year-old squares — guided by storytellers.",
    intro: [
      "Kathmandu Valley holds the densest concentration of World Heritage sites on earth — medieval palace squares, the great stupas of Boudhanath and Swayambhunath, and the sacred fires of Pashupatinath, all within an hour of each other.",
      "Our cultural journeys move at a connoisseur's pace: early mornings before the crowds, private courtyard visits, lunch with a Newari family, and guides who grew up inside these traditions rather than reading about them.",
    ],
    meta: { duration: "3–10 days", bestTime: "Sep–May", style: "Private guided · heritage" },
    highlights: [
      { icon: "landmark", title: "Seven UNESCO sites", text: "Durbar squares of Kathmandu, Patan and Bhaktapur; Boudhanath, Swayambhunath, Pashupatinath and Changu Narayan." },
      { icon: "users", title: "Storyteller guides", text: "Historians and local artisans, not script-readers — ask them anything." },
      { icon: "utensils", title: "Living traditions", text: "Newari feasts, butter-lamp evenings, pottery wheels and thangka studios." },
      { icon: "map", title: "Beyond the valley", text: "Extend to medieval Bandipur, Lumbini — the Buddha's birthplace — or the hilltop shrines of Gorkha." },
    ],
    experiences: [
      { title: "Dawn at Boudhanath", text: "Join the morning kora with pilgrims as ten thousand butter lamps flicker under the painted eyes of the great stupa." },
      { title: "Bhaktapur with a potter", text: "Wander the best-preserved medieval city in the Himalaya, then take a wheel in Pottery Square with a fifth-generation master." },
      { title: "A Newari feast", text: "Twelve courses on a leaf plate in a family courtyard in Patan, with home-pressed rice wine and stories to match." },
      { title: "Himalaya from Nagarkot", text: "End a heritage day on the valley rim, watching sunset run the length of the range from Annapurna to Everest." },
    ],
    journey: [
      { label: "Day 1", title: "Old Kathmandu", text: "Durbar Square, the Kumari's palace and the hidden courtyards of Asan — then Swayambhunath at golden hour." },
      { label: "Day 2", title: "Patan & the artisans", text: "The finest Durbar square, the Patan Museum, and afternoons in bronze-casting and thangka studios." },
      { label: "Day 3", title: "Bhaktapur & Nagarkot", text: "A medieval city in the morning, pottery at noon, and a Himalayan sunset from the valley rim." },
      { label: "Day 4+", title: "Sacred circuits", text: "Boudhanath and Pashupatinath, or venture further — Lumbini, Bandipur, Gorkha — as your interests lead." },
    ],
    ctaNote: "Cultural journeys run privately on your dates, with guides matched to your interests.",
  },
  {
    slug: "tibet-tours",
    name: "Tibet Tours",
    kicker: "The Roof of the World",
    illo: "potala",
    lead: "Lhasa's golden roofs, turquoise high-altitude lakes and the north face of Everest — the plateau, done properly.",
    intro: [
      "Tibet is travel at its most otherworldly: a high desert plateau above 3,600 m where monasteries the size of towns cling to hillsides and the light feels borrowed from another planet.",
      "We handle the permits, fly you into Lhasa with acclimatisation built in, and pair you with Tibetan guides for the Potala Palace, Jokhang Temple and the great monasteries — before the overland drive past Yamdrok Lake to Everest's astonishing north side.",
    ],
    meta: { duration: "4–15 days", bestTime: "Apr–Oct", style: "Guided · permits arranged" },
    highlights: [
      { icon: "landmark", title: "Lhasa's icons", text: "The Potala Palace, Jokhang Temple and the pilgrim circuit of the Barkhor." },
      { icon: "shield", title: "Permits handled", text: "Tibet requires special permits and a licensed guide — we arrange everything end to end." },
      { icon: "mountain", title: "Everest, north face", text: "Drive to Rongbuk monastery for the cleanest, most dramatic view of Everest there is." },
      { icon: "map", title: "The Friendship Highway", text: "Cross the plateau from Lhasa to the Nepal border past lakes, glaciers and 5,000 m passes." },
    ],
    experiences: [
      { title: "The Potala at first light", text: "A thousand rooms of Tibetan history rising thirteen storeys above Lhasa — entered with a guide who can read its murals." },
      { title: "Barkhor kora with pilgrims", text: "Join the clockwise tide of prostrating pilgrims circling the Jokhang, juniper smoke in the air." },
      { title: "Yamdrok-Tso", text: "A scorpion-shaped lake of impossible turquoise beneath 7,000 m peaks — the plateau's signature view." },
      { title: "Rongbuk & Everest north face", text: "Sunset from the world's highest monastery, the entire Kangshung light-show to yourself." },
    ],
    journey: [
      { label: "Day 1–3", title: "Lhasa, gently", text: "Fly in, acclimatise over courtyard tea, and take the Potala, Jokhang and Sera monastery at an unhurried pace." },
      { label: "Day 4–5", title: "Lakes & passes", text: "Over the Kamba La to Yamdrok Lake and on to Gyantse's great Kumbum stupa and Shigatse." },
      { label: "Day 6–7", title: "Everest north side", text: "Cross the plateau to Rongbuk for sunset and dawn on the north face." },
      { label: "Day 8", title: "Border or back", text: "Descend the gorge to the Nepal border — or loop back to Lhasa for the flight out." },
    ],
    ctaNote: "Tibet permits take 15–20 days to arrange — talk to us early and we'll handle the rest.",
  },
  {
    slug: "bhutan-tours",
    name: "Bhutan Tours",
    kicker: "The Last Himalayan Kingdom",
    illo: "dzong",
    lead: "Cliff-hung monasteries, fortress dzongs and a kingdom that measures happiness — Bhutan, tailor-made.",
    intro: [
      "Bhutan does things differently: carbon-negative, high-value travel, no traffic lights, and a Gross National Happiness index written into the constitution. It is the Himalaya's best-kept secret and its most exclusive.",
      "We build private journeys through Paro, Thimphu and the Punakha valley — fortress dzongs, prayer-wheel villages and farmhouse hot-stone baths — crowned by the dawn climb to the Tiger's Nest, Bhutan's impossible cliff-side monastery.",
    ],
    meta: { duration: "4–12 days", bestTime: "Mar–May · Sep–Nov", style: "Private · visa arranged" },
    highlights: [
      { icon: "landmark", title: "Tiger's Nest", text: "Paro Taktsang, the monastery pinned to a 900 m cliff — the Himalaya's most iconic walk." },
      { icon: "shield", title: "Visa & SDF handled", text: "Bhutan's visa and Sustainable Development Fee arranged end to end by us." },
      { icon: "heart", title: "A kingdom of calm", text: "Limited visitors, pristine valleys and a culture intact in a way nowhere else is." },
      { icon: "utensils", title: "Farmhouse Bhutan", text: "Hot-stone baths, ema datshi with a farming family, archery with the locals." },
    ],
    experiences: [
      { title: "Dawn at the Tiger's Nest", text: "Climb through blue pine forest to reach Taktsang before the day-trippers, prayer flags snapping over the void." },
      { title: "Punakha Dzong in jacaranda", text: "The kingdom's most beautiful fortress, moored like a ship between two rivers." },
      { title: "Dochu La's 108 chortens", text: "Cross the pass where a hundred and eight stupas face the whole eastern Himalaya." },
      { title: "An evening of archery", text: "Bhutan's national sport, played with bamboo bows, whisky and outrageous trash-talk." },
    ],
    journey: [
      { label: "Day 1–2", title: "Paro & Thimphu", text: "Fly the spectacular approach into Paro, then the capital's dzong, weekend market and giant golden Buddha." },
      { label: "Day 3–4", title: "Over Dochu La", text: "Cross the chorten-crowned pass into subtropical Punakha — fortress, suspension bridge and river valley." },
      { label: "Day 5–6", title: "The Tiger's Nest", text: "Back to Paro for the dawn pilgrimage to Taktsang, then a farmhouse hot-stone bath to finish." },
      { label: "Day 7+", title: "Deeper in", text: "Extend east to Gangtey's crane valley or the hidden hot springs of Gasa — few ever do." },
    ],
    ctaNote: "Bhutan runs on limited daily visas — reserve your window early and we'll shape the journey around it.",
  },
  {
    slug: "helicopter-tours",
    name: "Helicopter Tours",
    kicker: "The Himalaya From Above",
    illo: "heli",
    lead: "Everest for breakfast, Annapurna by lunch — the world's greatest mountains in a single, seatbelted morning.",
    intro: [
      "Some mornings deserve a helicopter. Lift out of Kathmandu as the city wakes, follow the spine of the world past Gauri Shankar and Cho Oyu, and put down at Kala Patthar's shoulder with Everest's black pyramid filling the sky.",
      "Our heli journeys are private charters with mountain-rated pilots and oxygen aboard — from the classic Everest breakfast flight to Annapurna sanctuary landings, Langtang overflights, and heli-assisted trek pickups when you'd rather fly home than walk back.",
    ],
    meta: { duration: "Half-day – 3 days", bestTime: "Year-round · clear mornings", style: "Private charter" },
    highlights: [
      { icon: "heli", title: "Everest breakfast flight", text: "Kathmandu → Lukla → Kala Patthar landing → breakfast at Hotel Everest View." },
      { icon: "shield", title: "Mountain-rated crews", text: "High-altitude pilots, oxygen on board and generous weather margins on every charter." },
      { icon: "mountain", title: "Sanctuary landings", text: "Set down inside the Annapurna amphitheatre or beside Gokyo's turquoise lakes." },
      { icon: "map", title: "Heli-trek combinations", text: "Trek in, fly out — or reach roadless valleys in minutes instead of days." },
    ],
    experiences: [
      { title: "The Everest circuit", text: "An hour among 8,000 m giants: the Khumbu ice-fall, Lhotse's wall and a champagne toast at altitude." },
      { title: "Gokyo lakes landing", text: "Touch down beside glacial lakes of unreal blue, with Cho Oyu filling the northern horizon." },
      { title: "Annapurna sanctuary", text: "Land inside a ring of six-, seven- and eight-thousanders that took trekkers a week to reach." },
      { title: "Langtang overflight", text: "The valley of glaciers at rotor height — an untouristed masterpiece an hour from the capital." },
    ],
    journey: [
      { label: "06:30", title: "Lift off", text: "Wheels up from Kathmandu as the range catches first light — the whole city below in a minute." },
      { label: "07:30", title: "Among the giants", text: "Refuel at Lukla, then climb past Ama Dablam into the amphitheatre of the world's highest peaks." },
      { label: "08:15", title: "The landing", text: "Fifteen minutes at Kala Patthar's shoulder — Everest, Nuptse and the ice-fall close enough to touch." },
      { label: "09:30", title: "Breakfast & back", text: "Eggs and espresso on the terrace of Hotel Everest View, then home before the clouds build." },
    ],
    gallery: [
      { src: photos.himalayas, alt: "The Himalayan range from altitude" },
      { src: photos.demali, alt: "A summit ridge above the clouds" },
      { src: photos.baseCamp, alt: "Base camp beneath the peaks" },
      { src: photos.cook, alt: "Glaciated peaks from the air" },
    ],
    ctaNote: "Charters are private and weather-flexible — we hold a backup morning for every flight.",
  },
  {
    slug: "wildlife-safari",
    name: "Wildlife Safari",
    kicker: "Jungles of the Terai",
    illo: "rhino",
    lead: "One-horned rhinos at dawn, tiger tracks in the sand and river sunsets — Nepal's wild south, in comfort.",
    intro: [
      "Nepal isn't only mountains. Along its southern edge run the Terai jungles — Chitwan and Bardia National Parks — home to one-horned rhinoceros, Bengal tigers, gharial crocodiles, wild elephants and over five hundred bird species.",
      "We pair naturalist-led safaris with the Terai's finest lodges: dawn drives through sal forest and elephant grass, dugout canoes past basking crocodiles, and evenings of Tharu culture with the river turning gold behind you.",
    ],
    meta: { duration: "3–6 days", bestTime: "Oct–Apr", style: "Lodge-based · naturalist guided" },
    highlights: [
      { icon: "paw", title: "Big five of the Terai", text: "One-horned rhino, Bengal tiger, leopard, sloth bear and wild elephant." },
      { icon: "gem", title: "Luxury jungle lodges", text: "River-view suites, pool afternoons and candle-lit dinners at the forest edge." },
      { icon: "users", title: "Naturalist guides", text: "Trackers who read the jungle's morning newspaper — pugmarks, calls and alarm cries." },
      { icon: "map", title: "Chitwan or wild Bardia", text: "Classic and accessible, or remote and tiger-rich — we'll match the park to you." },
    ],
    experiences: [
      { title: "Dawn rhino drive", text: "Mist in the elephant grass, a mother and calf grazing thirty metres away — Chitwan's signature moment." },
      { title: "Canoe with crocodiles", text: "Drift silently down the Rapti past gharials and kingfishers as the jungle wakes." },
      { title: "On foot with a tracker", text: "A guided jungle walk — the safest thrill in Nepal — reading tiger pugmarks pressed fresh into the sand." },
      { title: "Tharu stick dance", text: "Firelight, drums and the indigenous culture of the Terai, hosted at your lodge." },
    ],
    journey: [
      { label: "Day 1", title: "To the Terai", text: "Fly or drive south to your river lodge — sunset canoe and briefing with your naturalist." },
      { label: "Day 2", title: "Deep jungle", text: "Dawn game drive for rhino and tiger, afternoon jungle walk and a riverside dinner." },
      { label: "Day 3", title: "River & village", text: "Canoe safari past crocodiles, elephant-grass hides for birding, Tharu culture by fire." },
      { label: "Day 4+", title: "Further wild", text: "Continue to remote Bardia for Nepal's best tiger odds, or connect to Lumbini's sacred gardens." },
    ],
    ctaNote: "Safaris pair beautifully with any trek — two days of jungle warmth after the high passes.",
  },
];

export const getTour = (slug: string) => tours.find((t) => t.slug === slug);
