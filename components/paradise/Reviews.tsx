"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ExternalLink, Star } from "lucide-react";
import { GoogleIcon, TripadvisorIcon } from "@/components/ui/icons";
import Reveal from "@/components/ui/Reveal";
import ReviewCard from "./ReviewCard";
import { paradise, platformReviews, reviewPlatforms } from "@/lib/paradise";

/** One platform block: header (logo + rating + count) + review carousel. */
function PlatformBlock({ platformKey }: { platformKey: "tripadvisor" | "google" }) {
  const platform = reviewPlatforms.find((p) => p.key === platformKey)!;
  const reviews = platformReviews.filter((r) => r.source === platformKey);
  const isGoogle = platformKey === "google";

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
    const card = el.querySelector<HTMLElement>("[data-review-card]");
    const step = card ? card.offsetWidth + 24 : 360;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  const starCls = isGoogle ? "fill-[#0f9d58] text-[#0f9d58]" : "fill-saffron text-saffron";
  // TripAdvisor links to the profile; Google reviews open a maps search fallback.
  const platformUrl = isGoogle
    ? "https://www.google.com/search?q=Paradise+Adventure+Nepal+reviews"
    : paradise.social.tripadvisor;

  return (
    <div>
      {/* Platform header */}
      <Reveal variant="up" className="flex flex-col items-center text-center">
        <span className="inline-flex items-center gap-2.5">
          {isGoogle ? (
            <GoogleIcon className="h-7 w-7" />
          ) : (
            <TripadvisorIcon className="h-7 w-7 text-tripadvisor" />
          )}
          <span className="display text-2xl text-ink sm:text-3xl">{platform.label}</span>
        </span>
        <a
          href={platformUrl}
          target="_blank"
          rel="noreferrer"
          className="group mt-3 inline-flex items-center gap-2 text-sm font-semibold text-ink-soft transition-colors hover:text-coral-dark"
        >
          <span className="text-base font-extrabold text-ink">{platform.rating}</span>
          <span className="flex items-center gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className={`h-4 w-4 ${starCls}`} />
            ))}
          </span>
          <span className="underline decoration-line underline-offset-4 group-hover:decoration-coral">
            {platform.count}
          </span>
          <ExternalLink className="h-3.5 w-3.5 opacity-60" />
        </a>
      </Reveal>

      {/* Review carousel */}
      <div
        ref={trackRef}
        className="scrollbar-none -mx-4 mt-8 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth px-4 pb-2 sm:-mx-6 sm:px-6"
      >
        {reviews.map((r, i) => (
          <Reveal
            key={`${r.author}-${i}`}
            variant="up"
            delay={Math.min(i * 0.05, 0.25)}
            className="w-[85vw] shrink-0 snap-start sm:w-[23rem]"
          >
            <div data-review-card className="h-full">
              <ReviewCard review={r} />
            </div>
          </Reveal>
        ))}
      </div>

      {/* Arrows */}
      <div className="mt-5 flex items-center justify-center gap-3">
        <button
          type="button"
          aria-label={`Previous ${platform.label} review`}
          onClick={() => nudge(-1)}
          disabled={!canPrev}
          className="grid h-10 w-10 place-items-center rounded-full border border-line text-ink transition-all hover:border-coral hover:bg-coral hover:text-white disabled:opacity-30 disabled:hover:border-line disabled:hover:bg-transparent disabled:hover:text-ink"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>
        <button
          type="button"
          aria-label={`Next ${platform.label} review`}
          onClick={() => nudge(1)}
          disabled={!canNext}
          className="grid h-10 w-10 place-items-center rounded-full border border-line text-ink transition-all hover:border-coral hover:bg-coral hover:text-white disabled:opacity-30 disabled:hover:border-line disabled:hover:bg-transparent disabled:hover:text-ink"
        >
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

/**
 * Traveller Reviews — full, frank reviews pulled from reputable platforms,
 * split into a TripAdvisor block and a Google block, each with its own header
 * and carousel, plus a "Read all our reviews" link to the /reviews page.
 */
export default function Reviews() {
  return (
    <section id="reviews" className="bg-white py-24 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
        <Reveal variant="up" className="mx-auto max-w-2xl text-center">
          <p className="eyebrow eyebrow-lined justify-center text-coral-dark flex">
            Traveller Reviews
          </p>
          <h2 className="display mt-4 text-4xl text-ink sm:text-5xl">
            In our travellers&apos; <span className="display-accent">own words.</span>
          </h2>
          <p className="mt-4 text-[0.95rem] leading-relaxed text-ink-soft">
            These full and frank reviews are from travellers who have journeyed
            with Paradise Adventure. The reviews shown here are from reputable
            travel websites like TripAdvisor &amp; Google.
          </p>
        </Reveal>

        <div className="mt-14 space-y-20">
          <PlatformBlock platformKey="tripadvisor" />
          <PlatformBlock platformKey="google" />
        </div>

        <div className="mt-14 flex justify-center">
          <Link
            href="/reviews"
            className="group inline-flex items-center gap-2.5 rounded-full border border-ink/20 px-8 py-4 text-[0.72rem] font-extrabold uppercase tracking-[0.18em] text-ink transition-all duration-300 hover:border-coral hover:bg-coral hover:text-white"
          >
            Read all our reviews
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
