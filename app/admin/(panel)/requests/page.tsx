import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import RequestRow from "@/components/admin/RequestRow";

export const metadata = { title: "Requests — Admin — Paradise Adventure" };

const FILTERS = ["ALL", "NEW", "IN_PROGRESS", "CONVERTED", "CLOSED"] as const;
type Filter = (typeof FILTERS)[number];
const FILTER_LABEL: Record<Filter, string> = {
  ALL: "All",
  NEW: "New",
  IN_PROGRESS: "In progress",
  CONVERTED: "Converted",
  CLOSED: "Closed",
};

const dateFmt = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric" });

export default async function AdminRequests({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  await requireAdmin();
  const { status } = await searchParams;
  const active: Filter = (FILTERS as readonly string[]).includes(status ?? "") ? (status as Filter) : "ALL";

  const [rows, newCount] = await Promise.all([
    prisma.privateTrekRequest.findMany({
      where: active === "ALL" ? {} : { status: active },
      orderBy: [{ status: "asc" }, { createdAt: "desc" }],
    }),
    prisma.privateTrekRequest.count({ where: { status: "NEW" } }),
  ]);

  // resolve trek names for referenced expeditions
  const expIds = Array.from(new Set(rows.map((r) => r.expeditionId).filter(Boolean))) as string[];
  const exps = expIds.length
    ? await prisma.expedition.findMany({ where: { id: { in: expIds } }, select: { id: true, name: true } })
    : [];
  const nameById = new Map(exps.map((e) => [e.id, e.name]));

  return (
    <div>
      <p className="eyebrow text-[#c5621a]">Enquiries</p>
      <h1 className="display mt-2 text-3xl text-ink sm:text-4xl">Private trek requests</h1>
      <p className="mt-2 text-ink-soft">
        Tailor-made enquiries from the site. {newCount} new. Convert one into a booking once you&apos;ve agreed the plan.
      </p>

      <div className="mt-6 flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <Link
            key={f}
            href={f === "ALL" ? "/admin/requests" : `/admin/requests?status=${f}`}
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
          No requests {active !== "ALL" ? `in “${FILTER_LABEL[active]}”` : "yet"}.
        </div>
      ) : (
        <div className="mt-6 space-y-4">
          {rows.map((r) => (
            <RequestRow
              key={r.id}
              req={{
                id: r.id,
                name: r.name,
                email: r.email,
                phone: r.phone,
                preferredDate: r.preferredDate,
                groupSize: r.groupSize,
                budgetUSD: r.budgetUSD,
                message: r.message,
                status: r.status,
                trekName: r.expeditionId ? nameById.get(r.expeditionId) ?? null : null,
                bookingId: r.bookingId,
                date: dateFmt.format(r.createdAt),
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
