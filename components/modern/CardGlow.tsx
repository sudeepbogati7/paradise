"use client";

import { useCallback, useRef, type ReactNode } from "react";

interface CardGlowProps {
  children: ReactNode;
  className?: string;
  /** rounded-corner radius in px (match the card inside) */
  radius?: number;
  /** rgb triplet for the glow colour, e.g. "240 123 29" (brand orange) */
  glow?: string;
  /** add the top→bottom sheen sweep across the card */
  sheen?: boolean;
  /** seconds between sheen sweeps */
  sheenDuration?: number;
  /** delay the sheen so a row of cards shimmers out of phase */
  sheenDelay?: number;
}

/**
 * CardGlow — a premium shell for light cards. A soft brand-orange glow rests
 * on the border and a cursor-tracked highlight follows the pointer, brightening
 * on hover. Unlike the dark BorderGlow, this keeps the card's own light surface
 * so text stays readable; it only decorates the edge + optional sheen sweep.
 */
export default function CardGlow({
  children,
  className = "",
  radius = 16,
  glow = "240 123 29",
  sheen = true,
  sheenDuration = 6,
  sheenDelay = 0,
}: CardGlowProps) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${((e.clientX - r.left) / r.width) * 100}%`);
    el.style.setProperty("--my", `${((e.clientY - r.top) / r.height) * 100}%`);
  }, []);

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      className={`group/glow relative isolate h-full ${className}`}
      style={
        {
          borderRadius: `${radius}px`,
          "--glow": glow,
          "--sheen-dur": `${sheenDuration}s`,
          "--sheen-delay": `${sheenDelay}s`,
        } as React.CSSProperties
      }
    >
      {/* resting + hover edge glow */}
      <span
        aria-hidden
        className="pointer-events-none absolute -inset-px -z-10 rounded-[inherit] opacity-40 blur-[6px] transition-opacity duration-500 group-hover/glow:opacity-100"
        style={{
          background: `linear-gradient(140deg, rgb(var(--glow) / 0.55), rgb(var(--glow) / 0.05) 40%, transparent 65%, rgb(var(--glow) / 0.45))`,
        }}
      />
      {/* cursor-tracked highlight (only visible on hover) */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover/glow:opacity-100"
        style={{
          background: `radial-gradient(180px circle at var(--mx, 50%) var(--my, 0%), rgb(var(--glow) / 0.28), transparent 60%)`,
        }}
      />
      {/* the card itself, clipped so the sheen stays inside */}
      <div
        className={`relative h-full overflow-hidden rounded-[inherit] ${sheen ? "shine-card" : ""}`}
      >
        {children}
      </div>
    </div>
  );
}
