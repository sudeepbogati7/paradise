"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { paradiseTestimonials, reviewPlatforms } from "@/lib/paradise";

const HOLD_MS = 8000;

/**
 * Testimonials — a single centre-stage serif quote on the deep dark band,
 * auto-advancing with a GSAP rise-in on every change.
 */
export default function Testimonials() {
  const [idx, setIdx] = useState(0);
  const quoteRef = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const t = paradiseTestimonials[idx];

  const restart = useCallback(() => {
    if (timer.current) clearInterval(timer.current);
    timer.current = setInterval(
      () => setIdx((i) => (i + 1) % paradiseTestimonials.length),
      HOLD_MS,
    );
  }, []);

  useEffect(() => {
    restart();
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [restart]);

  useEffect(() => {
    const el = quoteRef.current;
    if (!el) return;
    const tween = gsap.fromTo(
      el.children,
      { y: 28, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.9, stagger: 0.08, ease: "power3.out" },
    );
    return () => {
      tween.kill();
    };
  }, [idx]);

  const step = (dir: 1 | -1) => {
    setIdx((i) => (i + dir + paradiseTestimonials.length) % paradiseTestimonials.length);
    restart();
  };

  return (
    <section id="testimonials" className="relative overflow-hidden bg-dark-2 py-24 text-cream sm:py-28">
      {/* Giant serif quotation mark */}
      <span
        aria-hidden
        className="display pointer-events-none absolute left-1/2 top-6 -translate-x-1/2 text-[16rem] leading-none text-coral/10"
      >
        &ldquo;
      </span>

      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
        <p className="eyebrow eyebrow-lined justify-center text-coral-bright flex">
          Traveller Reviews
        </p>

        {/* Review-platform ratings */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-10 gap-y-5">
          {reviewPlatforms.map((p) => (
            <div key={p.key} className="flex items-center gap-3">
              <span className="text-2xl font-extrabold text-cream">{p.rating}</span>
              <span className="text-left">
                <span className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-saffron text-saffron" />
                  ))}
                </span>
                <span className="mt-0.5 block text-[0.72rem] text-cream/55">
                  {p.label} · {p.count}
                </span>
              </span>
            </div>
          ))}
        </div>

        <div ref={quoteRef} key={idx} className="mt-12">
          <div className="flex items-center justify-center gap-1.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-4 w-4 fill-saffron text-saffron" />
            ))}
          </div>
          <blockquote className="display mt-8 text-2xl leading-[1.45] text-cream/95 sm:text-[1.75rem]">
            {t.quote}
          </blockquote>
          <div className="mt-9 flex items-center justify-center gap-4">
            <span className="grid h-12 w-12 place-items-center rounded-full bg-coral text-sm font-extrabold text-white">
              {t.initials}
            </span>
            <span className="text-left">
              <span className="block text-sm font-extrabold tracking-wide text-cream">
                {t.name}
              </span>
              <span className="mt-0.5 block text-[0.72rem] uppercase tracking-[0.16em] text-cream/45">
                {t.meta}
              </span>
            </span>
          </div>
        </div>

        <div className="mt-11 flex items-center justify-center gap-4">
          <button
            type="button"
            aria-label="Previous testimonial"
            onClick={() => step(-1)}
            className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-cream/70 transition-all hover:border-coral hover:text-coral-bright"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <div className="flex items-center gap-2">
            {paradiseTestimonials.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Testimonial ${i + 1}`}
                onClick={() => {
                  setIdx(i);
                  restart();
                }}
                className={`h-1.5 rounded-full transition-all duration-400 ${
                  i === idx ? "w-7 bg-coral" : "w-1.5 bg-white/25 hover:bg-white/50"
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            aria-label="Next testimonial"
            onClick={() => step(1)}
            className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-cream/70 transition-all hover:border-coral hover:text-coral-bright"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
