"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap } from "@/lib/gsap";
import { heroSlides } from "@/lib/paradise";
import HeroSearch from "./HeroSearch";

const HOLD_MS = 6500;

/**
 * Paradise hero — a full-viewport Ken Burns crossfade slider (5–6 photos)
 * with a serif headline that re-choreographs on every slide, thin progress
 * indicators, and the floating multi-tab search card.
 */
export default function HeroSlider() {
  const [idx, setIdx] = useState(0);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const slide = heroSlides[idx];

  const restart = useCallback(() => {
    if (timer.current) clearInterval(timer.current);
    timer.current = setInterval(
      () => setIdx((i) => (i + 1) % heroSlides.length),
      HOLD_MS,
    );
  }, []);

  useEffect(() => {
    restart();
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [restart]);

  // Re-choreograph the copy on each slide change.
  useEffect(() => {
    const el = copyRef.current;
    if (!el) return;
    const targets = el.querySelectorAll("[data-hero-line]");
    const tween = gsap.fromTo(
      targets,
      { yPercent: 110, opacity: 0 },
      {
        yPercent: 0,
        opacity: 1,
        duration: 1.1,
        stagger: 0.12,
        ease: "power4.out",
      },
    );
    return () => {
      tween.kill();
    };
  }, [idx]);

  const goTo = (i: number) => {
    setIdx(i);
    restart();
  };

  return (
    <section className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden bg-dark text-cream">
      {/* Slides */}
      {heroSlides.map((s, i) => (
        <div
          key={s.src}
          aria-hidden={i !== idx}
          className={`absolute inset-0 transition-opacity duration-[1400ms] ease-out ${
            i === idx ? "opacity-100" : "opacity-0"
          }`}
        >
          {/* Re-key the active frame so the Ken Burns drift restarts each visit */}
          <div key={i === idx ? `on-${idx}` : "off"} className={`absolute inset-0 ${i === idx ? "kenburns" : ""}`}>
            <Image
              src={s.src}
              alt={s.alt}
              fill
              priority={i === 0}
              sizes="100vw"
              className="object-cover"
            />
          </div>
        </div>
      ))}

      {/* Cinematic grade — layered for legibility over any photo */}
      <div className="absolute inset-0 bg-dark/45" />
      <div className="absolute inset-0 bg-gradient-to-r from-dark/85 via-dark/45 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-b from-dark/70 via-transparent to-dark/95" />
      <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_25%_55%,transparent_35%,rgba(10,10,10,0.6)_100%)]" />

      {/* Copy */}
      <div className="relative mx-auto w-full max-w-[1440px] px-4 pb-10 pt-40 sm:px-6">
        <div ref={copyRef} key={idx} className="max-w-4xl">
          <div className="overflow-hidden">
            <p
              data-hero-line
              className="mb-5 inline-flex items-center gap-3 text-[0.72rem] font-extrabold uppercase tracking-[0.32em] text-coral-bright"
            >
              <span className="h-px w-10 bg-coral-bright/70" />
              {slide.kicker}
            </p>
          </div>
          <h1 className="display text-5xl leading-[1.02] sm:text-6xl lg:text-[5.2rem]">
            <span className="block overflow-hidden">
              <span data-hero-line className="block">
                {slide.title[0]}
              </span>
            </span>
            <span className="block overflow-hidden">
              <span data-hero-line className="display-accent block text-coral-bright">
                {slide.title[1]}
              </span>
            </span>
          </h1>
          <div className="overflow-hidden">
            <p
              data-hero-line
              className="mt-6 max-w-xl text-[0.95rem] leading-relaxed text-cream/75"
            >
              Luxury treks, cultural tours and private journeys across Nepal,
              Tibet &amp; Bhutan — crafted end to end, walked in five-star
              comfort.
            </p>
          </div>
        </div>

        {/* Slide indicators */}
        <div className="mt-10 flex items-center gap-2.5">
          {heroSlides.map((s, i) => (
            <button
              key={s.src}
              type="button"
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => goTo(i)}
              className="group relative h-6 w-10"
            >
              <span className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 overflow-hidden rounded-full bg-white/25">
                {i === idx && (
                  <span
                    className="block h-full origin-left rounded-full bg-coral"
                    style={{ animation: `hero-progress ${HOLD_MS}ms linear both` }}
                  />
                )}
              </span>
            </button>
          ))}
          <span className="ml-2 text-[0.7rem] font-bold tracking-[0.2em] text-cream/50">
            {String(idx + 1).padStart(2, "0")} / {String(heroSlides.length).padStart(2, "0")}
          </span>
        </div>

        {/* Search card */}
        <div className="relative mt-8">
          <HeroSearch />
        </div>
      </div>

    </section>
  );
}
