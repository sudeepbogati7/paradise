import Reveal from "@/components/ui/Reveal";
import EdgeCarousel from "./EdgeCarousel";
import TrekCard from "./TrekCard";
import { luxuryTreks } from "@/lib/paradise";

/**
 * Popular Luxury Trek options — a carousel of our signature five-star journeys
 * (edge-carousel with side-end arrows + edge fade).
 */
export default function EBCOptions() {
  return (
    <section id="ebc-options" className="bg-cream py-24 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
        <Reveal variant="up" className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="display text-4xl text-ink sm:text-5xl">
            Popular Luxury Trek <span className="display-accent">options.</span>
          </h2>
          <p className="mt-4 text-[0.95rem] leading-relaxed text-ink-soft">
            Ways to walk the Himalaya in five-star comfort — compare the pace,
            comfort and length that suit you.
          </p>
        </Reveal>

        <EdgeCarousel ariaLabel="luxury treks" fade="cream" speed={45} fullWidth>
          {luxuryTreks.map((t, i) => (
            <TrekCard key={t.slug} card={t} luxury index={i} />
          ))}
        </EdgeCarousel>
      </div>
    </section>
  );
}
