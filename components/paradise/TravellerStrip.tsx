"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { travellers } from "@/lib/paradise";

/**
 * "Recently on the Trail" — a grid of real guest photos from recent trips.
 * Each photo has an expand action that opens a lightbox with the larger image,
 * the guest's name, the trek they walked, and prev/next navigation.
 */
export default function TravellerStrip() {
  const [open, setOpen] = useState<number | null>(null);

  const close = useCallback(() => setOpen(null), []);
  const step = useCallback(
    (dir: 1 | -1) =>
      setOpen((i) =>
        i === null ? i : (i + dir + travellers.length) % travellers.length,
      ),
    [],
  );

  // Keyboard controls + scroll lock while the lightbox is open.
  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, close, step]);

  const active = open === null ? null : travellers[open];

  return (
    <section className="border-y border-line bg-cream-deep py-20">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
        <Reveal variant="up" className="mx-auto mb-11 max-w-2xl text-center">
          <p className="eyebrow eyebrow-lined justify-center text-coral-dark flex">
            Recently On The Trail
          </p>
          <h2 className="display mt-4 text-3xl text-ink sm:text-4xl">
            Real guests, <span className="display-accent">real moments.</span>
          </h2>
          <p className="mt-4 text-[0.92rem] leading-relaxed text-ink-soft">
            Photographs sent back by travellers who walked with Paradise. Tap any
            image to see it full-size.
          </p>
        </Reveal>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
          {travellers.map((t, i) => (
            <Reveal key={t.name} variant="up" delay={Math.min(i * 0.04, 0.3)}>
              <button
                type="button"
                onClick={() => setOpen(i)}
                aria-label={`View ${t.name}'s photo from the ${t.trek}`}
                className="group relative block aspect-[4/5] w-full overflow-hidden rounded-2xl bg-dark-3"
              >
                <Image
                  src={t.photo}
                  alt={`${t.name} — ${t.trek}`}
                  fill
                  sizes="(min-width:1024px) 22vw, (min-width:640px) 30vw, 45vw"
                  className="object-cover transition-transform duration-[1.1s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.08]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/85 via-dark/10 to-transparent opacity-90 transition-opacity duration-300 group-hover:opacity-100" />

                {/* Expand affordance */}
                <span className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white/15 text-white opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100">
                  <Expand className="h-4 w-4" />
                </span>

                {/* Caption */}
                <span className="absolute inset-x-0 bottom-0 p-4 text-left">
                  <span className="flex items-center gap-2.5">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-coral text-[0.66rem] font-extrabold text-white ring-2 ring-white/70">
                      {t.initials}
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate text-[0.82rem] font-bold text-cream">
                        {t.name}
                      </span>
                      <span className="block truncate text-[0.68rem] text-cream/70">
                        {t.trek}
                      </span>
                    </span>
                  </span>
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {active && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-dark/92 p-4 backdrop-blur-sm sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={`${active.name} — ${active.trek}`}
          onClick={close}
        >
          <button
            type="button"
            aria-label="Close"
            onClick={close}
            className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full border border-white/20 text-cream transition-colors hover:border-coral hover:text-coral-bright sm:right-6 sm:top-6"
          >
            <X className="h-5 w-5" />
          </button>

          <button
            type="button"
            aria-label="Previous photo"
            onClick={(e) => {
              e.stopPropagation();
              step(-1);
            }}
            className="absolute left-3 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-white/20 text-cream transition-colors hover:border-coral hover:text-coral-bright sm:left-6"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            type="button"
            aria-label="Next photo"
            onClick={(e) => {
              e.stopPropagation();
              step(1);
            }}
            className="absolute right-3 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-white/20 text-cream transition-colors hover:border-coral hover:text-coral-bright sm:right-6"
          >
            <ChevronRight className="h-6 w-6" />
          </button>

          <figure
            className="relative flex max-h-[86vh] w-full max-w-4xl flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[3/2] w-full overflow-hidden rounded-2xl bg-dark-3">
              <Image
                src={active.photo}
                alt={`${active.name} — ${active.trek}`}
                fill
                sizes="(min-width:1024px) 56rem, 92vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-4 flex items-center justify-center gap-3 text-center">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-coral text-sm font-extrabold text-white">
                {active.initials}
              </span>
              <span className="text-left">
                <span className="block text-sm font-bold text-cream">{active.name}</span>
                <span className="block text-[0.78rem] text-cream/65">
                  {active.caption} · {active.trek}
                </span>
              </span>
            </figcaption>
          </figure>
        </div>
      )}
    </section>
  );
}
