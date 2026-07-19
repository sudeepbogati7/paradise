"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check, Phone } from "lucide-react";
import OptionWheel from "@/components/modern/OptionWheel";

export type WheelItem = {
  label: string;
  tagline: string;
  description: string;
  highlights: string[];
  image: string;
  href: string;
  ctaLabel: string;
};

/**
 * Explore the Himalaya — an interactive OptionWheel of ways to travel on the
 * left; selecting one opens its full detail on the right, laid out as clean,
 * open content (image + copy + links) rather than a card. Spin / drag / scroll
 * the wheel or click a label; the detail follows.
 */
export default function ExploreWheel({ items }: { items: WheelItem[] }) {
  const [active, setActive] = useState(0);
  const cur = items[active] ?? items[0];
  // Stable reference so the wheel's layout effect doesn't re-run (and reset
  // item positions) every time the selected item changes.
  const labels = useMemo(() => items.map((i) => i.label), [items]);

  return (
    <div className="grid items-center gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
      {/* The wheel — no selection box, just the curved list */}
      <div className="relative h-[22rem] sm:h-[26rem]">
        <OptionWheel
          items={labels}
          defaultSelected={0}
          onChange={(i) => setActive(i)}
          side="left"
          fontSize={1.9}
          spacing={1.55}
          tilt={7}
          blur={1.6}
          fade={0.32}
          minOpacity={0.12}
          loop
          showArrow
          arrowColor="#ff9a45"
          textColor="rgba(248,245,240,0.42)"
          activeColor="#ffffff"
          inset={8}
          className="relative z-10"
        />
      </div>

      {/* Full detail — plain, open content (no card chrome) */}
      <div key={active} className="t-in grid gap-8 sm:grid-cols-[1fr_1.1fr] sm:items-center">
        {/* Image */}
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl">
          {items.map((it, i) => (
            <Image
              key={it.label}
              src={it.image}
              alt={it.label}
              fill
              sizes="(min-width:1024px) 32vw, 100vw"
              className={`object-cover transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                i === active ? "scale-100 opacity-100" : "scale-105 opacity-0"
              }`}
            />
          ))}
        </div>

        {/* Copy */}
        <div className="flex flex-col">
          <p className="text-[0.68rem] font-extrabold uppercase tracking-[0.2em] text-coral-bright">
            <span className="tabular-nums">
              {String(active + 1).padStart(2, "0")}
            </span>
            <span className="mx-2 text-cream/30">/</span>
            {cur.tagline}
          </p>
          <h3 className="display mt-3 text-3xl leading-tight text-cream sm:text-4xl">
            {cur.label}
          </h3>
          <p className="mt-4 max-w-md text-[0.95rem] leading-relaxed text-cream/70">
            {cur.description}
          </p>

          <ul className="mt-6 space-y-3">
            {cur.highlights.map((h) => (
              <li key={h} className="flex items-start gap-3 text-[0.9rem] font-semibold text-cream/90">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-coral-bright" />
                {h}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-6">
            <Link
              href={cur.href}
              className="group inline-flex items-center gap-2 rounded-full bg-coral px-6 py-3.5 text-[0.72rem] font-extrabold uppercase tracking-[0.16em] text-ink transition-all duration-300 hover:bg-coral-bright"
            >
              {cur.ctaLabel}
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 text-[0.75rem] font-extrabold uppercase tracking-[0.16em] text-cream/70 transition-colors hover:text-coral-bright"
            >
              <Phone className="h-3.5 w-3.5" />
              Ask an expert
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
