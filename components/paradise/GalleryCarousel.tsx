"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";

export type GalleryTile = { src: string; alt: string };

/**
 * Home gallery carousel — a snap-scrolling row of tall photo cards with a
 * centre-weighted feel, arrow controls, autoplay and a progress hairline.
 * The full masonry grid lives on the dedicated /gallery page.
 */
export default function GalleryCarousel({ tiles }: { tiles: GalleryTile[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const autoplay = useRef<ReturnType<typeof setInterval> | null>(null);

  const step = useCallback((dir: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector<HTMLElement>("[data-tile]");
    const amount = card ? card.offsetWidth + 20 : 360;
    const max = track.scrollWidth - track.clientWidth;
    // loop back to the start when the end is reached
    if (dir === 1 && track.scrollLeft >= max - 8) {
      track.scrollTo({ left: 0, behavior: "smooth" });
    } else {
      track.scrollBy({ left: dir * amount, behavior: "smooth" });
    }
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

  // Gentle autoplay; pauses on hover.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const start = () => {
      autoplay.current = setInterval(() => step(1), 4500);
    };
    const stop = () => autoplay.current && clearInterval(autoplay.current);
    start();
    track.addEventListener("mouseenter", stop);
    track.addEventListener("mouseleave", start);
    return () => {
      stop();
      track.removeEventListener("mouseenter", stop);
      track.removeEventListener("mouseleave", start);
    };
  }, [step]);

  return (
    <div>
      <div
        ref={trackRef}
        className="scrollbar-none -mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-4 pb-2 sm:-mx-6 sm:px-6"
      >
        {tiles.map((tile, i) => (
          <figure
            key={`${tile.src}-${i}`}
            data-tile
            className={`group relative shrink-0 snap-start overflow-hidden rounded-2xl bg-dark-3 ${
              i % 3 === 1
                ? "h-[24rem] w-[72vw] sm:h-[30rem] sm:w-[26rem]"
                : "h-[24rem] w-[72vw] sm:h-[27rem] sm:w-[21rem] sm:self-center"
            }`}
          >
            <Image
              src={tile.src}
              alt={tile.alt}
              fill
              sizes="(min-width: 640px) 26rem, 72vw"
              className="object-cover transition-transform duration-[1.3s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            <figcaption className="absolute inset-x-0 bottom-0 translate-y-3 p-5 text-sm font-medium tracking-wide text-cream opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
              {tile.alt}
            </figcaption>
          </figure>
        ))}
      </div>

      {/* controls + progress */}
      <div className="mt-8 flex items-center gap-5">
        <div className="flex gap-2.5">
          <button
            type="button"
            aria-label="Previous photos"
            onClick={() => step(-1)}
            disabled={!canPrev}
            className="grid h-11 w-11 place-items-center rounded-full border border-ink/20 text-ink transition-all hover:border-coral hover:bg-coral hover:text-white disabled:opacity-30 disabled:hover:border-ink/20 disabled:hover:bg-transparent disabled:hover:text-ink"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="Next photos"
            onClick={() => step(1)}
            disabled={!canNext}
            className="grid h-11 w-11 place-items-center rounded-full border border-ink/20 text-ink transition-all hover:border-coral hover:bg-coral hover:text-white disabled:opacity-30 disabled:hover:border-ink/20 disabled:hover:bg-transparent disabled:hover:text-ink"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
        <div className="h-px flex-1 bg-ink/12">
          <div
            className="h-px bg-coral transition-[width] duration-300"
            style={{ width: `${Math.max(10, progress * 100)}%` }}
          />
        </div>
      </div>
    </div>
  );
}
