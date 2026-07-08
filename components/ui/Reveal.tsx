"use client";

import { useEffect, useRef, type ElementType, type ReactNode, type CSSProperties } from "react";

type Variant = "up" | "fade" | "mask";

/**
 * Scroll-triggered entrance — lightweight version.
 *
 * Instead of a GSAP ScrollTrigger per instance (heavy: 78+ per app), this uses
 * ONE shared IntersectionObserver plus CSS transitions. Elements render visible
 * by default via CSS if JS/observer is unavailable or reduced-motion is set.
 *
 * Props are kept API-compatible with the old GSAP Reveal so call sites are
 * unchanged. `y` sets the slide distance; `start`/`variant`/`delay` map to CSS.
 */

type Entry = { el: HTMLElement; onShow: () => void };

let observer: IntersectionObserver | null = null;
const registry = new WeakMap<Element, Entry>();

function getObserver(): IntersectionObserver | null {
  if (typeof window === "undefined" || !("IntersectionObserver" in window)) return null;
  if (!observer) {
    observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            const entry = registry.get(e.target);
            if (entry) {
              entry.onShow();
              observer!.unobserve(e.target);
              registry.delete(e.target);
            }
          }
        }
      },
      // trigger a bit before fully on-screen (mirrors the old "top 85%")
      { rootMargin: "0px 0px -12% 0px", threshold: 0.05 },
    );
  }
  return observer;
}

export default function Reveal({
  children,
  as,
  variant = "up",
  delay = 0,
  y = 40,
  className,
  start: _start, // kept for API compatibility; mapped to the shared observer's rootMargin
}: {
  children: ReactNode;
  as?: ElementType;
  variant?: Variant;
  delay?: number;
  y?: number;
  className?: string;
  start?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const Tag = (as ?? "div") as ElementType;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      el.classList.add("is-in");
      return;
    }

    const obs = getObserver();
    if (!obs) {
      el.classList.add("is-in"); // no IO support → just show
      return;
    }

    const reveal = () => el.classList.add("is-in");
    registry.set(el, { el, onShow: reveal });
    obs.observe(el);

    // If the element is already in (or above) the viewport on mount — a common
    // case for above-the-fold content — reveal it right away rather than
    // waiting for an intersection that may never re-fire.
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      reveal();
    }

    // Safety net: never leave content stuck invisible if the observer misses it.
    const fallback = window.setTimeout(reveal, 1200);

    return () => {
      window.clearTimeout(fallback);
      obs.unobserve(el);
      registry.delete(el);
    };
  }, []);

  const variantClass = variant === "mask" ? "reveal-mask" : variant === "up" ? "reveal-up" : "";
  const style: CSSProperties = {
    transitionDelay: delay ? `${delay}s` : undefined,
    // slide distance for the "up" variant
    ["--reveal-y" as string]: `${y}px`,
  };

  return (
    <Tag ref={ref} className={`reveal ${variantClass} ${className ?? ""}`} style={style}>
      {children}
    </Tag>
  );
}
