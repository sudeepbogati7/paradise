import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import ContactRow from "@/components/admin/ContactRow";

export const metadata = { title: "Enquiries — Admin — Paradise Adventure" };

const FILTERS = ["ALL", "NEW", "READ", "REPLIED", "ARCHIVED"] as const;
type Filter = (typeof FILTERS)[number];
const FILTER_LABEL: Record<Filter, string> = {
  ALL: "All",
  NEW: "New",
  READ: "Read",
  REPLIED: "Replied",
  ARCHIVED: "Archived",
};

const dateFmt = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric" });

export default async function AdminEnquiries({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  await requireAdmin();
  const { status } = await searchParams;
  const active: Filter = (FILTERS as readonly string[]).includes(status ?? "") ? (status as Filter) : "ALL";

  const [rows, newCount] = await Promise.all([
    prisma.contactMessage.findMany({
      where: active === "ALL" ? {} : { status: active },
      orderBy: [{ status: "asc" }, { createdAt: "desc" }],
    }),
    prisma.contactMessage.count({ where: { status: "NEW" } }),
  ]);

  // resolve trek names for referenced expeditions
  const expIds = Array.from(new Set(rows.map((r) => r.expeditionId).filter(Boolean))) as string[];
  const exps = expIds.length
    ? await prisma.expedition.findMany({ where: { id: { in: expIds } }, select: { id: true, name: true } })
    : [];
  const nameById = new Map(exps.map((e) => [e.id, e.name]));

  // For rows that only carry the free-text "mountaineering" choice, show a label.
  const label = (r: (typeof rows)[number]) => {
    if (r.expeditionId) return nameById.get(r.expeditionId) ?? null;
    if (r.trek === "mountaineering") return "Mountaineering / a peak";
    return null;
  };

  return (
    <div>
      <p className="eyebrow text-[#c5621a]">Contact form</p>
      <h1 className="display mt-2 text-3xl text-ink sm:text-4xl">Enquiries</h1>
      <p className="mt-2 text-ink-soft">
        Messages from the homepage contact form. {newCount} new. Reply by email and mark them off as you go.
      </p>

      <div className="mt-6 flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <Link
            key={f}
            href={f === "ALL" ? "/admin/enquiries" : `/admin/enquiries?status=${f}`}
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
          No enquiries {active !== "ALL" ? `in “${FILTER_LABEL[active]}”` : "yet"}.
        </div>
      ) : (
        <div className="mt-6 space-y-4">
          {rows.map((r) => (
            <ContactRow
              key={r.id}
              msg={{
                id: r.id,
                name: r.name,
                email: r.email,
                trekName: label(r),
                preferredMonth: r.preferredMonth,
                groupSize: r.groupSize,
                message: r.message,
                status: r.status,
                date: dateFmt.format(r.createdAt),
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
