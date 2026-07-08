import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { getAllTreks } from "@/lib/expeditions";
import TrekSlider, { type SliderTrek } from "./TrekSlider";

/**
 * Featured journeys — sliding cards of the signature treks (flagship &
 * featured first), on the warm cream surface.
 */
export default async function FeaturedTreks() {
  const all = await getAllTreks();
  const ordered = [
    ...all.filter((t) => t.flagship || t.featured),
    ...all.filter((t) => !t.flagship && !t.featured),
  ].slice(0, 8);

  const treks: SliderTrek[] = ordered.map((t) => ({
    slug: t.slug,
    name: t.name,
    region: t.region,
    days: t.days,
    altitude: t.altitude,
    grade: t.grade,
    price: t.price,
    image: t.image,
    tagline: t.tagline,
    kind: t.kind,
  }));

  return (
    <section id="featured-treks" className="paper py-24 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <Reveal variant="up">
            <p className="eyebrow eyebrow-lined text-coral-dark">
              Signature Journeys
            </p>
            <h2 className="display mt-4 max-w-2xl text-4xl text-ink sm:text-5xl">
              Treks curated for the{" "}
              <span className="display-accent">discerning few.</span>
            </h2>
          </Reveal>
          <Reveal variant="up" delay={0.1}>
            <Link
              href="/treks"
              className="group inline-flex items-center gap-2.5 rounded-full border border-ink/15 px-6 py-3 text-[0.72rem] font-extrabold uppercase tracking-[0.18em] text-ink transition-all duration-300 hover:border-coral hover:bg-coral hover:text-white"
            >
              View all journeys
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>

        <TrekSlider treks={treks} />
      </div>
    </section>
  );
}
