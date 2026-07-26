import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import DeleteJourneyButton from "@/components/admin/DeleteJourneyButton";

export default async function AdminJourneysPage() {
  await requireAdmin();
  const rows = await prisma.journeyPackage.findMany({
    orderBy: [{ country: "asc" }, { createdAt: "asc" }],
    select: {
      id: true,
      slug: true,
      name: true,
      country: true,
      price: true,
      days: true,
      featured: true,
      published: true,
    },
  });

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="display text-3xl text-ink sm:text-4xl">Tibet &amp; Bhutan packages</h1>
          <p className="mt-2 text-ink-soft">{rows.length} packages. Edits go live immediately.</p>
        </div>
        <Link
          href="/admin/journeys/new"
          className="rounded-full bg-coral px-6 py-3 text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-ink transition-colors hover:bg-coral-dark"
        >
          + New package
        </Link>
      </div>

      <div className="mt-8 overflow-x-auto rounded-2xl border border-line bg-cream">
        <table className="w-full min-w-[640px] text-sm">
          <thead className="border-b border-line bg-cream-deep text-left text-[0.68rem] uppercase tracking-[0.12em] text-muted">
            <tr>
              <th className="px-4 py-3 font-semibold">Name</th>
              <th className="px-4 py-3 font-semibold">Country</th>
              <th className="px-4 py-3 font-semibold">Duration</th>
              <th className="px-4 py-3 font-semibold">Price</th>
              <th className="px-4 py-3 font-semibold">Status</th>
              <th className="px-4 py-3 text-right font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((p) => (
              <tr key={p.id} className="border-b border-line last:border-0">
                <td className="px-4 py-3">
                  <span className="font-semibold text-ink">{p.name}</span>
                  {p.featured && (
                    <span className="ml-2 rounded-full bg-coral/20 px-2 py-0.5 text-[0.58rem] font-bold uppercase tracking-[0.1em] text-[#5a7a1a]">
                      Featured
                    </span>
                  )}
                  <span className="block text-[0.72rem] text-muted">/{p.slug}</span>
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`rounded-full border px-2.5 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.12em] ${
                      p.country === "Bhutan"
                        ? "border-purple-300/40 bg-purple-100/60 text-purple-700"
                        : "border-blue-300/40 bg-blue-100/60 text-blue-700"
                    }`}
                  >
                    {p.country}
                  </span>
                </td>
                <td className="px-4 py-3 text-ink-soft">{p.days}</td>
                <td className="px-4 py-3 text-ink-soft">{p.price}</td>
                <td className="px-4 py-3">
                  <span
                    className={`rounded-full border px-2.5 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.12em] ${
                      p.published
                        ? "border-[#c5621a]/30 bg-coral/15 text-[#5a7a1a]"
                        : "border-line bg-cream-deep text-muted"
                    }`}
                  >
                    {p.published ? "Published" : "Hidden"}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center justify-end gap-3">
                    <Link
                      href={`/admin/journeys/${p.id}`}
                      className="text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-[#c5621a] hover:underline"
                    >
                      Edit
                    </Link>
                    <DeleteJourneyButton id={p.id} name={p.name} />
                  </div>
                </td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-sm text-muted">
                  No packages yet.{" "}
                  <Link href="/admin/journeys/new" className="font-semibold text-coral-dark hover:underline">
                    Create the first one
                  </Link>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
