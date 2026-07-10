import type { Metadata } from "next";
import Image from "next/image";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AllReviews from "@/components/paradise/AllReviews";
import { photos } from "@/lib/data";
import { platformReviews } from "@/lib/paradise";

export const metadata: Metadata = {
  title: "Reviews — Paradise Adventure",
  description:
    "Full and frank reviews from travellers who have journeyed with Paradise Adventure — pulled from reputable platforms like TripAdvisor and Google.",
};

export default function ReviewsPage() {
  return (
    <>
      <Navbar overDark />
      <main>
        {/* Hero */}
        <section className="relative isolate flex min-h-[52vh] items-end overflow-hidden bg-dark pt-20 text-cream">
          <Image
            src={photos.himalayas}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/55 to-dark/40" />
          <div className="relative mx-auto w-full max-w-[1440px] px-4 pb-14 sm:px-6 sm:pb-20">
            <p className="eyebrow eyebrow-lined text-coral-bright">Traveller Reviews</p>
            <h1 className="display mt-5 text-6xl text-cream sm:text-7xl">
              What our guests <span className="display-accent">say.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-cream/80">
              {platformReviews.length}+ full and frank reviews from travellers who
              have walked with us — straight from TripAdvisor and Google.
            </p>
          </div>
        </section>

        {/* All reviews */}
        <section className="bg-cream py-16 sm:py-24">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
            <AllReviews />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
