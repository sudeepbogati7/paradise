import Link from "next/link";
import { Star } from "lucide-react";
import { requireUser } from "@/lib/auth";
import { getUserReviewState } from "@/lib/reviews";

export const metadata = { title: "My reviews — Paradise Adventure" };

const dateFmt = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric" });

const statusStyle: Record<string, string> = {
  PENDING: "bg-saffron/15 text-saffron ring-saffron/25",
  PUBLISHED: "bg-alpine/10 text-alpine ring-alpine/25",
  HIDDEN: "bg-ink/5 text-muted ring-line",
};
const statusLabel: Record<string, string> = {
  PENDING: "Awaiting approval",
  PUBLISHED: "Published",
  HIDDEN: "Not shown",
};

const path = (kind: string, slug: string) => `/${kind === "PEAK" ? "mountaineering" : "treks"}/${slug}`;

export default async function AccountReviews() {
  const user = await requireUser("/account/reviews");
  const { mine, pending } = await getUserReviewState(user.id);

  return (
    <div className="space-y-10">
      {/* pending review — the user's booked trips not yet reviewed */}
      <section>
        <h2 className="display text-2xl text-ink">Your trips to review</h2>
        <p className="mt-1 text-ink-soft">Trips you&apos;ve booked with us — tell others how they went. You can review any trek or peak from its page too.</p>

        {pending.length === 0 ? (
          <div className="mt-5 rounded-2xl border border-dashed border-line bg-cream p-8 text-center text-ink-soft">
            No booked trips waiting for a review. Browse{" "}
            <Link href="/treks" className="font-semibold text-[#c5621a] hover:underline">treks</Link> or{" "}
            <Link href="/mountaineering" className="font-semibold text-[#c5621a] hover:underline">peaks</Link> to review any trip.
          </div>
        ) : (
          <ul className="mt-5 space-y-3">
            {pending.map((e) => (
              <li key={e.id} className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-line bg-cream p-5">
                <div>
                  <p className="display text-lg text-ink">{e.name}</p>
                  <p className="text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-muted">Ready to review</p>
                </div>
                <Link
                  href={`${path(e.kind, e.slug)}#reviews`}
                  className="rounded-full bg-coral px-6 py-2.5 text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-ink transition-colors hover:bg-coral-dark"
                >
                  Write a review
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* my reviews */}
      <section>
        <h2 className="display text-2xl text-ink">My reviews</h2>
        {mine.length === 0 ? (
          <div className="mt-5 rounded-2xl border border-dashed border-line bg-cream p-8 text-center text-ink-soft">
            You haven&apos;t written any reviews yet.
          </div>
        ) : (
          <ul className="mt-5 space-y-3">
            {mine.map((r) => (
              <li key={r.id} className="rounded-2xl border border-line bg-cream p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="flex text-[#c5621a]">
                        {Array.from({ length: r.rating }).map((_, i) => (
                          <Star key={i} className="h-3.5 w-3.5 fill-current" />
                        ))}
                      </span>
                      <span className={`rounded-full px-2.5 py-0.5 text-[0.6rem] font-semibold uppercase tracking-[0.1em] ring-1 ${statusStyle[r.status]}`}>
                        {statusLabel[r.status]}
                      </span>
                    </div>
                    <Link href={path(r.expedition.kind, r.expedition.slug)} className="display mt-2 block text-lg text-ink hover:text-[#c5621a]">
                      {r.expedition.name}
                    </Link>
                    <p className="text-[0.72rem] text-muted">{dateFmt.format(r.createdAt)}</p>
                  </div>
                  <Link
                    href={`${path(r.expedition.kind, r.expedition.slug)}#reviews`}
                    className="shrink-0 rounded-full border border-line px-5 py-2 text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-ink-soft transition-colors hover:border-ink hover:text-ink"
                  >
                    Edit
                  </Link>
                </div>
                {r.title && <p className="mt-3 font-semibold text-ink">{r.title}</p>}
                <p className="mt-1 leading-relaxed text-ink-soft">{r.body}</p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
