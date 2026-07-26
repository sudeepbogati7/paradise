import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CountryHub, { type DynamicCard } from "@/components/paradise/CountryHub";
import { getCountry } from "@/lib/countries";
import { prisma } from "@/lib/prisma";

const country = getCountry("bhutan")!;

export const metadata: Metadata = {
  title: `${country.name} — Paradise Adventure`,
  description: country.lead,
};

export default async function BhutanPage() {
  const journeys = await prisma.journeyPackage.findMany({
    where: { published: true, country: "Bhutan" },
    orderBy: { createdAt: "asc" },
  });
  
  const dynamicCards: DynamicCard[] = journeys.map(j => ({
    id: j.id,
    name: j.name,
    meta: `${j.days} · ${j.region}`,
    href: `/tours/bhutan/${j.slug}`,
    image: j.hero,
    price: j.price,
    days: j.days,
    lead: j.lead,
  }));

  return (
    <>
      <Navbar overDark />
      <CountryHub country={country} dynamicCards={dynamicCards} />
      <Footer />
    </>
  );
}
