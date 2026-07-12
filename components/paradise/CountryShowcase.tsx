"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { CalendarDays } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import CarouselArrows from "./CarouselArrows";
import type { CountryTrip } from "@/lib/paradise";

/**
 * Best of Bhutan / Best of Tibet — a titled row of trip cards (image, duration,
 * name, price) in an arrow-driven snap carousel.
 */
export default function CountryShowcase({
  id,
  title,
  accent,
  lead,
  trips,
  tone = "cream",
}: {
  id: string;
  title: string;
  accent: string;
  lead: string;
  trips: CountryTrip[];
  tone?: "cream" | "white";
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const measure = () => {
      const max = el.scrollWidth - el.clientWidth;
      setCanPrev(el.scrollLeft > 8);
      setCanNext(el.scrollLeft < max - 8);
    };
    measure();
    el.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      el.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
    };
  }, []);

  const nudge = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-country-card]");
    const amount = card ? card.offsetWidth + 20 : 320;
    el.scrollBy({ left: dir * amount, behavior: "smooth" });
  };

  return (
    <section id={id} className={tone === "white" ? "bg-white py-24 sm:py-28" : "bg-cream-deep py-24 sm:py-28"}>
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
        <Reveal variant="up" className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="display text-4xl text-ink sm:text-5xl">
            {title} <span className="display-accent">{accent}</span>
          </h2>
          <p className="mt-4 text-[0.95rem] leading-relaxed text-ink-soft">{lead}</p>
        </Reveal>

        <div className="relative">
          <div
            ref={trackRef}
            className="scrollbar-none -mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-4 pb-4 sm:-mx-6 sm:px-6"
          >
            {trips.map((t, i) => (
              <Reveal
                key={t.name}
                variant="up"
                delay={Math.min(i * 0.05, 0.2)}
                className="w-[80vw] shrink-0 snap-start sm:w-[20rem]"
              >
                <Link
                  href={t.href}
                  data-country-card
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white transition-all duration-400 hover:-translate-y-1.5 hover:border-coral/40 hover:shadow-[0_24px_54px_rgba(10,10,10,0.1)]"
                >
                  <div className="relative h-52 overflow-hidden">
                    <Image
                      src={t.image}
                      alt={t.name}
                      fill
                      sizes="(min-width:640px) 20rem, 80vw"
                      className="object-cover transition-transform duration-[1.1s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.08]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <p className="inline-flex items-center gap-1.5 text-[0.72rem] font-bold text-ink-soft">
                      <CalendarDays className="h-3.5 w-3.5 text-coral" /> {t.days}
                    </p>
                    <h3 className="display mt-2 text-lg leading-snug text-ink transition-colors duration-300 group-hover:text-coral-dark">
                      {t.name}
                    </h3>
                    <p className="mt-auto border-t border-line pt-3 text-[0.82rem] font-bold text-coral-dark">
                      {t.price}
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>

          <CarouselArrows
            onPrev={() => nudge(-1)}
            onNext={() => nudge(1)}
            canPrev={canPrev}
            canNext={canNext}
            label={`${title} trips`}
            className="mt-6 justify-center"
          />
        </div>
      </div>
    </section>
  );
}
