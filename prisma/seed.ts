/**
 * Seed the database from the static content in lib/data.ts.
 * Idempotent: upserts each expedition by slug and rebuilds its itinerary.
 * Also promotes ADMIN_EMAIL (if that user already exists) to ADMIN.
 */
import { PrismaClient, Kind } from "@prisma/client";
import bcrypt from "bcryptjs";
import { allExpeditions, notIncluded, departures, blogPosts, galleryPhotos, type Trek } from "../lib/data";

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

  // Seed a ready-to-use admin account. Credentials come from env, with
  // demo defaults so the admin console works out of the box.
  const adminEmail = (process.env.ADMIN_EMAIL ?? "admin@huxexped.com").toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD ?? "Admin@123";
  const passwordHash = await bcrypt.hash(adminPassword, 10);

  const existing = await prisma.user.findUnique({ where: { email: adminEmail } });
  if (existing) {
    // Promote to ADMIN; only (re)set the password if the account has none yet
    // (don't clobber a real password the admin may have already set).
    await prisma.user.update({
      where: { email: adminEmail },
      data: { role: "ADMIN", ...(existing.passwordHash ? {} : { passwordHash }) },
    });
    console.log(`Ensured ADMIN role for existing account ${adminEmail}.`);
  } else {
    await prisma.user.create({
      data: { name: "Admin User", email: adminEmail, passwordHash, role: "ADMIN" },
    });
    console.log(`Created admin account.`);
  }
  console.log(`\n  Admin login → /admin/login`);
  console.log(`  Email:    ${adminEmail}`);
  console.log(`  Password: ${process.env.ADMIN_PASSWORD ? "(from ADMIN_PASSWORD env)" : adminPassword}\n`);

  console.log("Seed complete.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
