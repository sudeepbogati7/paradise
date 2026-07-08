import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import ReviewRow from "@/components/admin/ReviewRow";

export const metadata = { title: "Reviews — Admin — Paradise Adventure" };

const FILTERS = ["ALL", "PENDING", "PUBLISHED", "HIDDEN"] as const;
type Filter = (typeof FILTERS)[number];
const FILTER_LABEL: Record<Filter, string> = {
  ALL: "All",
  PENDING: "Pending",
  PUBLISHED: "Published",
  HIDDEN: "Hidden",
};

const dateFmt = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric" });

export default async function AdminReviews({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  await requireAdmin();
  const { status } = await searchParams;
  const active: Filter = (FILTERS as readonly string[]).includes(status ?? "") ? (status as Filter) : "ALL";

  const rows = await prisma.review.findMany({
    where: active === "ALL" ? {} : { status: active },
    orderBy: [{ status: "asc" }, { createdAt: "desc" }],
    select: {
      id: true,
      rating: true,
      title: true,
      body: true,
      status: true,
      createdAt: true,
      user: { select: { name: true, email: true } },
      expedition: { select: { name: true } },
    },
  });

  const pendingCount = await prisma.review.count({ where: { status: "PENDING" } });

  return (
    <div>
      <p className="eyebrow text-[#c5621a]">Moderation</p>
      <h1 className="display mt-2 text-3xl text-ink sm:text-4xl">Reviews</h1>
      <p className="mt-2 text-ink-soft">
        Approve, hide, edit or remove traveller reviews. {pendingCount} awaiting approval.
      </p>

      {/* filters */}
      <div className="mt-6 flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <Link
            key={f}
            href={f === "ALL" ? "/admin/reviews" : `/admin/reviews?status=${f}`}
            className={`rounded-full border px-4 py-1.5 text-[0.72rem] font-semibold uppercase tracking-[0.1em] transition-colors ${
              active === f ? "border-coral bg-coral text-ink" : "border-line text-ink-soft hover:border-coral"
            }`}
          >
            {FILTER_LABEL[f]}
          </Link>
        ))}
      </div>

      {rows.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-line bg-cream p-10 text-center text-ink-soft">
          No reviews {active !== "ALL" ? `in “${FILTER_LABEL[active]}”` : "yet"}.
        </div>
      ) : (
        <div className="mt-6 space-y-4">
          {rows.map((r) => (
            <ReviewRow
              key={r.id}
              review={{
                id: r.id,
                rating: r.rating,
                title: r.title,
                body: r.body,
                status: r.status,
                authorName: r.user.name ?? r.user.email,
                expeditionName: r.expedition.name,
                date: dateFmt.format(r.createdAt),
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
