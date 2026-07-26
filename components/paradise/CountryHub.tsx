import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import CompareProvider from "@/components/compare/CompareProvider";
import CompareButton from "@/components/compare/CompareButton";
import { CompassIcon, PeakIcon } from "@/components/ui/icons";
import { DzongIllo, HeliIllo, LuxuryIllo, PotalaIllo } from "@/components/paradise/illustrations";
import type { CompareItem } from "@/lib/compare";
import type { Country, HubCard, HubCategory } from "@/lib/countries";

const hubIcons: Record<string, (p: { className?: string }) => React.ReactElement> = {
  peak: PeakIcon,
  compass: CompassIcon,
  gem: LuxuryIllo,
  heli: HeliIllo,
  dzong: DzongIllo,
  potala: PotalaIllo,
};

function countryCardToCompareItem(
  country: Country,
  category: HubCategory,
  card: HubCard,
): CompareItem {
  const [duration] = card.meta.split("·").map((part) => part.trim());
  return {
    id: `${country.slug}:${category.key}:${card.name}`,
    name: card.name,
    href: card.href,
    image: card.image,
    category: `${country.name} · ${category.title}`,
    region: country.name,
    duration,
    summary: category.lead,
    features: [
      ...country.highlights.map((highlight) => highlight.text),
      "Private guide and tailored daily pacing",
      "Permits and in-country logistics arranged",
    ].slice(0, 6),
  };
}

/**
 * Country hub — the landing page for Nepal / Bhutan / Tibet. Hero, intro +
 * facts, "what you can do" highlight tiles, then a section per category with a
 * short overview, preview cards and a link to the dedicated page.
 */
export default function CountryHub({ country: c }: { country: Country }) {
  return (
    <CompareProvider label={`${c.name} journeys`}>
    <main className="bg-cream">
      {/* ---- Hero ---- */}
      <section className="relative isolate flex min-h-[70vh] items-end overflow-hidden bg-dark text-cream">
        <Image
          src={c.hero}
          alt={c.name}
          fill
          loading="eager"
          sizes="100vw"
          className="object-cover"
        />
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

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-12">
              {cat.cards.map((card, i) => {
                const isLarge = i === 0 || i === 3;
                const spanClass = isLarge ? "lg:col-span-8" : "lg:col-span-4";
                
                return (
                  <Reveal key={card.name} variant="up" delay={Math.min(i * 0.05, 0.2)} className={`relative h-[420px] sm:h-[480px] lg:h-[520px] ${spanClass}`}>
                    <Link
                      href={card.href}
                      className="group relative flex h-full w-full flex-col justify-end overflow-hidden rounded-2xl transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl"
                    >
                      <div className="absolute inset-0 z-0 bg-ink">
                        <Image
                          src={card.image}
                          alt={card.name}
                          fill
                          sizes={isLarge ? "(min-width:1024px) 66vw, 100vw" : "(min-width:1024px) 33vw, 50vw"}
                          className="object-cover transition-transform duration-1000 ease-out-expo group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-linear-to-t from-ink/95 via-ink/25 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-100" />
                      </div>
                      
                      <div className="relative z-10 flex flex-col p-6 sm:p-8">
                        <p className="text-[0.68rem] font-extrabold uppercase tracking-[0.16em] text-cream/70">
                          {card.meta}
                        </p>
                        <h3 className="display mt-2 text-2xl leading-tight text-white sm:text-3xl">
                          {card.name}
                        </h3>
                        <div className="mt-5 inline-flex items-center gap-2 overflow-hidden">
                          <span className="text-[0.66rem] font-extrabold uppercase tracking-[0.18em] text-coral-bright transition-colors group-hover:text-coral">
                            Explore Journey
                          </span>
                          <ArrowRight className="h-4 w-4 text-coral-bright transition-all duration-500 ease-out-expo group-hover:translate-x-2 group-hover:text-coral" />
                        </div>
                      </div>
                    </Link>
                    
                    <CompareButton
                      item={countryCardToCompareItem(c, cat, card)}
                      className="absolute right-4 top-4 z-20"
                    />
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>
      ))}

    </main>
    </CompareProvider>
  );
}
