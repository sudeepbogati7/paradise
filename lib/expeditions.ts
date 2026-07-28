import { prisma } from "@/lib/prisma";
import type { Trek, ItineraryDay } from "@/lib/data";

/**
 * DB-backed expedition queries. These return objects shape-compatible with the
 * old static `Trek` type (price re-derived as a "from $X" string, kind/band
 * lower-cased) so existing components keep working unchanged.
 */

type DbExpedition = {
  id: string;
  slug: string;
  kind: "TREK" | "PEAK";
  band: string | null;
  name: string;
  region: string;
  meta: string;
  days: string;
  altitude: string;
  grade: string;
  priceUSD: number;
  season: string;
  tagline: string;
  blurb: string;
  overview: string[];
  image: string;
  hero: string;
  gallery: string[];
  highlights: string[];
  included: string[];
  notIncluded: string[];
  availableDates: string[];
  mapImage: string | null;
  mapNote: string | null;
  approach: string[];
  permits: unknown;
  safety: unknown;
  seasons: unknown;
  flagship: boolean;
  featured: boolean;
  luxury: boolean;
  itinerary?: { order: number; day: string; title: string; detail: string; points: string[]; note: string | null; dayImage: string | null }[];
};

/** A Trek (the UI shape) plus the DB id + editable list fields. */
export type ExpeditionRecord = Trek & {
  id: string;
  priceUSD: number;
  notIncluded: string[];
  availableDates: string[];
};

function toTrek(e: DbExpedition): ExpeditionRecord {
  const itinerary: ItineraryDay[] = (e.itinerary ?? [])
    .slice()
    .sort((a, b) => a.order - b.order)
    .map((d) => ({
      day: d.day,
      title: d.title,
      detail: d.detail,
      points: d.points ?? [],
      note: d.note ?? undefined,
      dayImage: d.dayImage ?? undefined,
    }));

  return {
    id: e.id,
    slug: e.slug,
    kind: e.kind === "PEAK" ? "peak" : "trek",
    band: e.band ?? undefined,
    name: e.name,
    region: e.region,
    meta: e.meta,
    days: e.days,
    altitude: e.altitude,
    grade: e.grade,
    priceUSD: e.priceUSD,
    price: `from $${e.priceUSD.toLocaleString("en-US")}`,
    season: e.season,
    tagline: e.tagline,
    blurb: e.blurb,
    overview: e.overview,
    image: e.image,
    hero: e.hero,
    gallery: e.gallery,
    highlights: e.highlights,
    included: e.included,
    notIncluded: e.notIncluded,
    availableDates: e.availableDates,
    mapImage: e.mapImage ?? undefined,
    mapNote: e.mapNote ?? undefined,
    approach: e.approach ?? [],
    permits: e.permits ?? undefined,
    safety: e.safety ?? undefined,
    seasons: e.seasons ?? undefined,
    itinerary,
    flagship: e.flagship,
    featured: e.featured,
    luxury: e.luxury,
  };
}

const baseSelect = {
  id: true,
  slug: true,
  kind: true,
  band: true,
  name: true,
  region: true,
  meta: true,
  days: true,
  altitude: true,
  grade: true,
  priceUSD: true,
  season: true,
  tagline: true,
  blurb: true,
  overview: true,
  image: true,
  hero: true,
  gallery: true,
  highlights: true,
  included: true,
  notIncluded: true,
  availableDates: true,
  mapImage: true,
  mapNote: true,
  approach: true,
  permits: true,
  safety: true,
  seasons: true,
  flagship: true,
  featured: true,
  luxury: true,
} as const;

/**
 * Run a DB query, returning `fallback` if the database is unreachable or the
 * schema isn't migrated yet. Keeps `next build` from hard-failing when it runs
 * against an empty/absent database (e.g. first CI/Vercel build before
 * `prisma migrate deploy`). Pages then render on demand at request time.
 */
async function safeQuery<T>(fn: () => Promise<T>, fallback: T): Promise<T> {
  try {
    return await fn();
  } catch (e) {
    console.error("[expeditions] DB query failed — using fallback:", e instanceof Error ? e.message : e);
    return fallback;
  }
}

/** All published treks (kind = TREK), original insertion order. */
export async function getAllTreks(): Promise<ExpeditionRecord[]> {
  return safeQuery(async () => {
    const rows = await prisma.expedition.findMany({
      where: { kind: "TREK", published: true },
      orderBy: { createdAt: "asc" },
      select: baseSelect,
    });
    return rows.map(toTrek);
  }, []);
}

/** Flagship treks for the home spotlight. */
export async function getFlagshipTreks(): Promise<ExpeditionRecord[]> {
  return safeQuery(async () => {
    const rows = await prisma.expedition.findMany({
      where: { kind: "TREK", published: true, flagship: true },
      orderBy: { createdAt: "asc" },
      select: baseSelect,
    });
    return rows.map(toTrek);
  }, []);
}

/** Luxury treks for the Luxury Treks page (admin-flagged luxury = true). */
export async function getLuxuryTreks(): Promise<ExpeditionRecord[]> {
  return safeQuery(async () => {
    const rows = await prisma.expedition.findMany({
      where: { kind: "TREK", published: true, luxury: true },
      orderBy: { createdAt: "asc" },
      select: baseSelect,
    });
    return rows.map(toTrek);
  }, []);
}

/** Published peaks, optionally filtered by band ("6000m" | "7000m"). */
export async function getPeaks(band?: "6000m" | "7000m"): Promise<ExpeditionRecord[]> {
  return safeQuery(async () => {
    const rows = await prisma.expedition.findMany({
      where: { kind: "PEAK", published: true, ...(band ? { band } : {}) },
      orderBy: { createdAt: "asc" },
      select: baseSelect,
    });
    return rows.map(toTrek);
  }, []);
}

/** Every published expedition (treks + peaks). */
export async function getAllExpeditions(): Promise<ExpeditionRecord[]> {
  return safeQuery(async () => {
    const rows = await prisma.expedition.findMany({
      where: { published: true },
      orderBy: { createdAt: "asc" },
      select: baseSelect,
    });
    return rows.map(toTrek);
  }, []);
}

/** A single expedition by slug, with its itinerary. Null if not found/unpublished. */
export async function getExpeditionBySlug(slug: string): Promise<ExpeditionRecord | null> {
  return safeQuery(async () => {
    const row = await prisma.expedition.findFirst({
      where: { slug, published: true },
      select: {
        ...baseSelect,
        itinerary: { select: { order: true, day: true, title: true, detail: true, points: true, note: true, dayImage: true } },
      },
    });
    return row ? toTrek(row) : null;
  }, null);
}

/** A trek by slug (kind = TREK). */
export async function getTrekBySlug(slug: string): Promise<ExpeditionRecord | null> {
  const e = await getExpeditionBySlug(slug);
  return e && e.kind !== "peak" ? e : null;
}

/** A peak by slug (kind = PEAK). */
export async function getPeakBySlug(slug: string): Promise<ExpeditionRecord | null> {
  const e = await getExpeditionBySlug(slug);
  return e && e.kind === "peak" ? e : null;
}

/** Slugs for generateStaticParams / sitemaps. */
export async function getAllExpeditionSlugs(): Promise<string[]> {
  return safeQuery(async () => {
    const rows = await prisma.expedition.findMany({ where: { published: true }, select: { slug: true } });
    return rows.map((r) => r.slug);
  }, []);
}
