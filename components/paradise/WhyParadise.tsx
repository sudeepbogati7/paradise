"use client";

import { useEffect, useRef } from "react";
import {
  Award,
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
 * Why choose us — a classic editorial grid on the warm cream surface.
 * Restrained: a fine top rule, an outlined serif numeral, a small icon and
 * calm typographic copy. No glow, no neon borders — just refined structure.
 */
export default function WhyParadise() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    const cards = grid.querySelectorAll("[data-why-item]");
    const tween = gsap.fromTo(
      cards,
      { y: 42, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.85,
        stagger: 0.09,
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
    <section id="why-us" className="bg-cream py-24 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <p className="eyebrow eyebrow-lined text-coral-dark">
            The Paradise Standard
          </p>
          <h2 className="display mt-5 text-4xl text-ink sm:text-5xl">
            Why travellers <span className="display-accent">choose us.</span>
          </h2>
          <p className="mt-5 text-[0.95rem] leading-relaxed text-ink-soft">
            Six promises we make on every journey — and have kept on every one
            for fifteen years.
          </p>
        </div>

        <div
          ref={gridRef}
          className="grid gap-x-12 gap-y-12 sm:grid-cols-2 lg:grid-cols-3"
        >
          {whyParadise.map((card) => {
            const Icon = icons[card.icon] ?? Gem;
            return (
              <article key={card.num} data-why-item className="group">
                {/* top rule + numeral */}
                <div className="flex items-center justify-between border-t border-ink/15 pt-6 transition-colors duration-500 group-hover:border-coral">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-ink/[0.04] text-ink-soft transition-colors duration-500 group-hover:bg-coral/10 group-hover:text-coral-dark">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span
                    className="text-3xl font-light text-ink/25 transition-colors duration-500 group-hover:text-coral/60"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {card.num}
                  </span>
                </div>

                <h3 className="display mt-6 text-2xl text-ink">{card.title}</h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-soft">
                  {card.body}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
