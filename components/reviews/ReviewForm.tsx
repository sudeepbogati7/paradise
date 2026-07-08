"use client";

import { useActionState, useState } from "react";
import { Star } from "lucide-react";
import { submitReview, type ReviewState } from "@/app/actions/reviews";

const field =
  "w-full rounded-xl border border-line bg-cream px-4 py-2.5 text-sm text-ink outline-none transition-colors placeholder:text-muted focus:border-ink";

export default function ReviewForm({
  expeditionId,
  alreadyReviewed = false,
}: {
  expeditionId: string;
  alreadyReviewed?: boolean;
}) {
  const [state, action, pending] = useActionState<ReviewState, FormData>(submitReview, undefined);
  const [rating, setRating] = useState(5);
  const [hover, setHover] = useState(0);

  return (
    <div className="rounded-2xl border border-line bg-cream-deep p-6">
      <h3 className="display text-xl text-ink">{alreadyReviewed ? "Update your review" : "Write a review"}</h3>
      <p className="mt-1 text-sm text-ink-soft">
        Share your experience of this trip. Reviews are published once our team approves them.
      </p>

      {state?.ok && (
        <p className="mt-4 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm font-medium text-green-700">
          Thanks! Your review has been submitted for approval.
        </p>
      )}
      {state?.error && (
        <p className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
          {state.error}
        </p>
      )}

      <form action={action} className="mt-5 space-y-4">
        <input type="hidden" name="expeditionId" value={expeditionId} />
        <input type="hidden" name="rating" value={rating} />

        <div>
          <span className="mb-1.5 block text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-muted">Your rating</span>
          <div className="flex gap-1">
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setRating(n)}
                onMouseEnter={() => setHover(n)}
                onMouseLeave={() => setHover(0)}
                aria-label={`${n} star${n > 1 ? "s" : ""}`}
                className="p-0.5"
              >
                <Star
                  className={`h-7 w-7 transition-colors ${(hover || rating) >= n ? "fill-[#c5621a] text-[#c5621a]" : "text-line"}`}
                />
              </button>
            ))}
          </div>
        </div>

        <label className="block">
          <span className="mb-1.5 block text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-muted">Title (optional)</span>
          <input name="title" className={field} placeholder="Trip of a lifetime" maxLength={120} />
        </label>

        <label className="block">
          <span className="mb-1.5 block text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-muted">Your review</span>
          <textarea name="body" rows={4} required className={`${field} resize-none`} placeholder="What stood out — the guides, the route, the pacing?" />
        </label>

        <button
          type="submit"
          disabled={pending}
          className="rounded-full bg-ink px-7 py-3 text-[0.74rem] font-semibold uppercase tracking-[0.16em] text-cream transition-colors hover:bg-coral hover:text-ink disabled:opacity-60"
        >
          {pending ? "Submitting…" : alreadyReviewed ? "Update review" : "Submit review"}
        </button>
      </form>
    </div>
  );
}
