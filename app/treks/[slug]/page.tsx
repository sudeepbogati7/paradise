import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ExpeditionDetail from "@/components/sections/ExpeditionDetail";
import { getTrekBySlug, getAllTreks, getAllExpeditions } from "@/lib/expeditions";
import { getPublishedReviews, getReviewSummary, canUserReview } from "@/lib/reviews";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

// Content is DB-driven and admin-editable → render per request (always live).
export const dynamic = "force-dynamic";

export async function generateStaticParams() {
  const treks = await getAllTreks();
  return treks.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const trek = await getTrekBySlug(slug);
  if (!trek) return { title: "Trek not found — Paradise Adventure" };
  return { title: `${trek.name} — Paradise Adventure`, description: trek.blurb };
}

export default async function TrekPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const trek = await getTrekBySlug(slug);
  if (!trek) notFound();
  const [similar, reviews, reviewSummary, session] = await Promise.all([
    getAllExpeditions(),
    getPublishedReviews(slug),
    getReviewSummary(slug),
    auth(),
  ]);

  // Any signed-in user can review; check whether they already have one here.
  const canReview = await canUserReview(session?.user?.id);
  let hasReviewed = false;
  if (canReview && session?.user) {
    const mine = await prisma.review.findUnique({
      where: { userId_expeditionId: { userId: session.user.id, expeditionId: trek.id } },
      select: { id: true },
    });
    hasReviewed = !!mine;
  }

  return (
    <>
      <Navbar overDark subpage />
      <ExpeditionDetail
        data={trek}
        similar={similar}
        notIncluded={trek.notIncluded}
        availableDates={trek.availableDates}
        reviews={reviews}
        reviewSummary={reviewSummary}
        expeditionId={trek.id}
        canReview={canReview}
        hasReviewed={hasReviewed}
      />
      <Footer />
    </>
  );
}
