"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { whyReasons, whyParadiseIntro, type WhyReason } from "@/lib/paradise";
import {
  ExpertsIllo,
  GuaranteedIllo,
  ResponsibleIllo,
  SafetyIllo,
  ServiceIllo,
  ValueIllo,
} from "./illustrations";

const illos: Record<WhyReason["illo"], (p: { className?: string }) => React.ReactElement> = {
  experts: ExpertsIllo,
  safety: SafetyIllo,
  value: ValueIllo,
  service: ServiceIllo,
  responsible: ResponsibleIllo,
  guaranteed: GuaranteedIllo,
};

/**
 * Why Paradise — a centred, illustration-led reasons grid on the grey band
 * (mirrors the reference's "Why Ace?" section). Hand-drawn SVGs replace the
 * previous lucide icons; "Find out More" opens the full /why-paradise page.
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
    <section id="why-us" className="border-y border-line bg-cream-deep py-24 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <p className="eyebrow eyebrow-lined text-coral-dark">The Paradise Standard</p>
          <h2 className="display mt-5 text-4xl text-ink sm:text-5xl">
            Why <span className="display-accent">Paradise?</span>
          </h2>
          <p className="mt-5 text-[0.95rem] leading-relaxed text-ink-soft">
            {whyParadiseIntro}
          </p>
        </div>

        <div
          ref={gridRef}
          className="grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-3"
        >
          {whyReasons.map((r) => {
            const Illo = illos[r.illo];
            return (
              <article
                key={r.key}
                data-why-item
                className="group flex flex-col items-center text-center"
              >
                <span className="grid h-20 w-20 place-items-center text-ink transition-transform duration-500 group-hover:-translate-y-1">
                  <Illo className="h-16 w-16" />
                </span>
                <h3 className="display mt-4 text-2xl text-ink">{r.title}</h3>
                <p className="mt-3 max-w-xs text-[0.92rem] leading-relaxed text-ink-soft">
                  {r.lead}
                </p>
              </article>
            );
          })}
        </div>

        <div className="mt-16 flex justify-center">
          <Link
            href="/why-paradise"
            className="group inline-flex items-center gap-2.5 rounded-full bg-ink px-8 py-4 text-[0.72rem] font-extrabold uppercase tracking-[0.2em] text-cream transition-all duration-300 hover:bg-coral"
          >
            Find out More
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
