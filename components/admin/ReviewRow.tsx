"use client";

import { useState, useTransition } from "react";
import { Star } from "lucide-react";
import { setReviewStatus, deleteReview, adminUpdateReview, type ReviewState } from "@/app/actions/reviews";

type Review = {
  id: string;
  rating: number;
  title: string | null;
  body: string;
  status: "PENDING" | "PUBLISHED" | "HIDDEN";
  authorName: string;
  expeditionName: string;
  date: string;
};

const statusStyle: Record<string, string> = {
  PENDING: "bg-saffron/15 text-saffron ring-saffron/25",
  PUBLISHED: "bg-alpine/10 text-alpine ring-alpine/25",
  HIDDEN: "bg-ink/5 text-muted ring-line",
};

const field = "w-full rounded-xl border border-line bg-cream px-4 py-2.5 text-sm text-ink outline-none focus:border-ink";

export default function ReviewRow({ review }: { review: Review }) {
  const [pending, start] = useTransition();
  const [editing, setEditing] = useState(false);
  const [err, setErr] = useState("");

  const status = (s: Review["status"]) => start(() => void setReviewStatus(review.id, s));
  const remove = () => {
    if (confirm("Delete this review permanently?")) start(() => void deleteReview(review.id));
  };

  async function saveEdit(formData: FormData) {
    setErr("");
    const res: ReviewState = await adminUpdateReview(review.id, undefined, formData);
    if (res?.error) setErr(res.error);
    else setEditing(false);
  }

  return (
    <div className="rounded-2xl border border-line bg-cream p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex text-[#c5621a]">
              {Array.from({ length: review.rating }).map((_, i) => (
                <Star key={i} className="h-3.5 w-3.5 fill-current" />
              ))}
            </span>
            <span className={`rounded-full px-2.5 py-0.5 text-[0.6rem] font-semibold uppercase tracking-[0.1em] ring-1 ${statusStyle[review.status]}`}>
              {review.status}
            </span>
          </div>
          <p className="mt-2 text-sm font-semibold text-ink">
            {review.authorName} · <span className="font-normal text-ink-soft">{review.expeditionName}</span>
          </p>
          <p className="text-[0.72rem] text-muted">{review.date}</p>
        </div>
      </div>

      {editing ? (
        <form action={saveEdit} className="mt-4 space-y-3">
          <label className="block">
            <span className="mb-1 block text-[0.66rem] font-semibold uppercase tracking-[0.12em] text-muted">Rating (1–5)</span>
            <input name="rating" type="number" min={1} max={5} defaultValue={review.rating} className={`${field} w-24`} />
          </label>
          <input name="title" defaultValue={review.title ?? ""} className={field} placeholder="Title (optional)" />
          <textarea name="body" defaultValue={review.body} rows={4} className={`${field} resize-none`} />
          {err && <p className="text-sm text-danger">{err}</p>}
          <div className="flex gap-2">
            <button type="submit" disabled={pending} className="rounded-full bg-ink px-5 py-2 text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-cream hover:bg-coral hover:text-ink disabled:opacity-60">Save</button>
            <button type="button" onClick={() => setEditing(false)} className="rounded-full border border-line px-5 py-2 text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-ink-soft hover:text-ink">Cancel</button>
          </div>
        </form>
      ) : (
        <>
          {review.title && <p className="mt-3 font-semibold text-ink">{review.title}</p>}
          <p className="mt-1 leading-relaxed text-ink-soft">{review.body}</p>

          <div className="mt-4 flex flex-wrap gap-2 border-t border-line pt-4">
            {review.status !== "PUBLISHED" && (
              <button onClick={() => status("PUBLISHED")} disabled={pending} className="rounded-full bg-alpine px-4 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.1em] text-white hover:opacity-90 disabled:opacity-60">Publish</button>
            )}
            {review.status !== "HIDDEN" && (
              <button onClick={() => status("HIDDEN")} disabled={pending} className="rounded-full border border-line px-4 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.1em] text-ink-soft hover:border-ink hover:text-ink disabled:opacity-60">Hide</button>
            )}
            {review.status !== "PENDING" && (
              <button onClick={() => status("PENDING")} disabled={pending} className="rounded-full border border-line px-4 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.1em] text-ink-soft hover:border-ink hover:text-ink disabled:opacity-60">Mark pending</button>
            )}
            <button onClick={() => setEditing(true)} className="rounded-full border border-line px-4 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.1em] text-ink-soft hover:border-ink hover:text-ink">Edit</button>
            <button onClick={remove} disabled={pending} className="rounded-full border border-danger/30 px-4 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.1em] text-danger hover:bg-danger/5 disabled:opacity-60">Delete</button>
          </div>
        </>
      )}
    </div>
  );
}
