"use client";

import {
  Children,
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

/**
 * Shared horizontal carousel used across the home page. Cards snap-scroll; the
 * prev/next controls sit at the left and right ENDS of the row (vertically
 * centred, overlaying the edge), with a soft fade at each edge so partially
 * scrolled cards taper out. Optional `loop` gently auto-advances and wraps.
 *
 * Pass each card as a child; every direct child is wrapped in a fixed-width
 * snap item (`itemClass` controls that width).
 */
export default function EdgeCarousel({
  children,
  itemClass = "w-[85vw] sm:w-[22rem]",
  loop = false,
  ariaLabel = "items",
  fade = "cream",
  className = "",
}: {
  children: ReactNode;
  itemClass?: string;
  loop?: boolean;
  ariaLabel?: string;
  /** edge-fade colour — match the section background */
  fade?: "cream" | "white" | "cream-deep";
  className?: string;
}) {
  const fadeFrom =
    fade === "white" ? "from-white" : fade === "cream-deep" ? "from-cream-deep" : "from-cream";
  const trackRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const items = Children.toArray(children);
  // For a seamless loop, render the items twice.
  const rendered = loop ? [...items, ...items] : items;

  const measure = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    if (loop) {
      setCanPrev(true);
      setCanNext(true);
    } else {
      setCanPrev(el.scrollLeft > 8);
      setCanNext(el.scrollLeft < max - 8);
    }
  }, [loop]);

  // Keep a looping track within the first copy so it can wrap forever.
  const normalize = useCallback(() => {
    const el = trackRef.current;
    if (!el || !loop) return measure();
    const half = el.scrollWidth / 2;
    if (el.scrollLeft >= half) el.scrollLeft -= half;
    else if (el.scrollLeft <= 0) el.scrollLeft += half;
    measure();
  }, [loop, measure]);

  const step = useCallback((dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-ec-item]");
    const amount = card ? card.offsetWidth + 20 : 340;
    el.scrollBy({ left: dir * amount, behavior: "smooth" });
    if (loop) window.setTimeout(normalize, 420);
  }, [loop, normalize]);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    if (loop) el.scrollLeft = 1;
    measure();
    el.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      el.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
    };
  }, [loop, measure]);

  // Auto-advance for looping carousels (paused on hover / hidden tab).
  useEffect(() => {
    if (!loop) return;
    const el = trackRef.current;
    if (!el) return;
    let paused = false;
    const onEnter = () => (paused = true);
    const onLeave = () => (paused = false);
    el.addEventListener("mouseenter", onEnter);
    el.addEventListener("mouseleave", onLeave);
    const id = window.setInterval(() => {
      if (!paused && !document.hidden) step(1);
    }, 3400);
    return () => {
      window.clearInterval(id);
      el.removeEventListener("mouseenter", onEnter);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, [loop, step]);

  const arrow =
    "pointer-events-auto absolute top-1/2 z-20 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-line bg-white text-ink shadow-[0_10px_30px_-10px_rgba(10,10,10,0.4)] transition-all duration-300 hover:border-coral hover:bg-coral hover:text-white disabled:opacity-0";

  return (
    <div className={`relative ${className}`}>
      {/* edge fades */}
      <div className={`pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r ${fadeFrom} to-transparent`} />
      <div className={`pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l ${fadeFrom} to-transparent`} />

      {/* controls at the two ends */}
      <button
        type="button"
        aria-label={`Previous ${ariaLabel}`}
        onClick={() => step(-1)}
        disabled={!canPrev}
        className={`${arrow} left-1 sm:-left-3`}
      >
        <ArrowLeft className="h-5 w-5" />
      </button>
      <button
        type="button"
        aria-label={`Next ${ariaLabel}`}
        onClick={() => step(1)}
        disabled={!canNext}
        className={`${arrow} right-1 sm:-right-3`}
      >
        <ArrowRight className="h-5 w-5" />
      </button>

      <div
        ref={trackRef}
        className="scrollbar-none flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-1 pb-4"
      >
        {rendered.map((child, i) => (
          <div key={i} data-ec-item className={`shrink-0 snap-start ${itemClass}`}>
            {child}
          </div>
        ))}
      </div>
    </div>
  );
}
