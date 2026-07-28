"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { Prisma } from "@prisma/client";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { parseItineraryForm } from "@/lib/itinerary";

export type AdminState = { ok?: boolean; error?: string } | undefined;

/** Throw-guard: every admin mutation re-verifies the role server-side. */
async function assertAdmin() {
  const session = await auth();
  if (!session?.user || session.user.role !== "ADMIN") {
    throw new Error("Not authorized");
  }
  return session.user;
}

function lines(v: FormDataEntryValue | null): string[] {
  return String(v ?? "")
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);
}

function parseExpeditionForm(formData: FormData) {
  const kind = String(formData.get("kind") ?? "TREK") === "PEAK" ? "PEAK" : "TREK";
  return {
    slug: String(formData.get("slug") ?? "").trim(),
    name: String(formData.get("name") ?? "").trim(),
    kind: kind as "TREK" | "PEAK",
    band: kind === "PEAK" ? String(formData.get("band") ?? "").trim() || null : null,
    region: String(formData.get("region") ?? "").trim(),
    meta: String(formData.get("meta") ?? "").trim(),
    days: String(formData.get("days") ?? "").trim(),
    altitude: String(formData.get("altitude") ?? "").trim(),
    grade: String(formData.get("grade") ?? "").trim(),
    priceUSD: parseInt(String(formData.get("priceUSD") ?? "0").replace(/[^\d]/g, ""), 10) || 0,
    season: String(formData.get("season") ?? "").trim(),
    tagline: String(formData.get("tagline") ?? "").trim(),
    blurb: String(formData.get("blurb") ?? "").trim(),
    overview: lines(formData.get("overview")),
    image: String(formData.get("image") ?? "").trim(),
    // hero mirrors the card image (single uploader drives both)
    hero: String(formData.get("image") ?? "").trim(),
    // gallery + availableDates arrive as multiple inputs of the same name
    gallery: formData.getAll("gallery").map((v) => String(v).trim()).filter(Boolean),
    highlights: lines(formData.get("highlights")),
    included: lines(formData.get("included")),
    notIncluded: lines(formData.get("notIncluded")),
    availableDates: formData.getAll("availableDates").map((v) => String(v).trim()).filter(Boolean),
    mapImage: String(formData.get("mapImage") ?? "").trim() || null,
    mapNote: String(formData.get("mapNote") ?? "").trim() || null,
    approach: lines(formData.get("approach")),
    permits: parsePermits(formData.get("permits")),
    safety: parseSafety(formData.get("safety")),
    flagship: formData.get("flagship") === "on",
    featured: formData.get("featured") === "on",
    luxury: formData.get("luxury") === "on",
    published: formData.get("published") === "on",
  };
}

/** Permits textarea: one per line, "Name | note | yes|no" (included defaults true).
 *  Returns Prisma.JsonNull (SQL NULL) when empty so the detail page falls back. */
function parsePermits(v: FormDataEntryValue | null) {
  const rows = lines(v)
    .map((l) => {
      const [name, note, inc] = l.split("|").map((s) => s.trim());
      if (!name) return null;
      const included = !/^(no|false|not included|n)$/i.test((inc ?? "").trim());
      return { name, note: note ?? "", included };
    })
    .filter(Boolean) as { name: string; note: string; included: boolean }[];
  return rows.length ? rows : Prisma.JsonNull;
}

/** Safety textarea: one per line, "Title | body". */
function parseSafety(v: FormDataEntryValue | null) {
  const rows = lines(v)
    .map((l) => {
      const idx = l.indexOf("|");
      const title = (idx === -1 ? l : l.slice(0, idx)).trim();
      const body = (idx === -1 ? "" : l.slice(idx + 1)).trim();
      if (!title) return null;
      return { title, body };
    })
    .filter(Boolean) as { title: string; body: string }[];
  return rows.length ? rows : Prisma.JsonNull;
}

