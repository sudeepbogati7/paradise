"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import { paradiseFaqs } from "@/lib/paradise";

/**
 * FAQ — question list on the left; selecting a question reveals its image +
 * answer in the panel on the right (inline on mobile). Mirrors the hux design.
 */
export default function FAQSection() {
  const [active, setActive] = useState(0);
  const f = paradiseFaqs[active];

  return (
    <section id="faq" className="bg-white py-24 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
        <Reveal variant="up" className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="display text-4xl text-ink sm:text-5xl">
            Questions, <span className="display-accent">answered.</span>
          </h2>
          <p className="mt-4 text-[0.95rem] leading-relaxed text-ink-soft">
            Everything guests ask before their first luxury trek. Can&apos;t find
            yours? Our concierge replies within a day.
          </p>
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-[1fr_1.05fr] lg:gap-12">
          {/* Questions (+ inline answers on mobile) */}
          <Reveal variant="up">
            <div className="flex flex-col gap-2.5">
              {paradiseFaqs.map((q, i) => {
                const on = i === active;
                return (
                  <div key={q.q}>
                    <button
                      onClick={() => setActive(i)}
                      aria-expanded={on}
                      className={`group flex w-full items-center justify-between gap-5 rounded-2xl border px-6 py-5 text-left transition-all duration-300 ${
                        on ? "border-ink bg-ink text-cream" : "border-line bg-cream text-ink hover:border-ink/40"
                      }`}
                    >
                      <span className="display text-lg sm:text-xl">{q.q}</span>
                      <span
                        className={`grid h-9 w-9 shrink-0 place-items-center rounded-full text-xl transition-all duration-300 ${
                          on ? "rotate-45 bg-coral text-white" : "border border-line text-ink group-hover:border-ink"
                        }`}
                      >
                        +
                      </span>
                    </button>

                    {/* Mobile inline answer */}
                    <div
                      className={`grid transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] lg:hidden ${
                        on ? "mt-2 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="overflow-hidden rounded-2xl border border-line bg-cream">
                          <div className="relative aspect-[16/10] w-full">
                            <Image src={q.img} alt="" fill sizes="100vw" className="object-cover" />
                            <div className="absolute inset-0 bg-gradient-to-t from-ink/55 to-transparent" />
                          </div>
                          <p className="p-6 leading-relaxed text-ink-soft">{q.a}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>

          {/* Desktop answer panel — image changes on select */}
          <Reveal variant="up" delay={0.1} className="hidden lg:block">
            <div className="lg:sticky lg:top-28">
              <div key={active} className="t-in overflow-hidden rounded-3xl border border-line bg-cream">
                <div className="relative aspect-[16/10] w-full">
                  <Image src={f.img} alt="" fill sizes="50vw" className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/55 to-transparent" />
                </div>
                <div className="p-7 sm:p-9">
                  <h3 className="display text-2xl text-ink sm:text-3xl">{f.q}</h3>
                  <p className="mt-4 leading-relaxed text-ink-soft">{f.a}</p>
                </div>
              </div>

              <p className="mt-6 text-sm text-ink-soft">
                Still wondering about something?{" "}
                <Link href="/contact" className="font-semibold text-coral-dark hover:underline">
                  Drop us a line
                </Link>{" "}
                — we&apos;re trekkers, not a call centre.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
