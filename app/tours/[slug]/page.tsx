import type { Metadata } from "next";
import type { ComponentType } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Calendar, Clock, Gem, Sparkles } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Reveal from "@/components/ui/Reveal";
import {
  CompassIcon,
  FlagIcon,
  HeartIcon,
  MapPinIcon,
  MountainIcon,
  ShieldIcon,
  StarIcon,
  UsersIcon,
  UtensilsIcon,
} from "@/components/ui/icons";
import {
  CompassRose,
  DzongIllo,
  HeliIllo,
  LuxuryIllo,
  PagodaIllo,
  PotalaIllo,
  PrayerFlags,
  RhinoIllo,
  RidgeDivider,
  TopoBackdrop,
} from "@/components/paradise/illustrations";
import { getTour, tours } from "@/lib/tours";

export function generateStaticParams() {
  return tours.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tour = getTour(slug);
  if (!tour) return { title: "Tours — Paradise Adventure" };
  return { title: `${tour.name} — Paradise Adventure`, description: tour.lead };
}

const illos = {
  luxury: LuxuryIllo,
  pagoda: PagodaIllo,
  potala: PotalaIllo,
  dzong: DzongIllo,
  heli: HeliIllo,
  rhino: RhinoIllo,
};

type IconType = ComponentType<{ className?: string }>;

const hlIcons: Record<string, IconType> = {
  gem: Gem as IconType,
  users: UsersIcon,
  shield: ShieldIcon,
  mountain: MountainIcon,
  map: MapPinIcon,
  heart: HeartIcon,
  utensils: UtensilsIcon,
  landmark: FlagIcon,
  heli: CompassIcon,
  paw: StarIcon,
};

