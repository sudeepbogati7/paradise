"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap } from "@/lib/gsap";
import { hero, heroStats } from "@/lib/paradise";
import ShinyText from "@/components/modern/ShinyText";
import HeroSearch from "./HeroSearch";

/**
 * Paradise hero — a clean, full-viewport video background. A high-quality
 * gallery poster shows instantly and the optimized video (WebM first, then
 * H.264) fades in over it once it can play. Heading + search sit low-centre so
 * the film stays visible; a compact stat row runs across the very bottom.
 */
export default function HeroSlider() {
  const copyRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    const el = copyRef.current;
    if (!el) return;
    const targets = el.querySelectorAll("[data-hero-line]");
    const tween = gsap.fromTo(
      targets,
      { y: 24, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.9, stagger: 0.1, ease: "power3.out", delay: 0.15 },
    );
    return () => {
      tween.kill();
    };
  }, []);

  // If the video is already buffered by the time we hydrate, reveal it.
  useEffect(() => {
    const v = videoRef.current;
    if (v && v.readyState >= 3) setVideoReady(true);
  }, []);

  return (
    <section className="relative flex min-h-[100svh] flex-col overflow-hidden bg-dark text-cream">
      {/* Poster — shown instantly (high-quality gallery frame) until the video
          is ready. Kept mounted underneath so there's never a flash. */}
      <Image
        src={hero.poster}
        alt=""
        fill
        priority
        sizes="100vw"
        aria-hidden
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* Background video — fades in over the poster once it can play. */}
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster={hero.poster}
        onCanPlay={() => setVideoReady(true)}
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
          videoReady ? "opacity-100" : "opacity-0"
        }`}
      >
        <source src={hero.videoWebm} type="video/webm" />
        <source src={hero.video} type="video/mp4" />
      </video>

      {/* Single continuous overlay — sits over the video AND the stat row */}
      <div className="absolute inset-0 bg-dark/45" />
      <div className="absolute inset-0 bg-gradient-to-b from-dark/40 via-dark/20 to-dark/85" />

      {/* Heading + search — centred horizontally, sitting ~60% down the hero
          (not vertically centred), while the stat row stays pinned to the base. */}
      <div className="absolute inset-x-0 top-[58%] z-10 -translate-y-1/2 px-4 text-center sm:px-6">
        <div ref={copyRef} className="mx-auto flex w-full flex-col items-center">
          <h1
            data-hero-line
            className="display text-4xl leading-[1.08] sm:text-5xl lg:text-[3.7rem]"
          >
            <span className="text-cream">Redefining </span>
            <ShinyText
              text="Himalayan"
              color="#f07b1d"
              shineColor="#ffd9b0"
              speed={4}
            />
            <span className="text-cream"> </span>
            <ShinyText
              text="Luxury"
              color="#f07b1d"
              shineColor="#ffd9b0"
              speed={4}
              delay={0.6}
            />
          </h1>
          <p
            data-hero-line
            className="mt-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[0.72rem] font-bold uppercase tracking-[0.2em] text-cream/85 sm:text-[0.8rem]"
          >
            {hero.pillars.map((p, i) => (
              <span key={p} className="inline-flex items-center gap-3">
                {i > 0 && <span className="h-1 w-1 rounded-full bg-coral" />}
                {p}
              </span>
            ))}
          </p>
          <div data-hero-line className="mt-7 flex w-full justify-center">
            <HeroSearch />
          </div>
        </div>
      </div>

      {/* Stats row — pinned to the base; reads over the shared overlay */}
      <div className="relative mt-auto">
        <div className="mx-auto grid max-w-[1440px] grid-cols-2 gap-y-6 px-4 py-6 sm:grid-cols-4 sm:px-6">
          {heroStats.map((s) => (
            <div key={s.label} className="flex items-center justify-center gap-3.5">
              <Image
                src={s.icon}
                alt=""
                width={44}
                height={44}
                aria-hidden
                className="h-11 w-11 shrink-0 object-contain [filter:brightness(0)_invert(1)]"
              />
              <span className="text-left">
                <span className="block text-xl font-extrabold leading-none text-cream sm:text-2xl">
                  {s.value}
                </span>
                <span className="mt-1 block text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-cream/65">
                  {s.label}
                </span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
