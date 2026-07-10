"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Clock,
  Flame,
  Gauge,
  Landmark,
  MapPin,
  Mountain,
  MountainSnow,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";
import Reveal from "@/components/ui/Reveal";

export type BestSellerCard = {
  slug: string;
  href: string;
  name: string;
  region: string;
  days: string;
  altitude: string;
  grade: string;
  price: string;
  image: string;
  tagline: string;
};

type Bucket = { key: string; label: string; icon: string; cards: BestSellerCard[] };

const lucideTabIcons: Record<string, LucideIcon> = {
  flame: Flame,
  mountain: Mountain,
  landmark: Landmark,
  "mountain-snow": MountainSnow,
};

/** Tab icon — a /public image (filtered to match text colour) or a lucide icon. */
function TabIcon({ icon, active }: { icon: string; active: boolean }) {
  if (icon.startsWith("/")) {
    // Black-ish source art → tint to coral when active, muted grey otherwise.
    const filter = active
      ? "brightness(0) saturate(100%) invert(58%) sepia(64%) saturate(1000%) hue-rotate(340deg) brightness(101%) contrast(96%)"
      : "brightness(0) saturate(100%) invert(45%)";
    return (
      <Image
        src={icon}
        alt=""
        width={20}
        height={20}
        aria-hidden
        className="h-4.5 w-4.5 object-contain transition-[filter] duration-300"
        style={{ filter }}
      />
    );
  }
  const Icon = lucideTabIcons[icon] ?? Flame;
  return (
    <Icon
      className={`h-4.5 w-4.5 transition-colors duration-300 ${
        active ? "text-coral" : "text-muted group-hover:text-coral-dark"
      }`}
    />
  );
}

/**
 * Best-seller tab switcher — a professional icon+label underline tab bar over a
 * single-row, arrow-controlled card carousel (snap scrolling; prev/next nudge).
 */
