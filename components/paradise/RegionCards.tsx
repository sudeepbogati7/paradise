import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { regionCards } from "@/lib/paradise";

/**
 * Journey to the Himalayan Lands — a photo mosaic linking to Nepal, Bhutan and
 * Tibet collections (Nepal takes the wide hero tile, the kingdoms sit beside).
 */
export default function RegionCards() {
  return (
    <section id="regions" className="bg-white py-24 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
        <Reveal variant="up" className="mb-12 max-w-2xl">
          <p className="eyebrow eyebrow-lined text-coral-dark">Where We Travel</p>
          <h2 className="display mt-4 text-4xl text-ink sm:text-5xl">
            Journey to the{" "}
            <span className="display-accent">Himalayan lands.</span>
          </h2>
          <p className="mt-4 max-w-xl text-[0.95rem] leading-relaxed text-ink-soft">
            Three kingdoms of the high Himalaya — legendary Nepal, secretive
            Bhutan and the vast Tibetan plateau — each crafted end to end by our
            local teams.
          </p>
        </Reveal>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3 lg:grid-rows-2">
          {regionCards.map((r, i) => (
            <Reveal
              key={r.key}
              variant="up"
              delay={i * 0.08}
              className={
                r.span === "wide"
                  ? "md:col-span-2 lg:row-span-2"
                  : ""
              }
            >
              <Link
                href={r.href}
                className={`group relative block h-full min-h-[16rem] overflow-hidden rounded-2xl bg-dark-3 ${
                  r.span === "wide" ? "lg:min-h-[33rem]" : "lg:min-h-[16rem]"
                }`}
              >
                <Image
                  src={r.image}
                  alt={r.name}
                  fill
                  sizes={r.span === "wide" ? "(min-width:1024px) 33vw, 100vw" : "(min-width:1024px) 33vw, 100vw"}
                  className="object-cover transition-transform duration-[1.3s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-dark/25 to-dark/10" />
                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                  <h3 className="display text-3xl text-cream sm:text-4xl">
                    {r.name}
                  </h3>
                  <p className="mt-2 max-w-sm text-[0.88rem] leading-relaxed text-cream/70">
                    {r.blurb}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-2 text-[0.7rem] font-extrabold uppercase tracking-[0.18em] text-coral-bright">
                    Explore {r.name}
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
