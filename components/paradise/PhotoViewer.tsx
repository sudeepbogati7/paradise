"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

type Photo = { src: string; alt: string };

const HOLD_MS = 5000;
const SWIPE_PX = 40;

/**
 * Phone-style photo viewer: the full photo on top, a filmstrip of previews
 * below. Picking a preview, swiping, or the arrows slides the big photo across.
 * Advances by itself while on screen and untouched (never with reduced motion).
 */
export default function PhotoViewer({ photos }: { photos: Photo[] }) {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const touchX = useRef<number | null>(null);
  const count = photos.length;

  const step = useCallback((dir: 1 | -1) => setIdx((i) => (i + dir + count) % count), [count]);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // `idx` is a dependency so a manual pick restarts the countdown.
  useEffect(() => {
    if (paused || !visible || count < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => step(1), HOLD_MS);
    return () => clearTimeout(t);
  }, [idx, paused, visible, count, step]);

  // Keep the active preview centred. Scrolls the strip only, never the page.
  useEffect(() => {
    const strip = stripRef.current;
    const thumb = strip?.children[idx] as HTMLElement | undefined;
    if (!strip || !thumb) return;
    strip.scrollTo({
      left: thumb.offsetLeft - (strip.clientWidth - thumb.offsetWidth) / 2,
      behavior: "smooth",
    });
  }, [idx]);

  if (count === 0) return null;

  const arrow =
    "absolute top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-dark/45 text-cream backdrop-blur transition-colors hover:bg-coral hover:text-white";

  return (
    <div
      ref={rootRef}
      role="group"
      aria-roledescription="carousel"
      aria-label="Photo gallery"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") step(1);
        if (e.key === "ArrowLeft") step(-1);
      }}
    >
      {/* Full photo */}
      <div
        className="relative aspect-[4/5] max-h-[78vh] w-full touch-pan-y overflow-hidden rounded-3xl bg-dark sm:aspect-[16/9]"
        onTouchStart={(e) => {
          touchX.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          touchX.current = null;
          if (Math.abs(dx) > SWIPE_PX) step(dx < 0 ? 1 : -1);
        }}
      >
        <div
          className="flex h-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
          style={{ transform: `translateX(-${idx * 100}%)` }}
        >
          {photos.map((p, i) => {
            // Only mount the current photo and its neighbours (wrapping).
            const gap = Math.abs(i - idx);
            const near = Math.min(gap, count - gap) <= 1;
            return (
              <div key={p.src} aria-hidden={i !== idx} className="relative h-full w-full shrink-0 overflow-hidden">
                {near && (
                  <>
                    {/* soft fill behind photos that don't match the frame */}
                    <Image src={p.src} alt="" fill sizes="64px" className="scale-110 object-cover opacity-45 blur-2xl" />
                    <Image
                      src={p.src}
                      alt={p.alt}
                      fill
                      sizes="(min-width: 1200px) 1150px, 100vw"
                      className={`object-contain transition-all duration-700 motion-reduce:transition-none ${
                        i === idx ? "scale-100 opacity-100" : "scale-95 opacity-60"
                      }`}
                    />
                  </>
                )}
              </div>
            );
          })}
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-dark/80 to-transparent px-5 pb-4 pt-16 text-sm text-cream sm:px-7 sm:pb-6">
          <p className="font-semibold">{photos[idx].alt}</p>
          <p className="shrink-0 tabular-nums text-cream/70">
            {idx + 1} / {count}
          </p>
        </div>

        <button type="button" aria-label="Previous photo" onClick={() => step(-1)} className={`${arrow} left-3 sm:left-5`}>
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button type="button" aria-label="Next photo" onClick={() => step(1)} className={`${arrow} right-3 sm:right-5`}>
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      {/* Previews */}
      <div
        ref={stripRef}
        className="relative mt-3 flex gap-2 overflow-x-auto py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {photos.map((p, i) => (
          <button
            key={p.src}
            type="button"
            aria-label={`Show photo ${i + 1}: ${p.alt}`}
            aria-current={i === idx}
            onClick={() => setIdx(i)}
            className={`relative h-16 shrink-0 overflow-hidden rounded-lg transition-all duration-500 sm:h-20 ${
              i === idx ? "w-24 opacity-100 sm:w-32" : "w-12 opacity-55 hover:opacity-100 sm:w-16"
            }`}
          >
            <Image src={p.src} alt="" fill sizes="128px" className="object-cover" />
            {i === idx && <span className="absolute inset-0 rounded-lg ring-[3px] ring-inset ring-coral" />}
          </button>
        ))}
      </div>
    </div>
  );
}
