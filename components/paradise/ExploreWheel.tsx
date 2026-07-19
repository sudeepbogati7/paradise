"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import OptionWheel from "@/components/modern/OptionWheel";
import CardGlow from "@/components/modern/CardGlow";

export type WheelItem = {
  label: string;
  note: string;
  href: string;
  image: string;
};

/**
 * Explore the Himalaya — an interactive OptionWheel of ways to travel on the
 * left, with the selected experience's photo, description and CTA aside on the
 * right. Spin/drag/scroll the wheel or click a label; the panel follows.
 */
export default function ExploreWheel({ items }: { items: WheelItem[] }) {
  const [active, setActive] = useState(0);
  const cur = items[active] ?? items[0];
  const labels = items.map((i) => i.label);

  return (
    <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
      {/* The wheel */}
      <div className="relative h-[22rem] sm:h-[26rem]">
        {/* centre selection guide */}
        <div className="pointer-events-none absolute inset-x-0 top-1/2 z-0 -translate-y-1/2">
          <div className="mx-auto h-14 w-full max-w-md rounded-2xl border border-coral/25 bg-coral/5" />
        </div>
        <OptionWheel
          items={labels}
          defaultSelected={0}
          onChange={(i) => setActive(i)}
          side="left"
          fontSize={2}
          spacing={1.5}
          tilt={7}
          blur={1.5}
          fade={0.3}
          minOpacity={0.12}
          loop
          textColor="#8b8680"
          activeColor="#0a0a0a"
          inset={24}
          className="relative z-10"
        />
      </div>

      {/* Description aside — image + copy + CTA, changes with the wheel */}
      <CardGlow radius={24} sheen>
        <Link
          href={cur.href}
          className="group block bg-white"
          aria-label={`Explore ${cur.label}`}
        >
          <div className="relative h-64 overflow-hidden sm:h-72">
            {items.map((it, i) => (
              <Image
                key={it.label}
                src={it.image}
                alt={it.label}
                fill
                sizes="(min-width:1024px) 40vw, 100vw"
                className={`object-cover transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  i === active ? "scale-100 opacity-100" : "scale-105 opacity-0"
                }`}
              />
            ))}
            <div className="absolute inset-0 bg-gradient-to-t from-dark/70 via-dark/10 to-transparent" />
            <span className="absolute left-5 top-5 rounded-full bg-cream/95 px-3 py-1 text-[0.6rem] font-extrabold uppercase tracking-[0.16em] text-ink shadow">
              {String(active + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
            </span>
          </div>

          <div key={active} className="t-in p-7 sm:p-9">
            <h3 className="display text-2xl text-ink sm:text-3xl">{cur.label}</h3>
            <p className="mt-3 leading-relaxed text-ink-soft">{cur.note}</p>
            <span className="mt-6 inline-flex items-center gap-2 text-[0.72rem] font-extrabold uppercase tracking-[0.18em] text-coral-dark">
              Explore this journey
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>
        </Link>
      </CardGlow>
    </div>
  );
}
