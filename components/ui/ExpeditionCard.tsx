import Link from "next/link";
import Image from "next/image";
import { ArrowIcon, CalendarIcon, GaugeIcon, StarIcon } from "@/components/ui/icons";
import CardGlow from "@/components/modern/CardGlow";
import CompareButton from "@/components/compare/CompareButton";
import type { CompareItem } from "@/lib/compare";
import type { Trek } from "@/lib/data";

export const expeditionHref = (e: Trek) => `/treks/${e.slug}`;

/** Parse "from $3,450" / "USD 3,200" → { currency, amount } for the hux-style
 *  price block. Defaults to USD when no currency is written in the string. */
function parsePrice(raw: string): { currency: string; amount: string } {
  const num = parseInt(raw.replace(/[^\d]/g, ""), 10) || 0;
  const cur = /aud/i.test(raw) ? "AUD" : /eur|€/i.test(raw) ? "EUR" : "USD";
  return { currency: cur, amount: num ? num.toLocaleString("en-US") : raw };
}

/**
 * Trek/peak card — matches the hux layout: image with the "All inclusive cost"
 * pill, region eyebrow, name, a divider-separated facts row
 * (days · type · grade · rating), a TRIP COST / per-person price block, and a
 * pill "View trip" button. Paradise orange accent. Wrapped in a premium
 * CardGlow shell; `index` staggers the sheen sweep.
 */
export default function ExpeditionCard({
  item,
  index = 0,
  compareItem,
}: {
  item: Trek;
  index?: number;
  compareItem?: CompareItem;
}) {
  const { currency, amount } = parsePrice(item.price);
  const typeLabel = item.kind === "peak" ? "Trekking peak" : "Trek";

  return (
    <CardGlow radius={16} sheenDelay={(index % 4) * 1.1}>
      <div className="relative h-full">
        <Link
          href={expeditionHref(item)}
          className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-cream transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_30px_60px_-35px_rgba(20,20,20,0.55)]"
        >
        {/* image */}
        <div className="relative aspect-[16/11] w-full overflow-hidden">
          <Image
            src={item.hero || item.image}
            alt={`${item.name}, Nepal`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.05]"
          />
          <span className="absolute bottom-3 left-3 rounded-md bg-saffron px-3 py-1.5 text-[0.66rem] font-bold uppercase tracking-[0.1em] text-ink shadow">
            All inclusive cost
          </span>
        </div>

        {/* body */}
        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <p className="text-[0.66rem] font-bold uppercase tracking-[0.16em] text-muted">
            {item.region}
          </p>
          <h3 className="display mt-1.5 text-2xl leading-tight text-ink transition-colors duration-300 group-hover:text-coral-dark">
            {item.name}
          </h3>

          {/* facts — days + rating on one row, type · grade below, so a long
              grade never pushes the rating onto its own broken line */}
          <div className="mt-4 space-y-2 text-[0.8rem] font-semibold text-ink-soft">
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5">
                <CalendarIcon className="h-4 w-4 text-muted" /> {item.days}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <StarIcon className="h-4 w-4 text-coral" /> 5.0
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <GaugeIcon className="h-4 w-4 shrink-0 text-muted" />
              <span className="truncate">{typeLabel} · {item.grade}</span>
            </div>
          </div>

          {/* price + CTA */}
          <div className="mt-auto border-t border-dashed border-line pt-4 sm:pt-5">
            <p className="text-[0.66rem] font-bold uppercase tracking-[0.16em] text-muted">
              Trip cost
            </p>
            <p className="mt-1 flex items-baseline gap-1.5">
              <span className="display text-2xl text-ink">
                {currency} {amount}
              </span>
              <span className="text-[0.8rem] font-medium text-muted">/ person</span>
            </p>
            <span className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-coral px-5 py-3 text-[0.72rem] font-bold uppercase tracking-[0.14em] text-ink transition-all duration-300 group-hover:bg-coral-dark group-hover:gap-3">
              View trip
              <ArrowIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
            </span>
          </div>
        </div>
        </Link>
        {compareItem && (
          <CompareButton item={compareItem} className="absolute right-3 top-3 z-10" />
        )}
      </div>
    </CardGlow>
  );
}
