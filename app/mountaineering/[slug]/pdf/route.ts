import { getPeakBySlug } from "@/lib/expeditions";
import { buildExpeditionPdf } from "@/lib/pdf";

export const dynamic = "force-dynamic";

export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const peak = await getPeakBySlug(slug);
  if (!peak) return new Response("Not found", { status: 404 });

  const bytes = await buildExpeditionPdf(peak, {
    notIncluded: peak.notIncluded,
    availableDates: peak.availableDates,
  });

  return new Response(Buffer.from(bytes), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="paradise-adventure-${slug}.pdf"`,
      "Cache-Control": "no-store",
    },
  });
}
