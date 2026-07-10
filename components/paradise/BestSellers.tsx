import { getAllTreks } from "@/lib/expeditions";
import { tours } from "@/lib/tours";
import { bestSellerTabs, type BestSellerTab } from "@/lib/paradise";
import BestSellersTabs, { type BestSellerCard } from "./BestSellersTabs";

/**
 * Best Sellers — a tabbed collection row (Best Sellers · Luxury & VIP · Peak
 * Climbing · Short Treks · Bhutan · Tibet) that mirrors the reference's tabbed
 * card strip.
 *
 * Bucketing is heuristic over the live catalogue so tabs stay populated:
 *  • featured → flagship/featured treks (falls back to all)
 *  • luxury   → highest-priced journeys
 *  • short    → shortest itineraries (by leading day count)
 *  • cultural → longest / peak-climbing itineraries
 *  • bhutan/tibet → the matching tour journeys (mapped into the card shape)
 */
export default async function BestSellers() {
  const all = await getAllTreks();
  if (all.length === 0) return null;

  const toCard = (t: (typeof all)[number]): BestSellerCard => ({
    slug: t.slug,
    href: `/treks/${t.slug}`,
    name: t.name,
    region: t.region,
    days: t.days,
    altitude: t.altitude,
    grade: t.grade,
    price: t.price,
    image: t.image,
    tagline: t.tagline,
  });

  const dayNum = (d: string) => parseInt(d, 10) || 99;

  /** Map a tour (Bhutan/Tibet) into the trek-card shape. */
  const tourCards = (slugs: string[]): BestSellerCard[] =>
    tours
      .filter((t) => slugs.includes(t.slug))
      .map((t) => ({
        slug: t.slug,
        href: `/tours/${t.slug}`,
        name: t.name,
        region: t.kicker,
        days: t.meta.duration,
        altitude: t.meta.bestTime,
        grade: t.meta.style,
        price: "Enquire",
        image: t.gallery?.[0]?.src ?? all[0].image,
        tagline: t.lead,
      }));

  const bucketFor = (match: BestSellerTab["match"]): BestSellerCard[] => {
    switch (match) {
      case "featured": {
        const feat = all.filter((t) => t.flagship || t.featured);
        return (feat.length ? feat : all).slice(0, 8).map(toCard);
      }
      case "luxury":
        return [...all].sort((a, b) => b.priceUSD - a.priceUSD).slice(0, 8).map(toCard);
      case "short":
        return [...all].sort((a, b) => dayNum(a.days) - dayNum(b.days)).slice(0, 8).map(toCard);
      case "cultural":
        return [...all].sort((a, b) => dayNum(b.days) - dayNum(a.days)).slice(0, 8).map(toCard);
      case "bhutan": {
        const t = tourCards(["bhutan-tours"]);
        return t.length ? t : all.slice(0, 4).map(toCard);
      }
      case "tibet": {
        const t = tourCards(["tibet-tours"]);
        return t.length ? t : all.slice(0, 4).map(toCard);
      }
    }
  };

  const buckets = bestSellerTabs.map((tab) => ({
    key: tab.key,
    label: tab.label,
    icon: tab.icon,
    cards: bucketFor(tab.match),
  }));

  return <BestSellersTabs buckets={buckets} />;
}
