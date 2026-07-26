import { prisma } from "@/lib/prisma";

/**
 * DB-backed query helpers for JourneyPackage (Tibet & Bhutan packages).
 * Shape mirrors the static `Journey` type from journeys.ts so existing
 * components are drop-in compatible.
 */

type DbJourneyPackage = {
  id: string;
  slug: string;
  country: "Bhutan" | "Tibet";
  name: string;
  kicker: string;
  region: string;
  days: string;
  price: string;
  hero: string;
  gallery: string[];
  lead: string;
  overview: string[];
  facts: unknown;
  highlights: string[];
  included: string[];
  bestTime: string;
  mapImage: string | null;
  mapNote: string | null;
  approach: string[];
  permits: unknown;
  safety: unknown;
  featured: boolean;
  published: boolean;
  itinerary?: { order: number; day: string; title: string; text: string }[];
};

export type JourneyPackageRecord = {
  id: string;
  slug: string;
  country: "Bhutan" | "Tibet";
  name: string;
  kicker: string;
  region: string;
  days: string;
  price: string;
  hero: string;
  gallery: string[];
  lead: string;
  overview: string[];
  facts: { label: string; value: string }[];
  highlights: string[];
  included: string[];
  bestTime: string;
  mapImage?: string;
  mapNote?: string;
  approach: string[];
  permits: unknown;
  safety: unknown;
  featured: boolean;
  published: boolean;
  itinerary: { day: string; title: string; text: string }[];
};

function toRecord(e: DbJourneyPackage): JourneyPackageRecord {
  const itinerary = (e.itinerary ?? [])
    .slice()
    .sort((a, b) => a.order - b.order)
    .map((d) => ({ day: d.day, title: d.title, text: d.text }));

  return {
    id: e.id,
    slug: e.slug,
    country: e.country,
    name: e.name,
    kicker: e.kicker,
    region: e.region,
    days: e.days,
    price: e.price,
    hero: e.hero,
    gallery: e.gallery,
    lead: e.lead,
    overview: e.overview,
    facts: Array.isArray(e.facts) ? (e.facts as { label: string; value: string }[]) : [],
    highlights: e.highlights,
    included: e.included,
    bestTime: e.bestTime,
    mapImage: e.mapImage ?? undefined,
    mapNote: e.mapNote ?? undefined,
    approach: e.approach ?? [],
    permits: e.permits ?? undefined,
    safety: e.safety ?? undefined,
    featured: e.featured,
    published: e.published,
    itinerary,
  };
}

const baseSelect = {
  id: true,
  slug: true,
  country: true,
  name: true,
  kicker: true,
  region: true,
  days: true,
  price: true,
  hero: true,
  gallery: true,
  lead: true,
  overview: true,
  facts: true,
  highlights: true,
  included: true,
  bestTime: true,
  mapImage: true,
  mapNote: true,
  approach: true,
  permits: true,
  safety: true,
  featured: true,
  published: true,
} as const;

async function safeQuery<T>(fn: () => Promise<T>, fallback: T): Promise<T> {
  try {
    return await fn();
  } catch (e) {
    console.error("[journeyPackages] DB query failed — using fallback:", e instanceof Error ? e.message : e);
    return fallback;
  }
}

/** All published packages for a country. */
export async function getJourneyPackagesByCountry(
  country: "Bhutan" | "Tibet",
): Promise<JourneyPackageRecord[]> {
  return safeQuery(async () => {
    const rows = await prisma.journeyPackage.findMany({
      where: { country, published: true },
      orderBy: { createdAt: "asc" },
      select: baseSelect,
    });
    return rows.map(toRecord);
  }, []);
}

/** All published packages (both countries). */
export async function getAllJourneyPackages(): Promise<JourneyPackageRecord[]> {
  return safeQuery(async () => {
    const rows = await prisma.journeyPackage.findMany({
      where: { published: true },
      orderBy: [{ country: "asc" }, { createdAt: "asc" }],
      select: baseSelect,
    });
    return rows.map(toRecord);
  }, []);
}

/** Single package by slug (with itinerary). */
export async function getJourneyPackageBySlug(
  slug: string,
): Promise<JourneyPackageRecord | null> {
  return safeQuery(async () => {
    const row = await prisma.journeyPackage.findFirst({
      where: { slug, published: true },
      select: {
        ...baseSelect,
        itinerary: {
          select: { order: true, day: true, title: true, text: true },
          orderBy: { order: "asc" },
        },
      },
    });
    return row ? toRecord(row) : null;
  }, null);
}

/** All slugs for generateStaticParams. */
export async function getAllJourneyPackageSlugs(): Promise<string[]> {
  return safeQuery(async () => {
    const rows = await prisma.journeyPackage.findMany({
      where: { published: true },
      select: { slug: true },
    });
    return rows.map((r) => r.slug);
  }, []);
}
