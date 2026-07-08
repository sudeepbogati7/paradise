import Skeleton, { CardGridSkeleton } from "@/components/ui/Skeleton";

/**
 * Root loading fallback (home + any route without its own loading.tsx).
 * A hero band + a card grid keeps the shimmer feeling on-brand while the
 * server component streams in.
 */
export default function Loading() {
  return (
    <div>
      {/* hero */}
      <Skeleton className="h-[70vh] min-h-[420px] w-full rounded-none" />

      {/* a content band */}
      <section className="paper py-20 sm:py-28">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
          <Skeleton className="h-3 w-24" />
          <Skeleton className="mt-5 h-12 w-2/3 max-w-xl rounded-xl" />
          <div className="mt-12">
            <CardGridSkeleton count={3} />
          </div>
        </div>
      </section>
    </div>
  );
}
