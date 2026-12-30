import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { getGalleryImages } from "@/lib/gallery";
import PhotoViewer from "./PhotoViewer";

/** Postcards — a phone-style viewer over the first gallery photos. */
export default async function GallerySection() {
  const images = await getGalleryImages();
  // The same photo can be listed twice in the gallery; show each one once.
  const photos = [...new Map(images.map((g) => [g.src, { src: g.src, alt: g.alt }])).values()].slice(0, 16);

  return (
    <section id="gallery" className="paper py-24 sm:py-28">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <Reveal variant="up">
            <h2 className="display text-4xl text-ink sm:text-5xl">
              Postcards from the <span className="display-accent">high country.</span>
            </h2>
          </Reveal>
          <Reveal variant="up" delay={0.1}>
            <Link
              href="/gallery"
              className="group inline-flex items-center gap-2.5 rounded-full border border-ink/15 px-6 py-3 text-[0.72rem] font-extrabold uppercase tracking-[0.18em] text-ink transition-all duration-300 hover:border-coral hover:bg-coral hover:text-white"
            >
              Full gallery
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
        <PhotoViewer photos={photos} />
      </div>
    </section>
  );
}
