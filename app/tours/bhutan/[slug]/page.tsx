import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import JourneyDetail from "@/components/sections/JourneyDetail";
import { getJourneyPackageBySlug, getAllJourneyPackageSlugs } from "@/lib/journeyPackages";

// Dynamic content from DB
export const dynamic = "force-dynamic";

export async function generateStaticParams() {
  const slugs = await getAllJourneyPackageSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const journey = await getJourneyPackageBySlug(slug);
  if (!journey || journey.country !== "Bhutan") return { title: "Journey not found — Paradise Adventure" };
  return { title: `${journey.name} — Paradise Adventure`, description: journey.lead };
}

export default async function BhutanJourneyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const journey = await getJourneyPackageBySlug(slug);
  if (!journey || journey.country !== "Bhutan") notFound();

  return (
    <>
      <Navbar overDark subpage />
      <JourneyDetail data={journey} />
      <Footer />
    </>
  );
}
