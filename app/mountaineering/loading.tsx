import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Skeleton, { CardGridSkeleton } from "@/components/ui/Skeleton";

export default function Loading() {
  return (
    <>
      <Navbar subpage />
      <main className="pt-20">
        <section className="bg-cream-deep py-16 sm:py-24">
          <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
            <Skeleton className="h-3 w-32" />
            <Skeleton className="mt-5 h-16 w-3/4 max-w-2xl rounded-xl" />
            <Skeleton className="mt-6 h-4 w-full max-w-xl" />

            {/* stats strip */}
            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {Array.from({ length: 4 }).map((_, i) => (
                <Skeleton key={i} className="h-20 w-full rounded-xl" />
              ))}
            </div>

            {/* spotlight */}
            <Skeleton className="mt-6 h-[320px] w-full rounded-3xl" />

            {/* sidebar + grid */}
            <div className="mt-8 grid gap-8 lg:grid-cols-[300px_1fr]">
              <Skeleton className="hidden h-[520px] w-full rounded-2xl lg:block" />
              <CardGridSkeleton count={6} />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
