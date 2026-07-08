import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ExpeditionDetail from "@/components/sections/ExpeditionDetail";
import { getPeakBySlug, getPeaks, getAllExpeditions } from "@/lib/expeditions";
import { getPublishedReviews, getReviewSummary, canUserReview } from "@/lib/reviews";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

// Content is DB-driven and admin-editable → render per request (always live).
export const dynamic = "force-dynamic";

export async function generateStaticParams() {
  const peaks = await getPeaks();
  return peaks.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const peak = await getPeakBySlug(slug);
  if (!peak) return { title: "Peak not found — Paradise Adventure" };
  return { title: `${peak.name} (${peak.altitude}) — Paradise Adventure`, description: peak.blurb };
}

export default async function PeakPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const peak = await getPeakBySlug(slug);
  if (!peak) notFound();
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
      where: { userId_expeditionId: { userId: session.user.id, expeditionId: peak.id } },
      select: { id: true },
    });
    hasReviewed = !!mine;
  }

  return (
    <>
      <Navbar overDark subpage />
      <ExpeditionDetail
        data={peak}
        similar={similar}
        notIncluded={peak.notIncluded}
        availableDates={peak.availableDates}
        reviews={reviews}
        reviewSummary={reviewSummary}
        expeditionId={peak.id}
        canReview={canReview}
        hasReviewed={hasReviewed}
      />
      <Footer />
    </>
  );
}
