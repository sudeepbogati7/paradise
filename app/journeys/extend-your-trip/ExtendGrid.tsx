"use client";

import { useState } from "react";
import Image from "next/image";
import { Clock, Plus } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import BookingChooser from "@/components/booking/BookingChooser";
import type { Addon } from "@/lib/paradise";

const CATEGORIES = ["All", "Wildlife", "Adventure", "Culture", "Wellness"] as const;

const catColor: Record<string, string> = {
  Wildlife: "bg-alpine/12 text-alpine",
  Adventure: "bg-coral/12 text-coral-dark",
  Culture: "bg-saffron/15 text-saffron-dark",
  Wellness: "bg-ice/25 text-ink-soft",
};

/**
 * Extend-your-trip add-on grid — a distinct "add to your journey" layout
 * (horizontal cards, category filter, price-from + duration), each wired
 * into the same uniform two-option BookingChooser used across the site.
 */
export default function ExtendGrid({ addons }: { addons: Addon[] }) {
  const [cat, setCat] = useState<(typeof CATEGORIES)[number]>("All");
  const shown = cat === "All" ? addons : addons.filter((a) => a.category === cat);

  return (
    <div>
      {/* Category filter */}
      <div className="flex flex-wrap gap-2.5">
        {CATEGORIES.map((c) => {
          const on = c === cat;
          return (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              className={`rounded-full px-5 py-2 text-[0.72rem] font-extrabold uppercase tracking-[0.14em] transition-all duration-300 ${
                on
                  ? "bg-ink text-cream"
                  : "border border-line bg-white text-ink-soft hover:border-coral hover:text-coral-dark"
              }`}
            >
              {c}
            </button>
          );
        })}
      </div>

      {/* Add-on cards — horizontal, "add-on" styling */}
      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        {shown.map((a, i) => (
          <Reveal key={a.slug} variant="up" delay={Math.min((i % 2) * 0.08, 0.16)}>
            <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white transition-all duration-400 hover:-translate-y-1 hover:border-coral/40 hover:shadow-[0_24px_54px_rgba(10,10,10,0.1)] sm:flex-row">
              <div className="relative h-52 shrink-0 overflow-hidden sm:h-auto sm:w-44">
                <Image
                  src={a.image}
                  alt={a.name}
                  fill
                  sizes="(min-width: 640px) 11rem, 100vw"
                  className="object-cover transition-transform duration-[1.1s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.08]"
                />
                <span
                  className={`absolute left-3 top-3 rounded-full px-3 py-1 text-[0.6rem] font-extrabold uppercase tracking-[0.12em] ${catColor[a.category]}`}
                >
                  {a.category}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="display text-xl text-ink">{a.name}</h3>
                  <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-cream-deep px-3 py-1 text-[0.66rem] font-bold uppercase tracking-wide text-ink-soft">
                    <Clock className="h-3 w-3 text-coral" /> {a.duration}
                  </span>
                </div>
                <p className="mt-2.5 flex-1 text-[0.9rem] leading-relaxed text-ink-soft">
                  {a.blurb}
                </p>
                <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
                  <span className="text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-muted">
                    From{" "}
                    <span className="text-lg font-extrabold normal-case tracking-normal text-coral-dark">
                      {a.priceFrom}
                    </span>{" "}
                    / person
                  </span>
                  <BookingChooser
                    trip={{
                      slug: `addon-${a.slug}`,
                      name: a.name,
                      image: a.image,
                      days: a.duration,
                      region: a.category,
                      price: `from ${a.priceFrom}`,
                    }}
                    privateOnly
                    noun="add-on"
                    label={
                      <>
                        <Plus className="h-4 w-4" /> Add to trip
                      </>
                    }
                    className="inline-flex items-center gap-2 rounded-full bg-coral px-5 py-2.5 text-[0.7rem] font-extrabold uppercase tracking-[0.14em] text-white transition-colors duration-300 hover:bg-coral-dark"
                  />
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
