"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";

/**
 * Shared prev / next controls for every home carousel, so the buttons look and
 * behave identically wherever they appear. `align` controls placement; the
 * disabled state is optional (looping carousels can omit it).
 */
export default function CarouselArrows({
  onPrev,
  onNext,
  canPrev = true,
  canNext = true,
  label = "items",
  className = "",
}: {
  onPrev: () => void;
  onNext: () => void;
  canPrev?: boolean;
  canNext?: boolean;
  label?: string;
  className?: string;
}) {
  const base =
    "grid h-11 w-11 place-items-center rounded-full border border-line text-ink transition-all hover:border-coral hover:bg-coral hover:text-white disabled:opacity-30 disabled:hover:border-line disabled:hover:bg-transparent disabled:hover:text-ink";
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <button type="button" aria-label={`Previous ${label}`} onClick={onPrev} disabled={!canPrev} className={base}>
        <ArrowLeft className="h-4 w-4" />
      </button>
      <button type="button" aria-label={`Next ${label}`} onClick={onNext} disabled={!canNext} className={base}>
        <ArrowRight className="h-4 w-4" />
      </button>
    </div>
  );
}
