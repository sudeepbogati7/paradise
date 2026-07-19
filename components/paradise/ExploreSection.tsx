import Reveal from "@/components/ui/Reveal";
import { activities } from "@/lib/paradise";
import ExploreWheel, { type WheelItem } from "./ExploreWheel";

/**
 * Choose your Himalaya — an interactive OptionWheel of the ways to travel with
 * us, each with its photo and description aside. Data mirrors the Nepal nav
 * categories (real pages, no repeats).
 */
export default function ExploreSection() {
  const items: WheelItem[] = activities.map((a) => ({
    label: a.name,
    note: a.note,
    href: a.href,
    image: a.image,
  }));

  return (
    <section id="explore" className="bg-cream-deep py-24 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
        <Reveal variant="up" className="mx-auto mb-14 max-w-2xl text-center">
          <p className="eyebrow eyebrow-shine flex justify-center text-coral-dark">
            Find your journey
          </p>
          <h2 className="display mt-3 text-4xl text-ink sm:text-5xl">
            Choose your <span className="display-accent">Himalaya.</span>
          </h2>
          <p className="mt-4 text-[0.95rem] leading-relaxed text-ink-soft">
            Spin the wheel through every way to travel with us — the panel beside
            it opens each experience in full.
          </p>
        </Reveal>

        <Reveal variant="up" delay={0.1}>
          <ExploreWheel items={items} />
        </Reveal>
      </div>
    </section>
  );
}
