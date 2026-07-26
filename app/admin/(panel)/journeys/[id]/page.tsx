import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { updateJourneyPackage } from "@/app/actions/admin";
import JourneyForm from "@/components/admin/JourneyForm";

export default async function EditJourneyPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const { id } = await params;

  const p = await prisma.journeyPackage.findUnique({
    where: { id },
    include: { itinerary: { orderBy: { order: "asc" } } },
  });
  if (!p) notFound();

  const action = updateJourneyPackage.bind(null, p.id);

  const asArr = <T,>(v: unknown): T[] => (Array.isArray(v) ? (v as T[]) : []);

  // Re-serialize facts JSON → "Label | Value" per line
  const factsText = asArr<{ label: string; value: string }>(p.facts)
    .map((f) => `${f.label} | ${f.value}`)
    .join("\n");

  const permitsText = asArr<{ name: string; note: string; included: boolean }>(p.permits)
    .map((perm) => `${perm.name} | ${perm.note} | ${perm.included ? "yes" : "no"}`)
    .join("\n");

  const safetyText = asArr<{ title: string; body: string }>(p.safety)
    .map((s) => `${s.title} | ${s.body}`)
    .join("\n");

  return (
    <div className="max-w-5xl">
      <Link href="/admin/journeys" className="text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-muted hover:text-ink">
        ← All packages
      </Link>
      <h1 className="display mt-3 text-3xl text-ink sm:text-4xl">Edit · {p.name}</h1>
      <p className="mt-2 text-ink-soft">Changes publish immediately to the live site.</p>
      <div className="mt-8">
        <JourneyForm
          action={action}
          submitLabel="Save changes"
          initial={{
            slug: p.slug,
            name: p.name,
            country: p.country,
            kicker: p.kicker,
            region: p.region,
            days: p.days,
            price: p.price,
            hero: p.hero,
            gallery: p.gallery,
            lead: p.lead,
            overview: p.overview,
            facts: factsText,
            highlights: p.highlights,
            included: p.included,
            bestTime: p.bestTime,
            mapImage: p.mapImage ?? "",
            mapNote: p.mapNote ?? "",
            approach: (p.approach ?? []).join("\n"),
            permits: permitsText,
            safety: safetyText,
            featured: p.featured,
            published: p.published,
            itinerary: p.itinerary.map((d) => ({
              day: d.day,
              title: d.title,
              text: d.text,
              note: (d as any).note ?? null,
            })),
          }}
        />
      </div>
    </div>
  );
}
