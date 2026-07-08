"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap, ScrollTrigger } from "@/lib/gsap";

export type GalleryTile = { src: string; alt: string };

/**
 * Parallax gallery — three columns drifting at different speeds as the
 * section scrolls (GSAP ScrollTrigger scrub), with hover zoom + caption.
 */
export default function ParallaxGallery({ tiles }: { tiles: GalleryTile[] }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const cols = root.querySelectorAll<HTMLElement>("[data-para-col]");
    const tweens: gsap.core.Tween[] = [];
    cols.forEach((col) => {
      const speed = Number(col.dataset.paraCol || 0);
      tweens.push(
        gsap.fromTo(
          col,
          { y: speed * 60 },
          {
            y: speed * -60,
            ease: "none",
            scrollTrigger: {
              trigger: root,
              start: "top bottom",
              end: "bottom top",
              scrub: 1.1,
            },
          },
        ),
      );
    });
    return () => {
      tweens.forEach((t) => {
        t.scrollTrigger?.kill();
        t.kill();
      });
    };
  }, []);

  // Split into 3 columns round-robin.
  const columns: GalleryTile[][] = [[], [], []];
  tiles.forEach((t, i) => columns[i % 3].push(t));

  return (
    <div ref={rootRef} className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-3">
      {columns.map((col, ci) => (
        <div
          key={ci}
          data-para-col={ci === 1 ? 1.6 : ci === 0 ? 0.7 : 1}
          className={`flex flex-col gap-4 sm:gap-5 ${ci === 2 ? "hidden lg:flex" : ""} ${
            ci === 1 ? "mt-10" : ""
          }`}
        >
          {col.map((tile, i) => (
            <figure
              key={`${tile.src}-${i}`}
              className={`group relative overflow-hidden rounded-2xl ${
                i % 2 === (ci === 1 ? 1 : 0) ? "aspect-[3/4]" : "aspect-square"
              }`}
            >
              <Image
                src={tile.src}
                alt={tile.alt}
                fill
                sizes="(min-width: 1024px) 30vw, 45vw"
                className="object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark/70 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <figcaption className="absolute inset-x-0 bottom-0 translate-y-3 p-4 text-[0.72rem] font-bold tracking-wide text-cream opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                {tile.alt}
              </figcaption>
            </figure>
          ))}
        </div>
      ))}
    </div>
  );
}
