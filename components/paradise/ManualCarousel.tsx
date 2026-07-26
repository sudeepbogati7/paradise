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
 * Manual snap carousel. It never auto-advances; each arrow press moves one
 * complete card plus the track gap.
 */
export default function ManualCarousel({
  children,
  itemClass = "w-[85vw] sm:w-[22rem]",
  ariaLabel = "items",
  fade = "cream",
  className = "",
  fullWidth = false,
}: {
  children: ReactNode;
  itemClass?: string;
  ariaLabel?: string;
  fade?: "cream" | "white" | "cream-deep";
  className?: string;
  fullWidth?: boolean;
}) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const [canPrevious, setCanPrevious] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const items = Children.toArray(children);

  const updateEdges = useCallback(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    setCanPrevious(viewport.scrollLeft > 4);
    setCanNext(
      viewport.scrollLeft + viewport.clientWidth <
        viewport.scrollWidth - 4,
    );
  }, []);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    updateEdges();
    const observer = new ResizeObserver(updateEdges);
    observer.observe(viewport);
    return () => observer.disconnect();
  }, [updateEdges]);

  const move = (direction: 1 | -1) => {
    const viewport = viewportRef.current;
    const firstItem = viewport?.querySelector<HTMLElement>(
      "[data-manual-item]",
    );
    if (!viewport || !firstItem) return;
    const styles = getComputedStyle(viewport);
    const gap = Number.parseFloat(styles.columnGap || styles.gap || "0");
    viewport.scrollBy({
      left: direction * (firstItem.offsetWidth + gap),
      behavior: "smooth",
    });
  };

  const fadeFrom =
    fade === "white"
      ? "from-white"
      : fade === "cream-deep"
        ? "from-cream-deep"
        : "from-cream";
  const bleed = fullWidth
    ? "relative left-1/2 w-[100dvw] -translate-x-1/2"
    : "";
  const fadeWidth = fullWidth ? "w-24" : "w-16";
  const arrow =
    "pointer-events-auto absolute top-1/2 z-20 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-line bg-white text-ink shadow-[0_10px_30px_-10px_rgba(10,10,10,0.4)] transition-all duration-300 hover:border-coral hover:bg-coral hover:text-white disabled:pointer-events-none disabled:opacity-30";

  return (
    <div
      className={`relative ${bleed} ${className}`}
      aria-label={ariaLabel}
    >
      <div
        className={`pointer-events-none absolute inset-y-0 left-0 z-10 ${fadeWidth} bg-gradient-to-r ${fadeFrom} to-transparent`}
      />
      <div
        className={`pointer-events-none absolute inset-y-0 right-0 z-10 ${fadeWidth} bg-gradient-to-l ${fadeFrom} to-transparent`}
      />

      <button
        type="button"
        aria-label={`Previous ${ariaLabel}`}
        disabled={!canPrevious}
        onClick={() => move(-1)}
        className={`${arrow} ${fullWidth ? "left-4 sm:left-6" : "left-1 sm:-left-3"}`}
      >
        <ArrowLeft className="h-5 w-5" />
      </button>
      <button
        type="button"
        aria-label={`Next ${ariaLabel}`}
        disabled={!canNext}
        onClick={() => move(1)}
        className={`${arrow} ${fullWidth ? "right-4 sm:right-6" : "right-1 sm:-right-3"}`}
      >
        <ArrowRight className="h-5 w-5" />
      </button>

      <div
        ref={viewportRef}
        onScroll={updateEdges}
        className={`scrollbar-none flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth py-2 ${fullWidth ? "px-4 sm:px-6" : "px-1"}`}
      >
        {items.map((child, index) => (
          <div
            key={index}
            data-manual-item
            className={`shrink-0 snap-start ${itemClass}`}
          >
            {child}
          </div>
        ))}
      </div>
    </div>
  );
}

