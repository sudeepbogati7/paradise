import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import CardGlow from "@/components/modern/CardGlow";

/**
 * Fact icon rendered from a /public SVG via CSS mask, so the illustration
 * inherits the surrounding text colour (currentColor) exactly like the old
 * lucide icons did — e.g. muted for facts, coral for the rating.
 */
function FactIcon({ src, className = "h-4 w-4" }: { src: string; className?: string }) {
  return (
    <span
      aria-hidden
      className={`inline-block shrink-0 bg-current ${className}`}
      style={{
        maskImage: `url(${src})`,
        WebkitMaskImage: `url(${src})`,
        maskRepeat: "no-repeat",
        WebkitMaskRepeat: "no-repeat",
        maskPosition: "center",
        WebkitMaskPosition: "center",
        maskSize: "contain",
        WebkitMaskSize: "contain",
      }}
    />
  );
}

export type TrekCardData = {
  slug: string;
  href: string;
  name: string;
  region: string;
  days: string;
  altitude: string;
  grade: string;
  price: string;
  image: string;
  tagline: string;
};

/** Parse "from $3,450" / "AUD 22,500" → { currency, amount } for the TRIP COST
 *  block. Defaults to USD when no currency is written in the string. */
function parsePrice(raw: string): { currency: string; amount: string } {
  const num = parseInt(raw.replace(/[^\d]/g, ""), 10) || 0;
  const currency = /aud/i.test(raw) ? "AUD" : /eur|€/i.test(raw) ? "EUR" : "USD";
  return { currency, amount: num ? num.toLocaleString("en-US") : raw };
}

/**
 * Shared journey card — matches the hux listing card: image with the "All
 * inclusive cost" pill, region eyebrow, bold name, a divider-separated facts
 * row (days · type · grade · rating), and a TRIP COST / per-person price block
 * with a full-width pill "View trip" button (interactive on hover). Wrapped in
 * a premium CardGlow shell; `luxury` gives the gold accent, `index` staggers
 * the sheen so a row shimmers out of phase.
 */
export default function TrekCard({
  card: c,
  luxury = false,
  index = 0,
}: {
  card: TrekCardData;
  luxury?: boolean;
  index?: number;
}) {
  const { currency, amount } = parsePrice(c.price);
  const typeLabel = luxury ? "Luxury trek" : "Trek";

  return (
    <CardGlow
      radius={16}
      glow={luxury ? "212 162 78" : "240 123 29"}
      sheenDelay={(index % 4) * 1.1}
      sheenDuration={luxury ? 5 : 6.5}
    >
      <Link
        href={c.href}
        className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-cream transition-all duration-300 hover:-translate-y-1 hover:border-coral/40 hover:shadow-[0_30px_60px_-35px_rgba(20,20,20,0.55)]"
      >
        {/* image */}
        <div className="relative aspect-[16/11] w-full overflow-hidden">
          <Image
            src={c.image}
            alt={c.name}
            fill
            sizes="(min-width:640px) 22rem, 85vw"
            className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.05]"
          />
          <span className="absolute bottom-3 left-3 rounded-md bg-saffron px-3 py-1.5 text-[0.66rem] font-bold uppercase tracking-[0.1em] text-ink shadow">
            All inclusive cost
          </span>
        </div>

        {/* body */}
        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <p className="text-[0.66rem] font-bold uppercase tracking-[0.16em] text-muted">
            {c.region}
          </p>
          <h3 className="display mt-1.5 text-2xl leading-tight text-ink transition-colors duration-300 group-hover:text-coral-dark">
            {c.name}
          </h3>

          {/* facts — days + rating on one row, type · grade below, so a long
              grade never pushes the rating onto its own broken line */}
          <div className="mt-4 space-y-2 text-[0.8rem] font-semibold text-ink-soft">
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5">
                <FactIcon src="/short-treks.svg" className="h-4 w-4 text-muted" /> {c.days}
              </span>
              <span className="inline-flex items-center gap-1.5 text-coral">
                <FactIcon src="/stats/reviews.svg" className="h-4 w-4" /> 5.0
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <FactIcon src="/experience.svg" className="h-4 w-4 text-muted" />
              <span className="truncate">{typeLabel} · {c.grade}</span>
            </div>
          </div>

          {/* price + CTA — pinned to the bottom */}
          <div className="mt-auto border-t border-dashed border-line pt-4 sm:pt-5">
            <p className="text-[0.66rem] font-bold uppercase tracking-[0.16em] text-muted">
              Trip cost
            </p>
            <p className="mt-1 flex items-baseline gap-1.5">
              {luxury ? (
                <span className="display text-2xl">
                  <span className="shine shine-gold">
                    {currency} {amount}
                  </span>
                </span>
              ) : (
                <span className="display text-2xl text-ink">
                  {currency} {amount}
                </span>
              )}
              <span className="text-[0.8rem] font-medium text-muted">/ person</span>
            </p>

            {/* interactive pill button */}
            <span className="relative mt-4 flex w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-coral px-5 py-3.5 text-[0.72rem] font-bold uppercase tracking-[0.14em] text-ink shadow-[0_10px_24px_-12px_rgba(240,123,29,0.9)] transition-all duration-300 group-hover:bg-coral-dark group-hover:shadow-[0_16px_30px_-12px_rgba(197,98,26,0.95)]">
              {/* sheen that sweeps across on hover */}
              <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full" />
              <span className="relative">View trip</span>
              <ArrowRight className="relative h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </span>
          </div>
        </div>
      </Link>
    </CardGlow>
  );
}
