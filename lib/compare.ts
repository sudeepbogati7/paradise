import type { Trek } from "@/lib/data";

export type CompareItem = {
  id: string;
  name: string;
  href: string;
  image: string;
  category: string;
  region?: string;
  duration?: string;
  price?: string;
  difficulty?: string;
  altitude?: string;
  bestSeason?: string;
  summary?: string;
  features: string[];
};

/** Toggle an item in a bounded comparison list without introducing duplicates. */
export function toggleCompared(
  current: CompareItem[],
  item: CompareItem,
  max = 2,
): CompareItem[] {
  if (current.some((selected) => selected.id === item.id)) {
    return current.filter((selected) => selected.id !== item.id);
  }
  if (current.length >= max) return current;
  return [...current, item];
}

/** Normalize a trek from either the fallback catalogue or Prisma into the
 * compact, serializable shape used by the comparison UI. */
export function trekToCompareItem(trek: Trek): CompareItem {
  const features = [...(trek.highlights ?? []), ...(trek.included ?? [])]
    .map((feature) => feature.trim())
    .filter((feature, index, all) => feature && all.indexOf(feature) === index)
    .slice(0, 8);

  return {
    id: `trek:${trek.slug}`,
    name: trek.name,
    href: `/treks/${trek.slug}`,
    image: trek.hero || trek.image,
    category: trek.kind === "peak" ? "Peak" : "Trek",
    region: trek.region,
    duration: trek.days,
    price: trek.price,
    difficulty: trek.grade,
    altitude: trek.altitude,
    bestSeason: trek.season,
    summary: trek.blurb || trek.tagline,
    features,
  };
}
