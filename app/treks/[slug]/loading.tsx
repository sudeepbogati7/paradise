import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Skeleton, { TextSkeleton } from "@/components/ui/Skeleton";

export default function Loading() {
  return (
    <>
      <Navbar overDark subpage />
      <main>
        {/* full-height hero */}
        <div className="relative">
          <Skeleton className="h-screen min-h-[520px] w-full rounded-none" />
        </div>

        {/* tab bar */}
        <div className="border-b border-line bg-cream">
          <div className="mx-auto flex max-w-[1400px] gap-8 overflow-hidden px-5 py-4 sm:px-8">
            {Array.from({ length: 7 }).map((_, i) => (
              <Skeleton key={i} className="h-4 w-24 shrink-0" />
            ))}
          </div>
        </div>

        {/* body */}
        <section className="paper py-16 sm:py-20">
          <div className="mx-auto grid max-w-[1400px] gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_360px]">
            <div className="space-y-6">
              <Skeleton className="h-8 w-1/2" />
              <TextSkeleton lines={5} />
              <TextSkeleton lines={4} />
              <div className="grid gap-4 sm:grid-cols-2">
                <Skeleton className="h-24 w-full rounded-2xl" />
                <Skeleton className="h-24 w-full rounded-2xl" />
              </div>
            </div>
            {/* booking sidebar */}
            <Skeleton className="h-96 w-full rounded-3xl" />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