export default async function TourPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tour = getTour(slug);
  if (!tour) notFound();

  const Illo = illos[tour.illo];

  return (
    <>
      <Navbar overDark />
      <main>
        {/* ---- Illustration-led hero ---- */}
        <section className="relative overflow-hidden bg-dark pb-8 pt-40 text-cream sm:pb-12">
          <TopoBackdrop className="absolute inset-0 h-full w-full text-ice/20" />
          <div className="absolute inset-0 bg-[radial-gradient(80%_70%_at_50%_20%,transparent_25%,rgba(10,10,10,0.82)_100%)]" />
          <div className="relative mx-auto grid max-w-[1440px] items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr]">
            <Reveal variant="up">
              <p className="eyebrow eyebrow-lined text-coral-bright">
                {tour.kicker}
              </p>
              <h1 className="display mt-5 text-5xl sm:text-6xl lg:text-7xl">
                {tour.name.split(" ").slice(0, -1).join(" ")}{" "}
                <span className="display-accent">
                  {tour.name.split(" ").slice(-1)}
                </span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-cream/80">
                {tour.lead}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                {[
                  { Icon: Clock, label: tour.meta.duration },
                  { Icon: Calendar, label: tour.meta.bestTime },
                  { Icon: Sparkles, label: tour.meta.style },
                ].map(({ Icon, label }) => (
                  <span
                    key={label}
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-[0.72rem] font-bold tracking-wide text-cream/85"
                  >
                    <Icon className="h-3.5 w-3.5 text-coral-bright" />
                    {label}
                  </span>
                ))}
              </div>
              <div className="mt-10 flex flex-wrap gap-4">
                <Link
                  href="/#contact"
                  className="group inline-flex items-center gap-3 rounded-full bg-coral px-8 py-4 text-[0.75rem] font-extrabold uppercase tracking-[0.18em] text-white shadow-[0_14px_36px_var(--orange-glow)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-coral-dark"
                >
                  Design this journey
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/tours"
                  className="rounded-full border border-cream/30 px-8 py-4 text-[0.75rem] font-extrabold uppercase tracking-[0.18em] text-cream transition-colors duration-300 hover:bg-cream hover:text-ink"
                >
                  All tours
                </Link>
              </div>
            </Reveal>
            <Reveal variant="fade" delay={0.15}>
              <Illo className="mx-auto h-64 w-full max-w-lg text-ice-light/90 sm:h-80" />
            </Reveal>
          </div>
          <RidgeDivider className="relative mt-10 h-14 w-full text-cream/25" />
        </section>

        {/* ---- Intro + highlights ---- */}
        <section className="paper py-20 sm:py-28">
          <div className="mx-auto grid max-w-[1440px] gap-14 px-4 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
            <Reveal variant="up">
              <CompassRose className="h-16 w-16 text-ink/70" />
              <h2 className="display mt-6 text-3xl text-ink sm:text-4xl">
                The journey, <span className="display-accent">in essence.</span>
              </h2>
              <div className="mt-6 space-y-5">
                {tour.intro.map((p) => (
                  <p key={p.slice(0, 32)} className="leading-[1.9] text-ink-soft">
                    {p}
                  </p>
                ))}
              </div>
            </Reveal>
            <div className="grid content-start gap-4 sm:grid-cols-2">
              {tour.highlights.map((h, i) => {
                const Icon = hlIcons[h.icon] ?? StarIcon;
                return (
                  <Reveal key={h.title} variant="up" delay={0.08 + (i % 4) * 0.07}>
                    <div className="h-full rounded-2xl border border-line bg-white p-6 transition-all duration-400 hover:-translate-y-1 hover:border-coral/40 hover:shadow-[0_18px_44px_rgba(240,123,29,0.1)]">
                      <span className="grid h-11 w-11 place-items-center rounded-xl bg-coral/10 text-coral-dark">
                        <Icon className="h-5 w-5" />
                      </span>
                      <h3 className="display mt-4 text-lg text-ink">{h.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                        {h.text}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* ---- Signature experiences ---- */}
        <section className="bg-white py-20 sm:py-28">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
            <Reveal variant="up">
              <p className="eyebrow eyebrow-lined text-coral-dark">
                Signature Experiences
              </p>
              <h2 className="display mt-4 max-w-2xl text-3xl text-ink sm:text-5xl">
                Moments we <span className="display-accent">design for.</span>
              </h2>
            </Reveal>
            <div className="mt-12 grid gap-x-12 gap-y-10 md:grid-cols-2">
              {tour.experiences.map((e, i) => (
                <Reveal key={e.title} variant="up" delay={(i % 2) * 0.08}>
                  <div className="flex gap-6 border-t border-line pt-8">
                    <span className="display-accent shrink-0 text-4xl">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="display text-xl text-ink sm:text-2xl">
                        {e.title}
                      </h3>
                      <p className="mt-2.5 max-w-lg text-[0.95rem] leading-[1.85] text-ink-soft">
                        {e.text}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ---- Journey timeline ---- */}
        <section className="relative overflow-hidden bg-dark py-20 text-cream sm:py-28">
          <div className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[60rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(184,201,216,0.08),transparent)]" />
          <div className="relative mx-auto max-w-[1100px] px-4 sm:px-6">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <Reveal variant="up">
                <p className="eyebrow eyebrow-lined text-coral-bright">
                  How It Unfolds
                </p>
                <h2 className="display mt-4 text-3xl sm:text-5xl">
                  A journey in <span className="display-accent">movements.</span>
                </h2>
              </Reveal>
              <Reveal variant="fade" delay={0.1}>
                <PrayerFlags className="h-14 w-56 text-cream/60" />
              </Reveal>
            </div>

            <div className="relative mt-14 space-y-0 border-l border-dashed border-cream/25 pl-8 sm:pl-12">
              {tour.journey.map((s, i) => (
                <Reveal key={s.title} variant="up" delay={i * 0.08}>
                  <div className="relative pb-12 last:pb-0">
                    <span className="absolute -left-8 top-1 grid h-4 w-4 -translate-x-1/2 place-items-center sm:-left-12">
                      <span className="h-3.5 w-3.5 rounded-full border-2 border-coral bg-dark" />
                    </span>
                    <span className="rounded-full bg-coral/15 px-3.5 py-1 text-[0.66rem] font-extrabold uppercase tracking-[0.18em] text-coral-bright">
                      {s.label}
                    </span>
                    <h3 className="display mt-3 text-2xl text-cream">{s.title}</h3>
                    <p className="mt-2 max-w-2xl leading-relaxed text-cream/65">
                      {s.text}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ---- Photo band (only where our library fits) ---- */}
        {tour.gallery && (
          <section className="paper py-20 sm:py-24">
            <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
              <Reveal variant="up">
                <p className="eyebrow eyebrow-lined text-coral-dark">
                  From The Field
                </p>
              </Reveal>
              <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
                {tour.gallery.map((g, i) => (
                  <Reveal key={g.src} variant="up" delay={(i % 4) * 0.07}>
                    <figure
                      className={`group relative overflow-hidden rounded-2xl ${
                        i % 2 === 0 ? "aspect-[3/4]" : "aspect-square lg:mt-10"
                      }`}
                    >
                      <Image
                        src={g.src}
                        alt={g.alt}
                        fill
                        sizes="(min-width: 1024px) 24vw, 45vw"
                        className="object-cover transition-transform duration-[1.3s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
                      />
                    </figure>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ---- CTA ---- */}
        <section className="relative overflow-hidden bg-dark-2 py-20 text-cream sm:py-24">
          <RidgeDivider className="absolute inset-x-0 top-0 h-12 w-full rotate-180 text-cream/15" />
          <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
            <Reveal variant="up">
              <h2 className="display text-3xl sm:text-5xl">
                Ready when <span className="display-accent">you are.</span>
              </h2>
              <p className="mx-auto mt-5 max-w-xl leading-relaxed text-cream/70">
                {tour.ctaNote}
              </p>
              <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
                <Link
                  href="/#contact"
                  className="group inline-flex items-center gap-3 rounded-full bg-coral px-9 py-4 text-[0.75rem] font-extrabold uppercase tracking-[0.18em] text-white shadow-[0_14px_36px_var(--orange-glow)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-coral-dark"
                >
                  Start the conversation
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/tours"
                  className="rounded-full border border-cream/30 px-9 py-4 text-[0.75rem] font-extrabold uppercase tracking-[0.18em] text-cream transition-colors duration-300 hover:bg-cream hover:text-ink"
                >
                  Explore other tours
                </Link>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
