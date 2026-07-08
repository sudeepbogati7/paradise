import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Reveal from "@/components/ui/Reveal";
import TreksExplorer from "@/components/sections/TreksExplorer";
import { MountainIcon } from "@/components/ui/icons";
import { getPeaks } from "@/lib/expeditions";

export const metadata: Metadata = {
  title: "All peaks — Paradise Adventure",
  description: "Guided 6,000 m and 7,000 m peaks in Nepal — from first summits to full expeditions.",
};

// Read the live DB on every request. ISR caching here risked serving a stale
// build-time snapshot (e.g. an empty list captured before the DB was seeded).
export const revalidate = 0;

export default async function MountaineeringIndexPage({
  searchParams,
}: {
  searchParams: Promise<{ band?: string }>;
}) {
  const { band } = await searchParams;
  // 7000m first, then 6000m — same order as before, now in one filterable grid
  const [peaks7000, peaks6000] = await Promise.all([getPeaks("7000m"), getPeaks("6000m")]);
  const peaks = [...peaks7000, ...peaks6000];

  return (
    <>
      <Navbar subpage />
      <main className="pt-20">
        <section className="bg-cream-deep py-16 sm:py-24">
          <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
            <Reveal variant="up">
              <p className="eyebrow mb-5 inline-flex items-center gap-2">
                <MountainIcon className="h-4 w-4 text-[#c5621a]" /> Explore our peaks
              </p>
              <h1 className="display text-5xl text-ink sm:text-7xl lg:text-8xl">
                Rope up
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">
                Guided trekking peaks and full expeditions — permits, crew and
                acclimatisation handled, from a first 6,000 m summit to a serious
                7,000 m objective.
              </p>
            </Reveal>

            <TreksExplorer treks={peaks} noun="peak" initialBand={band} />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
