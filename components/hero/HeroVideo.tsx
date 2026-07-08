"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap } from "@/lib/gsap";
import Logo from "@/components/ui/Logo";
import HeroSearch from "@/components/ui/HeroSearch";

/**
 * Variation B hero — full-bleed Mt Aspiring video with a single centred-bottom
 * card: logo, heading, search and the upcoming treks. Nothing else.
 *
 * Performance: the video is the priority (autoplay + preload). While it loads,
 * a real Himalaya mountain photo (~130 KB) fills the hero so there's never a
 * blank/black frame; the video fades over it the moment it can play.
 */
export default function HeroVideo() {
  const root = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.from(".hv-card", { autoAlpha: 0, y: 36, duration: 1, ease: "power3.out", delay: 0.2 });
    }, root);
    return () => ctx.revert();
  }, []);

  // Fade the video in once it can actually play. Reduced-motion users keep the
  // still mountain photo (the video never plays).
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const v = videoRef.current;
    if (!v) return;
    const play = () => v.play().catch(() => {});
    if (v.readyState >= 3) { setVideoReady(true); play(); return; }
    const onReady = () => { setVideoReady(true); play(); };
    v.addEventListener("canplay", onReady, { once: true });
    return () => v.removeEventListener("canplay", onReady);
  }, []);

  return (
    <section id="top" ref={root} className="relative isolate z-20 flex h-screen min-h-[640px] items-end justify-center bg-ink text-cream">
      {/* mountain photo shown while the video loads — sits under the video */}
      <Image
        src="/hero-poster.jpg"
        alt="The Himalaya at blue hour above a lit camp"
        fill
        priority
        sizes="100vw"
        className="absolute inset-0 -z-10 object-cover"
      />
      {/* background video — the priority; autoplays and fades in when ready */}
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster="/hero-poster.jpg"
        className={`absolute inset-0 -z-10 h-full w-full object-cover transition-opacity duration-1000 ${videoReady ? "opacity-100" : "opacity-0"}`}
      >
        <source src="/mount-aspiring-720.mp4" type="video/mp4" />
      </video>
      <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-ink/80 via-ink/15 to-ink/35" />

      {/* centred-bottom card */}
      <div className="hv-card relative z-10 mb-[14vh] w-full max-w-2xl px-5 sm:px-6">
        <div className="rounded-3xl bg-ink/45 p-5 ring-1 ring-white/10 backdrop-blur-md sm:p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-5">
            <Logo invert priority className="shrink-0 text-2xl sm:text-3xl" />
            <span className="hidden h-10 w-px bg-cream/20 sm:block" />
            <div>
              <p className="text-[0.66rem] font-semibold uppercase tracking-[0.22em] text-cream/70">The offbeat</p>
              <h1 className="display text-2xl leading-[0.95] text-cream sm:text-3xl">
                Experience the <span className="text-[#c5621a]">real Nepal</span>
              </h1>
            </div>
          </div>

          <div className="mt-5">
            <HeroSearch />
          </div>

          <p className="mt-3.5 text-[0.82rem] text-cream/75">
            Upcoming treks:{" "}
            <Link href="/treks/dolpo" className="font-semibold text-cream underline-offset-4 hover:text-[#c5621a] hover:underline">
              Dolpo
            </Link>{" "}
            ·{" "}
            <Link href="/treks/kanchenjunga" className="font-semibold text-cream underline-offset-4 hover:text-[#c5621a] hover:underline">
              Kanchenjunga
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
