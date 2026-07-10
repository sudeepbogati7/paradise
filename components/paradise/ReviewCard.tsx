import { Star } from "lucide-react";
import { GoogleIcon, TripadvisorIcon } from "@/components/ui/icons";
import type { PlatformReview } from "@/lib/paradise";

/**
 * A single platform review card (shared by the home reviews section and the
 * full /reviews page). Star colour follows the source: gold for TripAdvisor,
 * emerald for Google — matching each platform's own styling.
 */
export default function ReviewCard({
  review,
  className = "",
}: {
  review: PlatformReview;
  className?: string;
}) {
  const isGoogle = review.source === "google";
  const starCls = isGoogle ? "fill-[#0f9d58] text-[#0f9d58]" : "fill-saffron text-saffron";
  const avatarBg = isGoogle ? "bg-[#0f9d58]" : "bg-coral";

  return (
    <div
      className={`flex h-full flex-col rounded-2xl border border-line bg-white p-6 transition-shadow duration-300 hover:shadow-[0_18px_44px_rgba(10,10,10,0.08)] ${className}`}
    >
      <div className="flex items-center gap-3">
        <span
          className={`grid h-11 w-11 shrink-0 place-items-center rounded-full text-[0.82rem] font-extrabold text-white ${avatarBg}`}
        >
          {review.initials}
        </span>
        <div className="min-w-0">
          <p className="truncate text-[0.9rem] font-bold text-ink">{review.author}</p>
          <span className="mt-0.5 flex items-center gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`h-3.5 w-3.5 ${i < review.rating ? starCls : "text-line"}`}
              />
            ))}
          </span>
        </div>
        <span className="ml-auto shrink-0 opacity-80">
          {isGoogle ? (
            <GoogleIcon className="h-5 w-5" />
          ) : (
            <TripadvisorIcon className="h-5 w-5 text-tripadvisor" />
          )}
        </span>
      </div>

      {review.title && (
        <h3 className="display mt-4 text-lg leading-snug text-ink">{review.title}</h3>
      )}
      <p className="mt-2 flex-1 text-[0.88rem] leading-relaxed text-ink-soft">
        {review.body}
      </p>
      {review.trek && (
        <p className="mt-4 border-t border-line pt-3 text-[0.68rem] font-extrabold uppercase tracking-[0.16em] text-muted">
          {review.trek}
        </p>
      )}
    </div>
  );
}
