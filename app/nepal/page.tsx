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

export default async function NepalPage() {
  const exps = await prisma.expedition.findMany({
    where: { published: true },
    orderBy: { priceUSD: "asc" },
  });
  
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
