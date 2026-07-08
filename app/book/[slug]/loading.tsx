import Navbar from "@/components/layout/Navbar";
import AppFooter from "@/components/layout/AppFooter";
import Skeleton from "@/components/ui/Skeleton";

export default function Loading() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar subpage />
      <main className="paper flex-1 pt-20">
        <section className="py-12 sm:py-16">
          <div className="mx-auto max-w-[1100px] px-5 sm:px-8">
            <Skeleton className="h-4 w-32" />
            <Skeleton className="mt-6 h-10 w-2/3" />

            <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_380px]">
              {/* form */}
              <div className="space-y-5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <div key={i} className="space-y-2">
                    <Skeleton className="h-3 w-28" />
                    <Skeleton className="h-12 w-full rounded-xl" />
                  </div>
                ))}
                <Skeleton className="h-12 w-48 rounded-full" />
              </div>
              {/* summary */}
              <Skeleton className="h-80 w-full rounded-3xl" />
            </div>
          </div>
        </section>
      </main>
      <AppFooter />
    </div>
  );
}
