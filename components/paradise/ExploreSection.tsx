import Reveal from "@/components/ui/Reveal";
import { photos } from "@/lib/data";
import ExploreWheel, { type WheelItem } from "./ExploreWheel";

/**
 * Choose your Himalaya — an interactive OptionWheel of the ways to travel with
 * us, each opening a full clean detail panel (image, description, highlights and
 * links) aside. Data mirrors the Nepal nav categories (real pages, no repeats).
 */
const ITEMS: WheelItem[] = [
  {
    label: "Trekking in Nepal",
    tagline: "Legendary trails, luxury lodges",
    description:
      "Everest, Annapurna, Manaslu and the roadless corners beyond — walked at your pace and returned each night to the warmest lodges on the mountain.",
    highlights: ["10+ classic & restricted routes", "Certified local guides", "Rescue-insured departures"],
    image: photos.walking,
    href: "/treks",
    ctaLabel: "Browse all treks",
  },
  {
    label: "Luxury Treks",
    tagline: "The great trails, five-star comfort",
    description:
      "The same iconic summits and passes, softened by boutique lodges, private chefs and optional heli-legs so you spend your energy on the view, not the grind.",
    highlights: ["Boutique & heli-assisted lodges", "Private itineraries", "Optional scenic flights"],
    image: photos.accommodation,
    href: "/journeys/luxury-treks",
    ctaLabel: "See luxury treks",
  },
  {
    label: "Cultural Tour & Sightseeing",
    tagline: "UNESCO heritage journeys",
    description:
      "Temples, durbar squares and living traditions across the Kathmandu valley and beyond — unhurried days with guides who know the stories behind the stone.",
    highlights: ["7 UNESCO world-heritage sites", "Expert cultural guides", "Small-group pacing"],
    image: photos.nepal,
    href: "/tours/cultural-tours",
    ctaLabel: "Explore cultural tours",
  },
  {
    label: "Luxury Tours",
    tagline: "Private, tailor-made escapes",
    description:
      "Tailor-made journeys stitched to you — heritage hotels, private transfers and a concierge on call from the moment you land to the moment you leave.",
    highlights: ["Fully bespoke itineraries", "Heritage & 5-star stays", "Private guide & driver"],
    image: photos.himalayas,
    href: "/tours/luxury-travel",
    ctaLabel: "Design a luxury tour",
  },
  {
    label: "Day Trips",
    tagline: "The Himalaya in a single day",
    description:
      "Short on time? Sunrise over Everest, a mountain flight, or a day-hike into the foothills — the big Himalayan moments, back before dinner.",
    highlights: ["Everest scenic flights", "Guided day hikes", "Sunrise viewpoints"],
    image: photos.khumbu,
    href: "/journeys/day-trips",
    ctaLabel: "View day trips",
  },
  {
    label: "Multi Country Tours",
    tagline: "Nepal · Tibet · Bhutan",
    description:
      "Cross the roof of the world in one journey — the trails of Nepal, the plateau of Tibet and the kingdom of Bhutan, seamlessly linked by our teams on the ground.",
    highlights: ["Three Himalayan nations", "All permits handled", "Seamless border logistics"],
    image: photos.demali,
    href: "/journeys/multi-country",
    ctaLabel: "See combined journeys",
  },
  {
    label: "Extend Your Trip",
    tagline: "Jungle, river & lakeside add-ons",
    description:
      "Round off the mountains with a jungle safari in Chitwan, rafting on a Himalayan river, or slow lakeside days in Pokhara — add a few nights, add another world.",
    highlights: ["Chitwan jungle safari", "White-water rafting", "Pokhara lakeside stays"],
    image: photos.snowedIn,
    href: "/journeys/extend-your-trip",
    ctaLabel: "Add an extension",
  },
];

export default function ExploreSection() {
  return (
    <section id="explore" className="relative overflow-hidden bg-dark py-24 text-cream sm:py-28">
      {/* Warm glow washing in from the left, beside the wheel. */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-40 top-1/2 h-[42rem] w-[42rem] -translate-y-1/2 rounded-full opacity-70 blur-[120px]"
        style={{
          background:
            "radial-gradient(circle, rgba(240,123,29,0.5) 0%, rgba(240,123,29,0.18) 38%, transparent 70%)",
        }}
      />
      {/* faint topo-like vignette so the dark isn't flat */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          background:
            "radial-gradient(120% 80% at 15% 50%, rgba(255,154,69,0.08), transparent 55%)",
        }}
      />

      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6">
        <Reveal variant="up" className="mx-auto mb-14 max-w-2xl text-center">
          <p className="eyebrow eyebrow-shine flex justify-center text-coral-bright">
            Find your journey
          </p>
          <h2 className="display mt-3 text-4xl text-cream sm:text-5xl">
            Choose your <span className="display-accent">Himalaya.</span>
          </h2>
          <p className="mt-4 text-[0.95rem] leading-relaxed text-cream/70">
            Spin the wheel through every way to travel with us — each opens in
            full beside it, with the trips, guides and links to start planning.
          </p>
        </Reveal>

        <Reveal variant="up" delay={0.1}>
          <ExploreWheel items={ITEMS} />
        </Reveal>
      </div>
    </section>
  );
}
