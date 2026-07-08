"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { reviewSchema } from "@/lib/validation";

export type ReviewState = { ok?: boolean; error?: string } | undefined;

/** Re-verify admin role for admin-only review mutations. */
async function assertAdmin() {
  const session = await auth();
  if (!session?.user || session.user.role !== "ADMIN") throw new Error("Not authorized");
  return session.user;
}

/**
 * Any signed-in user may submit (or update) a review of any expedition — a
 * confirmed booking is NOT required. New/edited reviews start as PENDING and
 * appear on the trek page only once an admin publishes them.
 */
export async function submitReview(_state: ReviewState, formData: FormData): Promise<ReviewState> {
  const session = await auth();
  if (!session?.user) return { error: "You must be signed in to write a review." };

  const parsed = reviewSchema.safeParse({
    expeditionId: formData.get("expeditionId"),
    rating: formData.get("rating"),
    title: formData.get("title") || "",
    body: formData.get("body"),
  });
  if (!parsed.success) {
    const first = Object.values(parsed.error.flatten().fieldErrors)[0]?.[0];
    return { error: first ?? "Please check your review." };
  }

  const { expeditionId, rating, title, body } = parsed.data;

  // Guard against reviewing a non-existent expedition.
  const exists = await prisma.expedition.findUnique({ where: { id: expeditionId }, select: { id: true } });
  if (!exists) return { error: "That trek could not be found." };

  // upsert: one review per user per expedition. Editing resets to PENDING so
  // admins re-approve changed content.
  await prisma.review.upsert({
    where: { userId_expeditionId: { userId: session.user.id, expeditionId } },
    create: { userId: session.user.id, expeditionId, rating, title: title || null, body, status: "PENDING" },
    update: { rating, title: title || null, body, status: "PENDING" },
  });

  const exp = await prisma.expedition.findUnique({ where: { id: expeditionId }, select: { slug: true, kind: true } });
  if (exp) revalidatePath(`/${exp.kind === "PEAK" ? "mountaineering" : "treks"}/${exp.slug}`);
  revalidatePath("/account/reviews");
  revalidatePath("/admin/reviews");
  return { ok: true };
}

/** Admin: change a review's moderation status. */
export async function setReviewStatus(id: string, status: "PENDING" | "PUBLISHED" | "HIDDEN"): Promise<void> {
  await assertAdmin();
  const review = await prisma.review.update({
    where: { id },
    data: { status },
    select: { expedition: { select: { slug: true, kind: true } } },
  });
  revalidatePath("/admin/reviews");
  revalidatePath(`/${review.expedition.kind === "PEAK" ? "mountaineering" : "treks"}/${review.expedition.slug}`);
}

/** Admin: edit a review's text/rating in place. */
export async function adminUpdateReview(id: string, _state: ReviewState, formData: FormData): Promise<ReviewState> {
  await assertAdmin();
  const rating = Math.min(5, Math.max(1, parseInt(String(formData.get("rating") ?? "5"), 10) || 5));
  const title = String(formData.get("title") ?? "").trim() || null;
  const body = String(formData.get("body") ?? "").trim();
  if (body.length < 10) return { error: "Review body is too short." };

  const review = await prisma.review.update({
    where: { id },
    data: { rating, title, body },
    select: { expedition: { select: { slug: true, kind: true } } },
  });
  revalidatePath("/admin/reviews");
  revalidatePath(`/${review.expedition.kind === "PEAK" ? "mountaineering" : "treks"}/${review.expedition.slug}`);
  return { ok: true };
}

/** Admin: delete a review. */
export async function deleteReview(id: string): Promise<void> {
  await assertAdmin();
  const review = await prisma.review.delete({
    where: { id },
    select: { expedition: { select: { slug: true, kind: true } } },
  });
  revalidatePath("/admin/reviews");
  revalidatePath(`/${review.expedition.kind === "PEAK" ? "mountaineering" : "treks"}/${review.expedition.slug}`);
}
