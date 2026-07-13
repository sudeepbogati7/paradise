import { getAllTreks } from "@/lib/expeditions";
import {
  bestSellerTabs,
  bhutanTrips,
  tibetTrips,
  type BestSellerTab,
  type CountryTrip,
} from "@/lib/paradise";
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

  /** Map a country trip (Bhutan/Tibet) into the trek-card shape. */
  const countryCards = (trips: CountryTrip[], region: string): BestSellerCard[] =>
    trips.map((t) => ({
      slug: t.name,
      href: t.href,
      name: t.name,
      region,
      days: t.days,
      altitude: "Guided",
      grade: "Cultural",
      price: t.price,
      image: t.image,
      tagline: `A signature ${region} journey`,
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
      case "bhutan":
        return countryCards(bhutanTrips, "Bhutan");
      case "tibet":
        return countryCards(tibetTrips, "Tibet");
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
