import type { Metadata } from "next";
import Image from "next/image";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Reveal from "@/components/ui/Reveal";
import MountaineeringGuide from "@/components/sections/MountaineeringGuide";
import { MountainIcon } from "@/components/ui/icons";
import { photos } from "@/lib/data";

export const metadata: Metadata = {
  title: "Mountaineering guide — Paradise Adventure",
  description:
    "A complete expedition planning guide — choosing the right peak, a 12-month timeline, training, acclimatisation science and everything we handle for you.",
};

/** Headline stats shown in the hero, mirroring the reference planning guide. */
const heroStats = [
  { value: "10+", label: "Years guiding" },
  { value: "500+", label: "Summits supported" },
  { value: "1:1", label: "On summit day" },
  { value: "98%", label: "Return-safe record" },
];

export default function MountaineeringGuidePage() {
  return (
    <>
      <Navbar subpage />
      <main className="pt-20">
        {/* hero */}
        <section className="relative flex min-h-[70vh] items-end overflow-hidden bg-ink">
          <Image
            src={photos.demali}
            alt="A summit ridge in the high Himalaya"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-t from-ink via-ink/55 to-ink/25" />
          <div className="relative mx-auto w-full max-w-[1200px] px-5 pb-12 sm:px-8 sm:pb-16">
            <Reveal variant="up">
              <p className="eyebrow mb-5 inline-flex items-center gap-2 text-cream/70">
                <MountainIcon className="h-4 w-4 text-[#c5621a]" /> Expedition planning guide
              </p>
              <h1 className="display max-w-4xl text-4xl leading-[0.98] text-cream sm:text-6xl lg:text-7xl">
                From first summit to full expedition
              </h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-cream/85 sm:text-lg">
                Everything it takes to climb with us — choosing the right peak,
                the months of preparation, the science of going high, and the
                logistics we quietly take off your plate.
              </p>

              {/* stats strip */}
              <div className="mt-9 grid max-w-2xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/15 bg-white/10 sm:grid-cols-4">
                {heroStats.map((s) => (
                  <div key={s.label} className="bg-ink/60 px-5 py-4 backdrop-blur-sm">
                    <p className="display text-2xl text-cream sm:text-3xl">{s.value}</p>
                    <p className="mt-0.5 text-[0.72rem] font-medium uppercase tracking-[0.1em] text-cream/60">
                      {s.label}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* interactive planning guide */}
        <MountaineeringGuide />
      </main>
      <Footer />
    </>
  );
}
