"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { paradiseFaqs } from "@/lib/paradise";

/**
 * FAQ — sticky serif intro beside a hairline accordion.
 * One item open at a time; the marker rotates to an ×.
 */
export default function FAQSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-white py-24 sm:py-28">
      <div className="mx-auto grid max-w-[1440px] gap-14 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <Reveal variant="up">
            <p className="eyebrow eyebrow-lined text-coral-dark">
              Good To Know
            </p>
            <h2 className="display mt-4 text-4xl text-ink sm:text-5xl">
              Questions, <span className="display-accent">answered.</span>
            </h2>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">
              Everything guests ask before their first luxury trek. Can&apos;t
              find yours? Our concierge replies within a day.
            </p>
            <Link
              href="/#contact"
              className="group mt-8 inline-flex items-center gap-2.5 rounded-full bg-ink px-7 py-3.5 text-[0.7rem] font-extrabold uppercase tracking-[0.2em] text-cream transition-colors duration-300 hover:bg-coral"
            >
              Ask us anything
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>

        <div>
          {paradiseFaqs.map((f, i) => {
            const expanded = open === i;
            return (
              <Reveal key={f.q} variant="up" delay={Math.min(i * 0.05, 0.3)} y={28}>
                <div className="border-b border-line">
                  <button
                    type="button"
                    aria-expanded={expanded}
                    onClick={() => setOpen(expanded ? null : i)}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left"
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="text-[0.7rem] font-extrabold text-coral">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span
                        className={`display text-lg transition-colors duration-300 sm:text-xl ${
                          expanded ? "text-coral-dark" : "text-ink"
                        }`}
                      >
                        {f.q}
                      </span>
                    </span>
                    <span
                      className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-all duration-400 ${
                        expanded
                          ? "rotate-45 border-coral bg-coral text-white"
                          : "border-line text-ink"
                      }`}
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  </button>
                  <div
                    className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-2xl pb-7 pl-9 text-[0.92rem] leading-[1.85] text-ink-soft">
                        {f.a}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
