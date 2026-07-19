import Reveal from "@/components/ui/Reveal";
import EdgeCarousel from "./EdgeCarousel";
import TrekCard, { type TrekCardData } from "./TrekCard";
import { getAllTreks } from "@/lib/expeditions";

/**
 * Best Sellers — our best-loved journeys in a simple looping card carousel
 * (no tabs). Arrows sit at the two ends with a soft edge fade.
 */
export default async function BestSellers() {
  const all = await getAllTreks();
  if (all.length === 0) return null;

  // Feature flagship/featured first, then fill with the rest.
  const ordered = [
    ...all.filter((t) => t.flagship || t.featured),
    ...all.filter((t) => !(t.flagship || t.featured)),
  ];

  const cards: TrekCardData[] = ordered.map((t) => ({
    slug: t.slug,
    href: `/treks/${t.slug}`,
    name: t.name,
    region: t.region,
    days: t.days,
    altitude: t.altitude,
    grade: t.grade,
    price: t.price,
    image: t.image,
    tagline: t.tagline,
  }));

  return (
    <section id="best-sellers" className="bg-cream py-20 sm:py-24">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
        <Reveal variant="up" className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="display text-4xl text-ink sm:text-5xl">
            Our best-loved <span className="display-accent">adventures.</span>
          </h2>
          <p className="mt-4 text-[0.95rem] leading-relaxed text-ink-soft">
            Hand-picked journeys our travellers return for — from the classic
            trails to the roadless, restricted corners of the Himalaya.
          </p>
        </Reveal>

        <EdgeCarousel ariaLabel="journeys" fade="cream" speed={45} fullWidth>
          {cards.map((c, i) => (
            <TrekCard key={c.slug} card={c} index={i} />
          ))}
        </EdgeCarousel>
      </div>
    </section>
  );
}
