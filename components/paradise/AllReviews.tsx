"use client";

import { useMemo, useState } from "react";
import { Star } from "lucide-react";
import { GoogleIcon, TripadvisorIcon } from "@/components/ui/icons";
import ReviewCard from "./ReviewCard";
import { platformReviews, reviewPlatforms, type ReviewSource } from "@/lib/paradise";

type Filter = "all" | ReviewSource;

const FILTERS: { key: Filter; label: string }[] = [
  { key: "all", label: "All Reviews" },
  { key: "tripadvisor", label: "TripAdvisor" },
  { key: "google", label: "Google" },
];

/**
 * Full reviews explorer for the /reviews page — a platform summary bar, a
 * source filter, and a masonry-ish grid of every curated platform review.
 */
export default function AllReviews() {
  const [filter, setFilter] = useState<Filter>("all");

  const shown = useMemo(
    () =>
      filter === "all"
        ? platformReviews
        : platformReviews.filter((r) => r.source === filter),
    [filter],
  );

  return (
    <div>
      {/* Platform summary bar */}
      <div className="grid gap-5 sm:grid-cols-2">
        {reviewPlatforms.map((p) => {
          const isGoogle = p.key === "google";
          const starCls = isGoogle
            ? "fill-[#0f9d58] text-[#0f9d58]"
            : "fill-saffron text-saffron";
          return (
            <div
              key={p.key}
              className="flex items-center gap-4 rounded-2xl border border-line bg-white p-6"
            >
              {isGoogle ? (
                <GoogleIcon className="h-9 w-9" />
              ) : (
                <TripadvisorIcon className="h-9 w-9 text-tripadvisor" />
              )}
              <div>
                <p className="display text-xl text-ink">{p.label}</p>
                <span className="mt-1 flex items-center gap-2">
                  <span className="text-lg font-extrabold text-ink">{p.rating}</span>
                  <span className="flex items-center gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className={`h-4 w-4 ${starCls}`} />
                    ))}
                  </span>
                </span>
                <p className="mt-1 text-[0.78rem] text-muted">{p.count}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Filter */}
      <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2.5">
          {FILTERS.map((f) => {
            const on = f.key === filter;
            return (
              <button
                key={f.key}
                type="button"
                onClick={() => setFilter(f.key)}
                className={`rounded-full px-5 py-2.5 text-[0.74rem] font-extrabold uppercase tracking-[0.12em] transition-all duration-300 ${
                  on
                    ? "bg-coral text-white shadow-[0_10px_26px_var(--orange-glow)]"
                    : "border border-line bg-white text-ink-soft hover:border-coral/50 hover:text-ink"
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>
        <p className="text-[0.82rem] font-semibold text-muted">
          <span className="font-extrabold text-ink">{shown.length}</span> reviews
        </p>
      </div>

      {/* Grid */}
      <div className="mt-8 grid items-start gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((r, i) => (
          <ReviewCard key={`${r.author}-${i}`} review={r} />
        ))}
      </div>
    </div>
  );
}