export async function createExpedition(_state: AdminState, formData: FormData): Promise<AdminState> {
  await assertAdmin();
  const data = parseExpeditionForm(formData);
  if (!data.slug || !data.name) return { error: "Slug and name are required." };

  const exists = await prisma.expedition.findUnique({ where: { slug: data.slug } });
  if (exists) return { error: "An expedition with that slug already exists." };

  const itinerary = parseItineraryForm(formData);
  await prisma.expedition.create({
    data: { ...data, itinerary: { create: itinerary } },
  });

  revalidatePath("/admin/expeditions");
  revalidatePath("/treks");
  revalidatePath("/");
  redirect("/admin/expeditions");
}

export async function updateExpedition(id: string, _state: AdminState, formData: FormData): Promise<AdminState> {
  await assertAdmin();
  const data = parseExpeditionForm(formData);
  if (!data.slug || !data.name) return { error: "Slug and name are required." };

  // Slug uniqueness (excluding this record).
  const clash = await prisma.expedition.findFirst({ where: { slug: data.slug, NOT: { id } } });
  if (clash) return { error: "Another expedition already uses that slug." };

  const itinerary = parseItineraryForm(formData);
  await prisma.$transaction([
    prisma.expedition.update({ where: { id }, data }),
    prisma.itineraryDay.deleteMany({ where: { expeditionId: id } }),
    prisma.itineraryDay.createMany({ data: itinerary.map((r) => ({ ...r, expeditionId: id })) }),
  ]);

  revalidatePath("/admin/expeditions");
  revalidatePath(`/${data.kind === "PEAK" ? "mountaineering" : "treks"}/${data.slug}`);
  revalidatePath("/treks");
  revalidatePath("/");
  redirect("/admin/expeditions");
}

export async function deleteExpedition(id: string): Promise<void> {
  await assertAdmin();
  // Block delete if bookings reference it (FK is Restrict).
  const count = await prisma.booking.count({ where: { expeditionId: id } });
  if (count > 0) {
    // Soft-hide instead.
    await prisma.expedition.update({ where: { id }, data: { published: false } });
  } else {
    await prisma.expedition.delete({ where: { id } });
  }
  revalidatePath("/admin/expeditions");
  revalidatePath("/treks");
  revalidatePath("/");
}

export async function setBookingStatus(
  id: string,
  status: "PENDING" | "AWAITING_VERIFICATION" | "CONFIRMED" | "CANCELLED",
): Promise<void> {
  await assertAdmin();
  await prisma.booking.update({
    where: { id },
    data: { status, paidAt: status === "CONFIRMED" ? new Date() : null },
  });
  revalidatePath("/admin/bookings");
}

export async function setUserRole(id: string, role: "USER" | "ADMIN"): Promise<{ ok: boolean; error?: string }> {
  const me = await assertAdmin();
  if (id === me.id && role === "USER") {
    return { ok: false, error: "You can't remove your own admin role." };
  }
  if (role === "USER") {
    // Don't allow removing the last admin.
    const admins = await prisma.user.count({ where: { role: "ADMIN" } });
    const target = await prisma.user.findUnique({ where: { id }, select: { role: true } });
    if (target?.role === "ADMIN" && admins <= 1) {
      return { ok: false, error: "There must be at least one admin." };
    }
  }
  await prisma.user.update({ where: { id }, data: { role } });
  revalidatePath("/admin/users");
  return { ok: true };
}

// ─────────────────────────────────────────────────────────────────────────────
// Journey Package (Tibet & Bhutan) admin actions
// ─────────────────────────────────────────────────────────────────────────────

