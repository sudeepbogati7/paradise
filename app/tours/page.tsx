import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Reveal from "@/components/ui/Reveal";
import {
  DzongIllo,
  HeliIllo,
  LuxuryIllo,
  PagodaIllo,
  PotalaIllo,
  RhinoIllo,
  RidgeDivider,
  TopoBackdrop,
} from "@/components/paradise/illustrations";
import { tours } from "@/lib/tours";

export const metadata: Metadata = {
  title: "Tours — Paradise Adventure",
  description:
    "Beyond the trail: luxury travel, cultural tours, Tibet, Bhutan, helicopter charters and Terai wildlife safaris — private journeys crafted by Paradise Adventure.",
};

const illos = {
  luxury: LuxuryIllo,
  pagoda: PagodaIllo,
  potala: PotalaIllo,
  dzong: DzongIllo,
  heli: HeliIllo,
  rhino: RhinoIllo,
};

export default function ToursPage() {
  return (
    <>
      <Navbar overDark />
      <main>
        {/* Hero */}
        <section className="relative overflow-hidden bg-dark pb-10 pt-44 text-cream sm:pb-14">
          <TopoBackdrop className="absolute inset-0 h-full w-full text-ice/20" />
          <div className="absolute inset-0 bg-[radial-gradient(80%_70%_at_50%_20%,transparent_30%,rgba(10,10,10,0.8)_100%)]" />
          <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6">
            <Reveal variant="up">
              <p className="eyebrow eyebrow-lined text-coral-bright">
                Beyond The Trail
              </p>
              <h1 className="display mt-5 max-w-3xl text-5xl sm:text-7xl">
                Journeys for every kind of{" "}
                <span className="display-accent">wonder.</span>
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-cream/75">
                Not every Himalayan dream involves a trail. Private luxury
                travel, living heritage, the Tibetan plateau, the kingdom of
                Bhutan, helicopters among the giants and tigers in the Terai —
                each crafted with the same Paradise care.
              </p>
            </Reveal>
          </div>
          <RidgeDivider className="absolute inset-x-0 bottom-0 h-16 w-full text-cream/25" />
        </section>

        {/* Tour cards */}
        <section className="paper py-20 sm:py-24">
          <div className="mx-auto grid max-w-[1440px] gap-6 px-4 sm:px-6 md:grid-cols-2 xl:grid-cols-3">
            {tours.map((t, i) => {
              const Illo = illos[t.illo];
              return (
                <Reveal key={t.slug} variant="up" delay={(i % 3) * 0.08}>
                  <Link
                    href={`/tours/${t.slug}`}
                    className="group flex h-full flex-col rounded-2xl border border-line bg-white p-8 transition-all duration-500 hover:-translate-y-1.5 hover:border-coral/40 hover:shadow-[0_28px_60px_rgba(240,123,29,0.12)]"
                  >
                    <Illo className="h-44 w-full text-ink transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]" />
                    <p className="mt-6 text-[0.64rem] font-extrabold uppercase tracking-[0.22em] text-coral-dark">
                      {t.kicker}
                    </p>
                    <h2 className="display mt-2 text-2xl text-ink transition-colors duration-300 group-hover:text-coral-dark">
                      {t.name}
                    </h2>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-soft">
                      {t.lead}
                    </p>
                    <div className="mt-6 flex items-center justify-between border-t border-line pt-5">
                      <span className="inline-flex items-center gap-1.5 text-[0.72rem] font-bold text-muted">
                        <Clock className="h-3.5 w-3.5 text-coral" /> {t.meta.duration}
                      </span>
                      <span className="inline-flex items-center gap-2 text-[0.68rem] font-extrabold uppercase tracking-[0.18em] text-ink transition-colors duration-300 group-hover:text-coral-dark">
                        Explore
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
