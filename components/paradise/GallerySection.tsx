import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { getGalleryImages } from "@/lib/gallery";

type Tile = { src: string; alt: string };

/** One auto-scrolling ribbon row. The track is duplicated so the loop is
 *  seamless; `reverse` runs it the opposite way. */
function Ribbon({ tiles, reverse = false }: { tiles: Tile[]; reverse?: boolean }) {
  const row = [...tiles, ...tiles];
  return (
    <div className="overflow-hidden">
      <div
        className={`marquee-track flex w-max gap-4 ${reverse ? "fog-rev" : ""}`}
        style={{ animationDuration: "60s" }}
      >
        {row.map((t, i) => (
          <span
            key={`${t.src}-${i}`}
            className="relative h-48 w-72 shrink-0 overflow-hidden rounded-2xl bg-dark-3 sm:h-56 sm:w-80"
          >
            <Image src={t.src} alt={t.alt} fill sizes="320px" className="object-cover" />
          </span>
        ))}
      </div>
    </div>
  );
}

/** Moments in Paradise — two ribbon rows scrolling in opposite directions. */
export default async function GallerySection() {
  const images = await getGalleryImages();
  const tiles = images.slice(0, 16).map((g) => ({ src: g.src, alt: g.alt }));
  const mid = Math.ceil(tiles.length / 2);
  const rowA = tiles.slice(0, mid);
  const rowB = tiles.slice(mid);

  return (
    <section id="gallery" className="paper py-24 sm:py-28">
      <div className="mx-auto mb-12 flex max-w-[1440px] flex-wrap items-end justify-between gap-6 px-4 sm:px-6">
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

      {/* Two opposite-direction ribbons, edge-faded */}
      <div
        className="flex flex-col gap-4"
        style={{
          maskImage: "linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent)",
          WebkitMaskImage: "linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent)",
        }}
      >
        <Ribbon tiles={rowA} />
        <Ribbon tiles={rowB.length ? rowB : rowA} reverse />
      </div>
    </section>
  );
}