function parseJourneyForm(formData: FormData) {
  const countryRaw = String(formData.get("country") ?? "Bhutan");
  const country = countryRaw === "Tibet" ? "Tibet" : "Bhutan";

  // facts: "Label | Value" per line
  const factsText = lines(formData.get("facts"));
  const facts = factsText.map((l) => {
    const idx = l.indexOf("|");
    const label = (idx === -1 ? l : l.slice(0, idx)).trim();
    const value = (idx === -1 ? "" : l.slice(idx + 1)).trim();
    return { label, value };
  });

  return {
    slug: String(formData.get("slug") ?? "").trim(),
    name: String(formData.get("name") ?? "").trim(),
    country: country as "Bhutan" | "Tibet",
    kicker: String(formData.get("kicker") ?? "").trim(),
    region: String(formData.get("region") ?? "").trim(),
    days: String(formData.get("days") ?? "").trim(),
    price: String(formData.get("price") ?? "").trim(),
    hero: String(formData.get("hero") ?? "").trim(),
    gallery: formData.getAll("gallery").map((v) => String(v).trim()).filter(Boolean),
    lead: String(formData.get("lead") ?? "").trim(),
    overview: lines(formData.get("overview")),
    facts,
    highlights: lines(formData.get("highlights")),
    included: lines(formData.get("included")),
    bestTime: String(formData.get("bestTime") ?? "").trim(),
    mapImage: String(formData.get("mapImage") ?? "").trim() || null,
    mapNote: String(formData.get("mapNote") ?? "").trim() || null,
    approach: lines(formData.get("approach")),
    permits: parsePermits(formData.get("permits")),
    safety: parseSafety(formData.get("safety")),
    featured: formData.get("featured") === "on",
    published: formData.get("published") === "on",
  };
}

function parseJourneyItinerary(formData: FormData) {
  const days = formData.getAll("jday").map(String);
  const titles = formData.getAll("jtitle").map(String);
  const texts = formData.getAll("jtext").map(String);
  const notes = formData.getAll("jnote").map(String);
  const rows: { order: number; day: string; title: string; text: string; note: string | null }[] = [];
  for (let i = 0; i < days.length; i++) {
    const day = days[i]?.trim() ?? "";
    const title = titles[i]?.trim() ?? "";
    if (!day && !title) continue;
    rows.push({ order: rows.length, day, title, text: texts[i]?.trim() ?? "", note: notes[i]?.trim() || null });
  }
  return rows;
}

export async function createJourneyPackage(_state: AdminState, formData: FormData): Promise<AdminState> {
  await assertAdmin();
  const data = parseJourneyForm(formData);
  if (!data.slug || !data.name) return { error: "Slug and name are required." };

  const exists = await prisma.journeyPackage.findUnique({ where: { slug: data.slug } });
  if (exists) return { error: "A package with that slug already exists." };

  const itinerary = parseJourneyItinerary(formData);
  await prisma.journeyPackage.create({
    data: { ...data, itinerary: { create: itinerary } },
  });

  revalidatePath("/admin/journeys");
  revalidatePath("/journeys");
  revalidatePath("/bhutan");
  revalidatePath("/tibet");
  redirect("/admin/journeys");
}

export async function updateJourneyPackage(id: string, _state: AdminState, formData: FormData): Promise<AdminState> {
  await assertAdmin();
  const data = parseJourneyForm(formData);
  if (!data.slug || !data.name) return { error: "Slug and name are required." };

  const clash = await prisma.journeyPackage.findFirst({ where: { slug: data.slug, NOT: { id } } });
  if (clash) return { error: "Another package already uses that slug." };

  const itinerary = parseJourneyItinerary(formData);
  await prisma.$transaction([
    prisma.journeyPackage.update({ where: { id }, data }),
    prisma.journeyDay.deleteMany({ where: { packageId: id } }),
    prisma.journeyDay.createMany({ data: itinerary.map((r) => ({ ...r, packageId: id })) }),
  ]);

  revalidatePath("/admin/journeys");
  revalidatePath(`/journeys/trip/${data.slug}`);
  revalidatePath(`/${data.country.toLowerCase()}`);
  redirect("/admin/journeys");
}

export async function deleteJourneyPackage(id: string): Promise<void> {
  await assertAdmin();
  await prisma.journeyPackage.delete({ where: { id } });
  revalidatePath("/admin/journeys");
  revalidatePath("/bhutan");
  revalidatePath("/tibet");
}
