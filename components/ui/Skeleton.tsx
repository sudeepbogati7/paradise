import { cn } from "@/lib/utils";

/**
 * Shimmer skeleton primitive. Compose with Tailwind sizing/rounding classes:
 *   <Skeleton className="h-4 w-32" />
 *   <Skeleton className="aspect-[4/3] w-full rounded-2xl" />
 * Pass `dark` on ink/navy surfaces for a lighter shimmer.
 */
export default function Skeleton({
  className,
  dark = false,
}: {
  className?: string;
  dark?: boolean;
}) {
  return <div aria-hidden className={cn("skeleton", dark && "skeleton-dark", className)} />;
}

/** A shimmer placeholder shaped like a trek/expedition card. */
export function CardSkeleton({ dark = false }: { dark?: boolean }) {
  return (
    <div className={cn("overflow-hidden rounded-3xl border", dark ? "border-white/10" : "border-line")}>
      <Skeleton dark={dark} className="aspect-[4/3] w-full rounded-none" />
      <div className="space-y-3 p-6">
        <Skeleton dark={dark} className="h-3 w-24" />
        <Skeleton dark={dark} className="h-6 w-3/4" />
        <Skeleton dark={dark} className="h-3 w-full" />
        <Skeleton dark={dark} className="h-3 w-5/6" />
      </div>
    </div>
  );
}

/** A responsive grid of card skeletons. */
export function CardGridSkeleton({ count = 6, dark = false }: { count?: number; dark?: boolean }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }).map((_, i) => (
        <CardSkeleton key={i} dark={dark} />
      ))}
    </div>
  );
}

/** A few lines of shimmering text. */
export function TextSkeleton({
  lines = 3,
  className,
  dark = false,
}: {
  lines?: number;
  className?: string;
  dark?: boolean;
}) {
  return (
    <div className={cn("space-y-3", className)}>
      {Array.from({ length: lines }).map((_, i) => (
        <Skeleton
          key={i}
          dark={dark}
          className={cn("h-3", i === lines - 1 ? "w-2/3" : "w-full")}
        />
      ))}
    </div>
  );
}
