import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CountryHub, { type DynamicCard } from "@/components/paradise/CountryHub";
import { getCountry } from "@/lib/countries";
import { prisma } from "@/lib/prisma";

const country = getCountry("nepal")!;

export const metadata: Metadata = {
  title: `${country.name} — Paradise Adventure`,
  description: country.lead,
};

// Read the live DB on each request; never cache a stale/empty snapshot.
export const revalidate = 0;

export default async function NepalPage() {
  // Resilient read: if the DB is briefly unreachable or a migration is still
  // propagating, fall back to an empty list rather than failing the build/page.
  let exps: Awaited<ReturnType<typeof prisma.expedition.findMany>> = [];
  try {
    exps = await prisma.expedition.findMany({
      where: { published: true },
      orderBy: { priceUSD: "asc" },
    });
  } catch (e) {
    console.error("[nepal] expedition query failed — using fallback:", e instanceof Error ? e.message : e);
  }

  const dynamicCards: DynamicCard[] = exps.map(e => ({
    id: e.id,
    name: e.name,
    meta: `${e.days} · ${e.region}`,
    href: `/treks/${e.slug}`,
    image: e.image,
    price: `from USD ${e.priceUSD}`,
    days: e.days,
    lead: e.tagline,
  }));

  return (
    <>
      <Navbar overDark />
      <CountryHub country={country} dynamicCards={dynamicCards} />
      <Footer />
    </>
  );
}
