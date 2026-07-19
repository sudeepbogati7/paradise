"use client";

import {
  Children,
  useCallback,
  useEffect,
  useRef,
  type ReactNode,
} from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

/**
 * Shared horizontal carousel used across the home page. The track scrolls
 * CONTINUOUSLY (an endless marquee) rather than one card at a time — it drifts
 * left forever, seamlessly wrapping because the items are rendered twice. It
 * pauses while hovered so cards can be read/clicked, and the prev/next controls
 * at the two ends nudge the drift (and briefly reverse it). Soft fades taper
 * each edge.
 *
 * Pass each card as a child; every direct child is wrapped in a fixed-width
 * item (`itemClass` controls that width).
 */
export default function EdgeCarousel({
  children,
  itemClass = "w-[85vw] sm:w-[22rem]",
  ariaLabel = "items",
  fade = "cream",
  className = "",
  /** base drift speed in px/sec */
  speed = 40,
  /** drift right→left by default; reverse runs left→right */
  reverse = false,
  /** break out of the parent container to span the full viewport width */
  fullWidth = false,
}: {
  children: ReactNode;
  itemClass?: string;
  /** kept for API compatibility; the carousel always loops now */
  loop?: boolean;
  ariaLabel?: string;
  /** edge-fade colour — match the section background */
  fade?: "cream" | "white" | "cream-deep";
  className?: string;
  speed?: number;
  reverse?: boolean;
  fullWidth?: boolean;
}) {
  const fadeFrom =
    fade === "white" ? "from-white" : fade === "cream-deep" ? "from-cream-deep" : "from-cream";
  const trackRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef(0);
  const halfRef = useRef(0);
  const pausedRef = useRef(false);
  // extra velocity from a button press (px/sec), decays back to 0
  const nudgeRef = useRef(0);
  const items = Children.toArray(children);
  // Render the items twice so the drift can wrap seamlessly at the halfway point.
  const rendered = [...items, ...items];

  const measure = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    halfRef.current = el.scrollWidth / 2;
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    measure();
    window.addEventListener("resize", measure);

    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const half = halfRef.current || 1;

      // base drift only when not paused / tab visible; nudge always applies + decays
      const dir = reverse ? -1 : 1;
      const base = pausedRef.current || document.hidden ? 0 : speed * dir;
      const v = base + nudgeRef.current;
      // decay the nudge toward 0
      nudgeRef.current *= Math.pow(0.001, dt); // ~exp decay
      if (Math.abs(nudgeRef.current) < 0.5) nudgeRef.current = 0;

      let next = offsetRef.current + v * dt;
      // wrap within [0, half)
      next = ((next % half) + half) % half;
      offsetRef.current = next;
      el.style.transform = `translate3d(${-next}px,0,0)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", measure);
    };
  }, [measure, speed, reverse]);

  const onEnter = () => (pausedRef.current = true);
  const onLeave = () => (pausedRef.current = false);

  // A button press adds a burst of velocity in the given direction.
  const nudge = useCallback((dir: 1 | -1) => {
    // dir 1 = advance (move content left faster); -1 = go back (reverse briefly)
    nudgeRef.current = dir * 900;
  }, []);

  const arrow =
    "pointer-events-auto absolute top-1/2 z-20 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-line bg-white text-ink shadow-[0_10px_30px_-10px_rgba(10,10,10,0.4)] transition-all duration-300 hover:border-coral hover:bg-coral hover:text-white";
  // Full-bleed: break out of the parent container to span the viewport width.
  const bleed = fullWidth ? "relative left-1/2 w-screen -translate-x-1/2" : "";
  const fadeW = fullWidth ? "w-24" : "w-16";

  return (
    <div className={`relative ${bleed} ${className}`}>
      {/* edge fades */}
      <div className={`pointer-events-none absolute inset-y-0 left-0 z-10 ${fadeW} bg-gradient-to-r ${fadeFrom} to-transparent`} />
      <div className={`pointer-events-none absolute inset-y-0 right-0 z-10 ${fadeW} bg-gradient-to-l ${fadeFrom} to-transparent`} />

      {/* controls at the two ends */}
      <button
        type="button"
        aria-label={`Previous ${ariaLabel}`}
        onClick={() => nudge(-1)}
        className={`${arrow} ${fullWidth ? "left-4 sm:left-6" : "left-1 sm:-left-3"}`}
      >
        <ArrowLeft className="h-5 w-5" />
      </button>
      <button
        type="button"
        aria-label={`Next ${ariaLabel}`}
        onClick={() => nudge(1)}
        className={`${arrow} ${fullWidth ? "right-4 sm:right-6" : "right-1 sm:-right-3"}`}
      >
        <ArrowRight className="h-5 w-5" />
      </button>

      {/* viewport */}
      <div
        className={`overflow-hidden py-2 ${fullWidth ? "px-0" : "px-1"}`}
        onMouseEnter={onEnter}
        onMouseLeave={onLeave}
      >
        <div ref={trackRef} className="flex w-max gap-5 will-change-transform">
          {rendered.map((child, i) => (
            <div key={i} className={`shrink-0 ${itemClass}`} aria-hidden={i >= items.length}>
              {child}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
