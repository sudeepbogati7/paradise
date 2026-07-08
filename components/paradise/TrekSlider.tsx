"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Clock, Mountain, TrendingUp } from "lucide-react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

export type SliderTrek = {
  slug: string;
  name: string;
  region: string;
  days: string;
  altitude: string;
  grade: string;
  price: string;
  image: string;
  tagline: string;
  kind?: string;
};

const trekHref = (t: SliderTrek) =>
  t.kind === "peak" ? `/mountaineering/${t.slug}` : `/treks/${t.slug}`;

/**
 * Horizontal luxury trek slider — snap-scrolling cards with a GSAP
 * staggered entrance, arrow controls and a scroll progress hairline.
 */
export default function TrekSlider({ treks }: { treks: SliderTrek[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  // Entrance: cards rise in with a luxe stagger as the section scrolls in.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const cards = track.querySelectorAll("[data-trek-card]");
    const tween = gsap.fromTo(
      cards,
      { y: 64, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        stagger: 0.09,
        ease: "power3.out",
        scrollTrigger: { trigger: track, start: "top 82%", once: true },
      },
    );
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const onScroll = () => {
      const max = track.scrollWidth - track.clientWidth;
      setProgress(max > 0 ? track.scrollLeft / max : 0);
      setCanPrev(track.scrollLeft > 8);
      setCanNext(track.scrollLeft < max - 8);
    };
    onScroll();
    track.addEventListener("scroll", onScroll, { passive: true });
    return () => track.removeEventListener("scroll", onScroll);
  }, []);

  const nudge = (dir: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector<HTMLElement>("[data-trek-card]");
    const step = card ? card.offsetWidth + 24 : 420;
    track.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <div>
      <div
        ref={trackRef}
        className="-mx-4 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth px-4 pb-4 sm:-mx-6 sm:px-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {treks.map((t) => (
          <Link
            key={t.slug}
            href={trekHref(t)}
            data-trek-card
            className="group relative h-[30rem] w-[85vw] shrink-0 snap-start overflow-hidden rounded-2xl bg-dark-3 sm:w-[24rem]"
          >
            <Image
              src={t.image}
              alt={t.name}
              fill
              sizes="(min-width: 640px) 24rem, 85vw"
              className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-dark/95 via-dark/25 to-dark/10 transition-opacity duration-500" />

            {/* Price chip */}
            <span className="absolute right-4 top-4 rounded-full bg-cream/95 px-4 py-1.5 text-[0.72rem] font-extrabold uppercase tracking-[0.08em] text-ink shadow-lg">
              {t.price}
            </span>

            <div className="absolute inset-x-0 bottom-0 p-6">
              <p className="mb-1.5 text-[0.66rem] font-extrabold uppercase tracking-[0.24em] text-coral-bright">
                {t.region}
              </p>
              <h3 className="display text-[1.65rem] leading-tight text-cream">
                {t.name}
              </h3>
              <p className="mt-1.5 line-clamp-1 text-sm italic text-cream/60">
                {t.tagline}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-white/15 pt-4 text-[0.72rem] font-bold text-cream/75">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-coral-bright" /> {t.days}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Mountain className="h-3.5 w-3.5 text-coral-bright" /> {t.altitude}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <TrendingUp className="h-3.5 w-3.5 text-coral-bright" /> {t.grade}
                </span>
              </div>
              <span className="mt-4 inline-flex max-h-0 items-center gap-2 overflow-hidden text-[0.72rem] font-extrabold uppercase tracking-[0.2em] text-coral-bright opacity-0 transition-all duration-500 group-hover:max-h-8 group-hover:opacity-100">
                Explore this journey <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </Link>
        ))}
      </div>

      {/* Controls + progress */}
      <div className="mt-6 flex items-center gap-5">
        <div className="flex gap-2.5">
          <button
            type="button"
            aria-label="Previous treks"
            onClick={() => nudge(-1)}
            disabled={!canPrev}
            className="grid h-11 w-11 place-items-center rounded-full border border-line text-ink transition-all hover:border-coral hover:bg-coral hover:text-white disabled:opacity-30 disabled:hover:border-line disabled:hover:bg-transparent disabled:hover:text-ink"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="Next treks"
            onClick={() => nudge(1)}
            disabled={!canNext}
            className="grid h-11 w-11 place-items-center rounded-full border border-line text-ink transition-all hover:border-coral hover:bg-coral hover:text-white disabled:opacity-30 disabled:hover:border-line disabled:hover:bg-transparent disabled:hover:text-ink"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
        <div className="h-px flex-1 bg-line">
          <div
            className="h-px bg-coral transition-[width] duration-300"
            style={{ width: `${Math.max(8, progress * 100)}%` }}
          />
        </div>
      </div>
    </div>
  );
}
