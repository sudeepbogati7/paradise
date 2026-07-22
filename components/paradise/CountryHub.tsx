import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { CompassIcon, PeakIcon } from "@/components/ui/icons";
import { DzongIllo, HeliIllo, LuxuryIllo, PotalaIllo } from "@/components/paradise/illustrations";
import type { Country } from "@/lib/countries";

const hubIcons: Record<string, (p: { className?: string }) => React.ReactElement> = {
  peak: PeakIcon,
  compass: CompassIcon,
  gem: LuxuryIllo,
  heli: HeliIllo,
  dzong: DzongIllo,
  potala: PotalaIllo,
};

/**
 * Country hub — the landing page for Nepal / Bhutan / Tibet. Hero, intro +
 * facts, "what you can do" highlight tiles, then a section per category with a
 * short overview, preview cards and a link to the dedicated page.
 */
export default function CountryHub({ country: c }: { country: Country }) {
  return (
    <main className="bg-cream">
      {/* ---- Hero ---- */}
      <section className="relative isolate flex min-h-[70vh] items-end overflow-hidden bg-dark text-cream">
        <Image src={c.hero} alt={c.name} fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/45 to-dark/30" />
        <div className="relative mx-auto w-full max-w-[1440px] px-4 pb-16 pt-32 sm:px-6 sm:pb-20">
          <Reveal variant="up">
            <p className="text-[0.72rem] font-extrabold uppercase tracking-[0.2em] text-coral-bright">
              {c.kicker}
            </p>
            <h1 className="display mt-3 text-5xl leading-[1.04] text-cream sm:text-7xl">
              {c.name}
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-cream/85">{c.lead}</p>
          </Reveal>
        </div>
      </section>

      {/* ---- Intro + facts ---- */}
      <section className="mx-auto max-w-[1440px] px-4 py-20 sm:px-6 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
          <Reveal variant="up">
            <p className="eyebrow eyebrow-shine text-coral-dark">Why {c.name}</p>
            <div className="mt-5 space-y-5">
              {c.intro.map((p, i) => (
                <p key={i} className="text-[0.98rem] leading-[1.85] text-ink-soft">{p}</p>
              ))}
            </div>
          </Reveal>
          <Reveal variant="up" delay={0.1}>
            <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line">
              {c.facts.map((f) => (
                <div key={f.label} className="bg-white p-6">
                  <p className="text-[0.62rem] font-bold uppercase tracking-[0.16em] text-muted">
                    {f.label}
                  </p>
                  <p className="display mt-1 text-xl text-ink">{f.value}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        {/* highlight tiles */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {c.highlights.map((h, i) => {
            const Icon = hubIcons[h.icon] ?? PeakIcon;
            return (
              <Reveal key={h.title} variant="up" delay={Math.min(i * 0.06, 0.24)}>
                <div className="h-full rounded-2xl border border-line bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-coral/40 hover:shadow-[0_24px_50px_-40px_rgba(20,20,20,0.5)]">
                  <span className="text-coral-dark">
                    <Icon className="h-10 w-10" />
                  </span>
                  <h3 className="display mt-4 text-lg text-ink">{h.title}</h3>
                  <p className="mt-2 text-[0.86rem] leading-relaxed text-ink-soft">{h.text}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* ---- Category sections ---- */}
      {c.categories.map((cat, ci) => (
        <section
          key={cat.key}
          className={ci % 2 === 0 ? "border-y border-line bg-cream-deep py-16 sm:py-20" : "py-16 sm:py-20"}
        >
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
            <Reveal variant="up" className="flex flex-wrap items-end justify-between gap-6">
              <div className="max-w-2xl">
                <h2 className="display text-3xl text-ink sm:text-4xl">{cat.title}</h2>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-soft">{cat.lead}</p>
              </div>
              <Link
                href={cat.href}
                className="group inline-flex items-center gap-2.5 rounded-full border border-ink/15 px-6 py-3 text-[0.72rem] font-extrabold uppercase tracking-[0.16em] text-ink transition-all duration-300 hover:border-coral hover:bg-coral hover:text-white"
              >
                {cat.ctaLabel}
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </Reveal>

            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {cat.cards.map((card, i) => (
                <Reveal key={card.name} variant="up" delay={Math.min(i * 0.05, 0.2)}>
                  <Link
                    href={card.href}
                    className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white transition-all duration-300 hover:-translate-y-1 hover:border-coral/40 hover:shadow-[0_30px_60px_-40px_rgba(20,20,20,0.55)]"
                  >
                    <div className="relative aspect-[16/11] overflow-hidden">
                      <Image
                        src={card.image}
                        alt={card.name}
                        fill
                        sizes="(min-width:1024px) 30vw, 90vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <p className="text-[0.66rem] font-bold uppercase tracking-[0.14em] text-muted">
                        {card.meta}
                      </p>
                      <h3 className="display mt-1.5 text-xl leading-snug text-ink transition-colors group-hover:text-coral-dark">
                        {card.name}
                      </h3>
                      <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-[0.7rem] font-extrabold uppercase tracking-[0.16em] text-coral-dark">
                        View
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* ---- CTA band ---- */}
      <section className="relative overflow-hidden bg-dark py-20 text-cream sm:py-24">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-70"
          style={{ background: "radial-gradient(60% 80% at 50% 0%, rgba(240,123,29,0.28), transparent 60%)" }}
        />
        <div className="relative mx-auto max-w-2xl px-4 text-center sm:px-6">
          <h2 className="display text-3xl text-cream sm:text-4xl">
            Plan your <span className="display-accent">{c.name}</span> journey.
          </h2>
          <p className="mt-4 leading-relaxed text-cream/70">
            Tell us what you dream of — we&apos;ll shape a private itinerary and handle every permit,
            flight and detail from Kathmandu onward.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-coral px-8 py-4 text-[0.74rem] font-extrabold uppercase tracking-[0.16em] text-ink transition-colors hover:bg-coral-bright"
            >
              Start planning
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/#best-of-bhutan"
              className="inline-flex items-center gap-2 rounded-full border border-cream/25 px-8 py-4 text-[0.74rem] font-extrabold uppercase tracking-[0.16em] text-cream transition-colors hover:border-coral-bright hover:text-coral-bright"
            >
              Browse trips
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
