/**
 * Seed the database from the static content in lib/data.ts.
 * Idempotent: upserts each expedition by slug and rebuilds its itinerary.
 * Also ensures the ADMIN_EMAIL account exists with the ADMIN role.
 */
import { PrismaClient, Kind } from "@prisma/client";
import { allExpeditions, notIncluded, departures, blogPosts, galleryPhotos, type Trek } from "../lib/data";
import { ensureAdmin } from "./admin";

// Target a specific database with SEED_DATABASE_URL (e.g. production), without
// touching the app's DATABASE_URL. Falls back to DATABASE_URL for local dev.
const url = process.env.SEED_DATABASE_URL || process.env.DATABASE_URL;
const prisma = new PrismaClient(url ? { datasources: { db: { url } } } : undefined);

console.log(`Seeding → ${url ? url.replace(/:\/\/[^:]+:[^@]+@/, "://***:***@") : "(default)"}`);

function priceToInt(price: string): number {
  return parseInt(price.replace(/[^\d]/g, ""), 10) || 0;
}

async function seedExpedition(t: Trek) {
  const kind: Kind = t.kind === "peak" ? "PEAK" : "TREK";
  const data = {
    slug: t.slug,
    kind,
    band: t.band ?? null,
    name: t.name,
    region: t.region,
    meta: t.meta,
    days: t.days,
    altitude: t.altitude,
    grade: t.grade,
    priceUSD: priceToInt(t.price),
    season: t.season,
    tagline: t.tagline,
    blurb: t.blurb,
    overview: t.overview,
    image: t.image,
    hero: t.hero,
    gallery: t.gallery,
    highlights: t.highlights,
    included: t.included,
    flagship: !!t.flagship,
    published: true,
  };

  // notIncluded + availableDates + featured + luxury are admin-editable; only
  // seed them on create so re-seeding never clobbers admin-panel changes.
  const seededDates = departures(t.slug).map((d) => d.date);

  const exp = await prisma.expedition.upsert({
    where: { slug: t.slug },
    create: { ...data, notIncluded, availableDates: seededDates, featured: !!t.featured, luxury: !!t.luxury },
    update: data,
  });

  // Rebuild itinerary cleanly so re-seeding stays consistent.
  await prisma.itineraryDay.deleteMany({ where: { expeditionId: exp.id } });
  await prisma.itineraryDay.createMany({
    data: t.itinerary.map((d, i) => ({
      expeditionId: exp.id,
      order: i,
      day: d.day,
      title: d.title,
      detail: d.detail,
    })),
  });

  return exp.slug;
}

async function main() {
  console.log(`Seeding ${allExpeditions.length} expeditions…`);
  for (const t of allExpeditions) {
    const slug = await seedExpedition(t);
    console.log(`  ✓ ${slug}`);
  }

  // Seed blog posts (create-only by slug, so admin edits are never clobbered).
  console.log(`Seeding ${blogPosts.length} blog posts…`);
  for (const p of blogPosts) {
    await prisma.blogPost.upsert({
      where: { slug: p.slug },
      create: {
        slug: p.slug,
        title: p.title,
        category: p.category,
        readTime: p.readTime,
        image: p.image,
        excerpt: p.excerpt,
        content: p.content,
        published: true,
      },
      update: {}, // don't overwrite admin edits
    });
    console.log(`  ✓ ${p.slug}`);
  }

  // Seed gallery images only if the table is empty (no natural unique key, so
  // this avoids duplicates on re-run and never clobbers admin edits).
  const galleryCount = await prisma.galleryImage.count();
  if (galleryCount === 0) {
    console.log(`Seeding ${galleryPhotos.length} gallery images…`);
    await prisma.galleryImage.createMany({
      data: galleryPhotos.map((g, i) => ({ src: g.src, alt: g.alt, tall: !!g.tall, order: i, published: true })),
    });
  } else {
    console.log(`Gallery already has ${galleryCount} images — skipping.`);
  }

  // Portal admin — credentials come from ADMIN_EMAIL / ADMIN_PASSWORD. Never
  // overwrites an existing password (use `npm run db:seed:admin` for that).
  if (process.env.ADMIN_PASSWORD) await ensureAdmin(prisma);
  else console.log("ADMIN_PASSWORD not set — skipping the admin account.");

  console.log("Seed complete.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
