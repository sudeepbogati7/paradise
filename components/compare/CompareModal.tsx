"use client";

import Image from "next/image";
import Link from "next/link";
import { Check, X } from "lucide-react";
import type { CompareItem } from "@/lib/compare";

const factRows: { label: string; key: keyof CompareItem }[] = [
  { label: "Region", key: "region" },
  { label: "Duration", key: "duration" },
  { label: "Price", key: "price" },
  { label: "Difficulty", key: "difficulty" },
  { label: "Maximum altitude", key: "altitude" },
  { label: "Best season", key: "bestSeason" },
];

export default function CompareModal({
  items,
  onClose,
}: {
  items: [CompareItem, CompareItem];
  onClose: () => void;
}) {
  return (
    <div
      className="fixed inset-0 z-[110] flex items-end justify-center bg-dark/75 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      onMouseDown={(event) => {
        if (event.currentTarget === event.target) onClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="compare-title"
        className="max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-t-3xl bg-cream shadow-2xl sm:rounded-3xl"
      >
        <header className="sticky top-0 z-10 flex items-center justify-between border-b border-line bg-cream/95 px-5 py-4 backdrop-blur sm:px-8">
          <div>
            <p className="text-[0.65rem] font-extrabold uppercase tracking-[0.18em] text-coral-dark">
              Side by side
            </p>
            <h2 id="compare-title" className="mt-1 text-2xl font-extrabold text-ink">
              Compare journeys
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close comparison"
            className="grid h-11 w-11 place-items-center rounded-full border border-line text-ink transition-colors hover:border-coral hover:bg-coral/10"
          >
            <X className="h-5 w-5" />
          </button>
        </header>

        <div className="grid grid-cols-2 gap-px bg-line">
          {items.map((item) => (
            <article key={item.id} className="bg-cream p-4 sm:p-7">
              <div className="relative aspect-[16/10] overflow-hidden rounded-xl sm:rounded-2xl">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="(max-width: 640px) 50vw, 440px"
                  className="object-cover"
                />
              </div>
              <p className="mt-4 text-[0.62rem] font-extrabold uppercase tracking-[0.16em] text-coral-dark">
                {item.category}
              </p>
              <h3 className="mt-1 text-base font-extrabold leading-snug text-ink sm:text-2xl">
                {item.name}
              </h3>
            </article>
          ))}

          {factRows.map(({ label, key }) => (
            <div key={key} className="contents">
              {items.map((item, index) => (
                <div key={`${item.id}-${key}`} className="bg-white px-4 py-4 sm:px-7">
                  {index === 0 && (
                    <p className="mb-1 text-[0.58rem] font-extrabold uppercase tracking-[0.15em] text-muted">
                      {label}
                    </p>
                  )}
                  {index === 1 && (
                    <p className="mb-1 text-[0.58rem] font-extrabold uppercase tracking-[0.15em] text-muted sm:invisible">
                      {label}
                    </p>
                  )}
                  <p className="text-sm font-bold text-ink sm:text-base">
                    {(item[key] as string | undefined) || "On request"}
                  </p>
                </div>
              ))}
            </div>
          ))}

          {items.map((item) => (
            <article key={`${item.id}-features`} className="bg-cream p-4 sm:p-7">
              <p className="text-[0.62rem] font-extrabold uppercase tracking-[0.16em] text-muted">
                Journey highlights
              </p>
              {item.summary && (
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">{item.summary}</p>
              )}
              <ul className="mt-4 space-y-2.5">
                {item.features.length ? (
                  item.features.map((feature) => (
                    <li key={feature} className="flex gap-2 text-sm leading-relaxed text-ink">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-coral-dark" />
                      <span>{feature}</span>
                    </li>
                  ))
                ) : (
                  <li className="text-sm text-muted">A private itinerary tailored to you.</li>
                )}
              </ul>
              <Link
                href={item.href}
                className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-coral px-5 py-3 text-[0.68rem] font-extrabold uppercase tracking-[0.14em] text-ink transition-colors hover:bg-coral-dark"
              >
                View this journey
              </Link>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
