import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import JourneyDetail from "@/components/sections/JourneyDetail";
import { getJourneyPackageBySlug, getAllJourneyPackageSlugs } from "@/lib/journeyPackages";
import { resolvePermits, resolveSafety } from "@/lib/expeditionContent";

// DB-driven → always render fresh
export const dynamic = "force-dynamic";

export async function generateStaticParams() {
  const slugs = await getAllJourneyPackageSlugs();
  return slugs.map((s) => ({ slug: s }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const pkg = await getJourneyPackageBySlug(slug);
  if (!pkg) return { title: "Journey not found — Paradise Adventure" };
  return { title: `${pkg.name} — Paradise Adventure`, description: pkg.lead };
}

export default async function JourneyTripPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const pkg = await getJourneyPackageBySlug(slug);
  if (!pkg) notFound();

  return (
    <>
      <Navbar overDark subpage />
      <JourneyDetail data={pkg} />
      <Footer />
    </>
  );
}