export default function BestSellersTabs({ buckets }: { buckets: Bucket[] }) {
  const [active, setActive] = useState(buckets[0]?.key ?? "");
  const bucket = buckets.find((b) => b.key === active) ?? buckets[0];

  const trackRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  // Arrows only appear when the cards actually overflow the row (i.e. exceed
  // the columns that fit on screen) — hidden when everything already fits.
  const [overflowing, setOverflowing] = useState(false);

  const measure = () => {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setOverflowing(max > 8);
    setCanPrev(el.scrollLeft > 8);
    setCanNext(el.scrollLeft < max - 8);
  };

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    measure();
    el.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      el.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
    };
  }, []);

  // Reset scroll to the start whenever the tab changes.
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollTo({ left: 0, behavior: "auto" });
    // re-measure after the new cards render
    requestAnimationFrame(measure);
  }, [active]);

  const nudge = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-bs-card]");
    const step = card ? card.offsetWidth + 24 : 380;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <section id="best-sellers" className="bg-cream py-20 sm:py-24">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
        <Reveal variant="up" className="mx-auto max-w-2xl text-center">
          <p className="eyebrow eyebrow-lined justify-center text-coral-dark flex">
            Handpicked Journeys
          </p>
          <h2 className="display mt-4 text-4xl text-ink sm:text-5xl">
            Our best-loved <span className="display-accent">adventures.</span>
          </h2>
        </Reveal>

        {/* Tab bar — icon + label with an underline on the active tab */}
        <div className="mt-10 border-b border-line">
          <div className="scrollbar-none -mb-px flex items-center justify-start gap-1 overflow-x-auto sm:justify-center">
            {buckets.map((b) => {
              const on = b.key === active;
              return (
                <button
                  key={b.key}
                  type="button"
                  onClick={() => setActive(b.key)}
                  className={`group relative inline-flex shrink-0 items-center gap-2.5 border-b-2 px-4 py-4 text-[0.82rem] font-bold tracking-wide transition-colors duration-300 sm:px-6 ${
                    on ? "border-coral text-ink" : "border-transparent text-muted hover:text-ink"
                  }`}
                >
                  <TabIcon icon={b.icon} active={on} />
                  {b.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Collection count */}
        <p className="mt-8 text-center text-[0.82rem] font-semibold text-muted">
          <span className="font-extrabold text-ink">{bucket?.cards.length ?? 0}</span>{" "}
          journeys in this collection
        </p>

        {/* Single-row card carousel */}
        <div
          key={active}
          ref={trackRef}
          className="scrollbar-none -mx-4 mt-6 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth px-4 pb-4 sm:-mx-6 sm:px-6"
        >
          {bucket?.cards.map((c, i) => (
            <Reveal
              key={c.slug}
              variant="up"
              delay={Math.min(i * 0.05, 0.25)}
              className="w-[85vw] shrink-0 snap-start sm:w-[22rem]"
            >
              <Link
                href={c.href}
                data-bs-card
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white transition-all duration-400 hover:-translate-y-1.5 hover:border-coral/40 hover:shadow-[0_24px_54px_rgba(10,10,10,0.1)]"
              >
                <div className="relative h-56 overflow-hidden">
                  <Image
                    src={c.image}
                    alt={c.name}
                    fill
                    sizes="(min-width:640px) 22rem, 85vw"
                    className="object-cover transition-transform duration-[1.1s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.08]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark/55 via-transparent to-transparent" />
                  <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-cream/95 px-3 py-1 text-[0.62rem] font-extrabold uppercase tracking-[0.14em] text-ink shadow">
                    <Clock className="h-3 w-3 text-coral" /> {c.days}
                  </span>
                  <span className="absolute right-4 top-4 rounded-full bg-coral px-3.5 py-1 text-[0.7rem] font-extrabold uppercase tracking-[0.08em] text-white shadow-lg">
                    {c.price}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <p className="inline-flex items-center gap-1.5 text-[0.62rem] font-extrabold uppercase tracking-[0.18em] text-coral-dark">
                    <MapPin className="h-3 w-3" /> {c.region}
                  </p>
                  <h3 className="display mt-2 text-xl leading-snug text-ink transition-colors duration-300 group-hover:text-coral-dark">
                    {c.name}
                  </h3>
                  <p className="mt-2 line-clamp-2 flex-1 text-[0.86rem] italic leading-relaxed text-ink-soft">
                    {c.tagline}
                  </p>

                  {/* Detail chips */}
                  <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-line pt-4 text-[0.72rem] font-bold text-ink-soft">
                    <span className="inline-flex items-center gap-1.5">
                      <TrendingUp className="h-3.5 w-3.5 text-coral" /> {c.altitude}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Gauge className="h-3.5 w-3.5 text-coral" /> {c.grade}
                    </span>
                  </div>

                  <span className="mt-4 inline-flex items-center gap-1.5 text-[0.7rem] font-extrabold uppercase tracking-[0.16em] text-coral-dark">
                    View trip
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        {/* Prev / next — only shown when the row overflows its columns */}
        {overflowing && (
          <div className="mt-8 flex items-center justify-center gap-3">
            <button
              type="button"
              aria-label="Previous journeys"
              onClick={() => nudge(-1)}
              disabled={!canPrev}
              className="grid h-11 w-11 place-items-center rounded-full border border-line text-ink transition-all hover:border-coral hover:bg-coral hover:text-white disabled:opacity-30 disabled:hover:border-line disabled:hover:bg-transparent disabled:hover:text-ink"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Next journeys"
              onClick={() => nudge(1)}
              disabled={!canNext}
              className="grid h-11 w-11 place-items-center rounded-full border border-line text-ink transition-all hover:border-coral hover:bg-coral hover:text-white disabled:opacity-30 disabled:hover:border-line disabled:hover:bg-transparent disabled:hover:text-ink"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
