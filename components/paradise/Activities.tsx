"use client";

import { useCallback, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import CarouselArrows from "./CarouselArrows";
import { activities } from "@/lib/paradise";

/**
 * Activities we offer — the nav categories as photo cards in a continuously
 * looping carousel. It auto-advances (pausing on hover) and can be driven with
 * the prev/next arrows. The track is duplicated so the scroll wraps seamlessly.
 */
export default function Activities() {
  const trackRef = useRef<HTMLDivElement>(null);
  const items = [...activities, ...activities]; // duplicated for a seamless loop

  // Keep the scroll position within the first copy so it can loop forever.
  const normalize = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const half = el.scrollWidth / 2;
    if (el.scrollLeft >= half) el.scrollLeft -= half;
    else if (el.scrollLeft <= 0) el.scrollLeft += half;
  }, []);

  const step = useCallback(
    (dir: 1 | -1) => {
      const el = trackRef.current;
      if (!el) return;
      const card = el.querySelector<HTMLElement>("[data-act-card]");
      const amount = card ? card.offsetWidth + 20 : 320;
      el.scrollBy({ left: dir * amount, behavior: "smooth" });
      window.setTimeout(normalize, 420);
    },
    [normalize],
  );

  // Auto-advance; pause while hovered or when the tab is hidden.
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    // start in the middle so it can scroll both ways immediately
    el.scrollLeft = 1;
    let paused = false;
    const onEnter = () => (paused = true);
    const onLeave = () => (paused = false);
    el.addEventListener("mouseenter", onEnter);
    el.addEventListener("mouseleave", onLeave);
    const id = window.setInterval(() => {
      if (!paused && !document.hidden) step(1);
    }, 3200);
    return () => {
      window.clearInterval(id);
      el.removeEventListener("mouseenter", onEnter);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, [step]);

  return (
    <section id="activities" className="bg-white py-24 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
        <Reveal variant="up" className="mx-auto mb-10 max-w-2xl text-center">
          <h2 className="display text-4xl text-ink sm:text-5xl">
            Activities we <span className="display-accent">offer.</span>
          </h2>
          <p className="mt-4 text-[0.95rem] leading-relaxed text-ink-soft">
            Explore the wide array of experiences provided by our team,
            designed to cater to your diverse interests and needs.
          </p>
        </Reveal>

        <div
          ref={trackRef}
          onScroll={normalize}
          className="scrollbar-none -mx-4 flex gap-5 overflow-x-auto scroll-smooth px-4 pb-4 sm:-mx-6 sm:px-6"
        >
          {items.map((a, i) => (
            <Link
              key={`${a.name}-${i}`}
              href={a.href}
              data-act-card
              className="group relative block h-[26rem] w-[78vw] shrink-0 overflow-hidden rounded-2xl bg-dark-3 sm:w-[20rem]"
            >
              <Image
                src={a.image}
                alt={a.name}
                fill
                sizes="(min-width:640px) 20rem, 78vw"
                className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.09]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark/92 via-dark/25 to-transparent" />
              {a.badge && (
                <span className="absolute right-3 top-3 rounded-full bg-saffron px-3 py-1 text-[0.62rem] font-extrabold text-ink shadow">
                  {a.badge}
                </span>
              )}
              <div className="absolute inset-x-0 bottom-0 p-5">
                <h3 className="display text-xl leading-tight text-cream">{a.name}</h3>
                <span className="mt-2 inline-flex items-center gap-1.5 text-[0.66rem] font-extrabold uppercase tracking-[0.16em] text-coral-bright opacity-0 transition-all duration-400 group-hover:opacity-100">
                  Explore
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        <CarouselArrows
          onPrev={() => step(-1)}
          onNext={() => step(1)}
          label="activities"
          className="mt-8 justify-center"
        />
      </div>
    </section>
  );
}
