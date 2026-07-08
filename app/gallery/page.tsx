import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import GalleryMasonry from "@/components/sections/GalleryMasonry";
import { showreel } from "@/lib/data";
import { getGalleryImages } from "@/lib/gallery";

export const metadata: Metadata = {
  title: "Gallery — Paradise Adventure",
  description: "Photographs and film from the field — Nepal, the Khumbu and beyond.",
};

export const revalidate = 0; // always read the live DB — no caching

export default async function GalleryPage() {
  const galleryPhotos = await getGalleryImages();
  return (
    <>
      <Navbar overDark />
      <main>
        {/* header with background video */}
        <section className="relative isolate flex min-h-[62vh] items-end overflow-hidden bg-dark pt-20 text-cream">
          <video
            autoPlay
            muted
            loop
            playsInline
            poster={showreel.poster}
            className="absolute inset-0 h-full w-full object-cover opacity-45 grayscale"
          >
            <source src={showreel.src} type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/55 to-dark/35" />
          <div className="absolute inset-0 bg-gradient-to-r from-dark/80 to-transparent" />

          <div className="relative mx-auto w-full max-w-[1440px] px-4 pb-14 sm:px-6 sm:pb-20">
            <p className="eyebrow eyebrow-lined text-coral-bright">
              The Gallery
            </p>
            <h1 className="display mt-5 text-6xl text-cream sm:text-7xl">
              Moments in <span className="display-accent">Paradise.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-cream/80">
              {galleryPhotos.length} frames from the high places — base camps,
              summit ridges and the long walks in between.
            </p>
          </div>
        </section>

        {/* all photos */}
        <section className="paper py-16 sm:py-24">
          <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
            <GalleryMasonry items={galleryPhotos} />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
