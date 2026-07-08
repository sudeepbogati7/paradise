"use client";

import { useEffect, useRef, useState } from "react";
import {
  Award,
  ChevronDown,
  Gem,
  Map,
  Shield,
  Tag,
  Users,
  type LucideIcon,
} from "lucide-react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { whyParadise } from "@/lib/paradise";

const icons: Record<string, LucideIcon> = {
  users: Users,
  shield: Shield,
  tag: Tag,
  map: Map,
  award: Award,
  gem: Gem,
};

/**
 * Why choose us — six numbered glow-edge cards on the dark surface (per the
 * brand reference): outlined numeral, tinted icon tile, lead line and an
 * expandable "read more" body. Each card carries its own neon hue.
 */
export default function WhyParadise() {
  const gridRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<string | null>(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    const cards = grid.querySelectorAll("[data-why-card]");
    const tween = gsap.fromTo(
      cards,
      { y: 56, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.9,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: { trigger: grid, start: "top 80%", once: true },
      },
    );
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return (
    <section id="why-us" className="relative overflow-hidden bg-dark py-24 text-cream sm:py-28">
      {/* Faint ice aurora behind the grid */}
      <div className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[70rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(184,201,216,0.07),transparent)]" />

      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="eyebrow eyebrow-lined text-coral-bright">
            The Paradise Standard
          </p>
          <h2 className="display mt-5 text-4xl sm:text-5xl">
            Why travellers <span className="display-accent">choose us.</span>
          </h2>
          <p className="mt-5 text-sm leading-relaxed text-cream/60">
            Six promises we make on every journey — and have kept on every one
            for fifteen years.
          </p>
        </div>

        <div ref={gridRef} className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {whyParadise.map((card) => {
            const Icon = icons[card.icon] ?? Gem;
            const expanded = open === card.num;
            return (
              <article
                key={card.num}
                data-why-card
                className="glow-card rounded-2xl p-7"
                style={{ ["--glow" as string]: card.glow }}
              >
                <div className="flex items-start justify-between">
                  <span className="glow-icon grid h-13 w-13 place-items-center rounded-xl p-3.5">
                    <Icon className="h-6 w-6" />
                  </span>
                  <span className="glow-num text-5xl">{card.num}</span>
                </div>

                <h3 className="display mt-6 text-2xl text-cream">{card.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-cream/55">
                  {card.lead}
                </p>

                <div
                  className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="border-t border-white/10 pt-4 text-sm leading-[1.85] text-cream/70">
                      {card.body}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  aria-expanded={expanded}
                  onClick={() => setOpen(expanded ? null : card.num)}
                  className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-1.5 text-[0.62rem] font-extrabold uppercase tracking-[0.2em] text-cream/70 transition-colors hover:border-white/40 hover:text-cream"
                >
                  {expanded ? "Read less" : "Read more"}
                  <ChevronDown
                    className={`h-3 w-3 transition-transform duration-300 ${
                      expanded ? "rotate-180" : ""
                    }`}
                  />
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
