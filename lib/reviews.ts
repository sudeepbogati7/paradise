import { prisma } from "@/lib/prisma";

export type PublicReview = {
  id: string;
  rating: number;
  title: string | null;
  body: string;
  authorName: string;
  authorImage: string | null;
  date: string; // formatted
};

const dateFmt = new Intl.DateTimeFormat("en-GB", { month: "short", year: "numeric" });

/** Published reviews for an expedition (by slug), newest first. */
export async function getPublishedReviews(slug: string): Promise<PublicReview[]> {
  try {
    const rows = await prisma.review.findMany({
      where: { status: "PUBLISHED", expedition: { slug } },
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        rating: true,
        title: true,
        body: true,
        createdAt: true,
        user: { select: { name: true, image: true } },
      },
    });
    return rows.map((r) => ({
      id: r.id,
      rating: r.rating,
      title: r.title,
      body: r.body,
      authorName: r.user.name ?? "Trekker",
      authorImage: r.user.image ?? null,
      date: dateFmt.format(r.createdAt),
    }));
  } catch (e) {
    console.error("[reviews] getPublishedReviews failed:", e instanceof Error ? e.message : e);
    return [];
  }
}

/** Average rating + count of published reviews for an expedition. */
export async function getReviewSummary(slug: string): Promise<{ average: number; count: number }> {
  try {
    const agg = await prisma.review.aggregate({
      where: { status: "PUBLISHED", expedition: { slug } },
      _avg: { rating: true },
      _count: true,
    });
    return { average: agg._avg.rating ?? 0, count: agg._count };
  } catch {
    return { average: 0, count: 0 };
  }
}

/**
 * A user's review dashboard: reviews they've written, and their booked trips
 * they have NOT yet reviewed (a helpful nudge — reviewing is open to any trip,
 * but their own bookings are the obvious ones to write up first).
 */
export async function getUserReviewState(userId: string) {
  // reviews written by this user
  const mine = await prisma.review.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      rating: true,
      title: true,
      body: true,
      status: true,
      createdAt: true,
      expedition: { select: { name: true, slug: true, kind: true } },
    },
  });

  // the user's bookings → candidate expeditions to nudge them to review
  const bookings = await prisma.booking.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
    select: { expedition: { select: { id: true, name: true, slug: true, kind: true } } },
  });

  const reviewedIds = new Set(
    (await prisma.review.findMany({ where: { userId }, select: { expeditionId: true } })).map((r) => r.expeditionId),
  );

  // unique expeditions the user has booked but not yet reviewed
  const seen = new Set<string>();
  const pending: { id: string; name: string; slug: string; kind: string }[] = [];
  for (const b of bookings) {
    const e = b.expedition;
    if (reviewedIds.has(e.id) || seen.has(e.id)) continue;
    seen.add(e.id);
    pending.push(e);
  }

  return { mine, pending };
}

/**
 * Whether a user may review an expedition. Any signed-in user can review any
 * trek/peak — no booking required — so this is simply "are they signed in".
 * Kept as a helper so the detail pages read clearly.
 */
export async function canUserReview(userId: string | undefined | null): Promise<boolean> {
  return !!userId;
}
