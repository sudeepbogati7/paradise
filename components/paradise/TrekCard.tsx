import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock, Gauge, MapPin, TrendingUp } from "lucide-react";
import CardGlow from "@/components/modern/CardGlow";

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

/** Shared journey card — image with duration/price chips, region, title,
 *  tagline and altitude/grade detail. Wrapped in a premium CardGlow shell
 *  (brand-orange edge glow + top→bottom sheen sweep). Pass `luxury` for the
 *  gold shining price and a brighter glow on the luxury-trek carousel.
 *  `index` staggers the sheen so a row shimmers out of phase. */
export default function TrekCard({
  card: c,
  luxury = false,
  index = 0,
}: {
  card: TrekCardData;
  luxury?: boolean;
  index?: number;
}) {
  return (
    <CardGlow
      radius={16}
      glow={luxury ? "212 162 78" : "240 123 29"}
      sheenDelay={(index % 4) * 1.1}
      sheenDuration={luxury ? 5 : 6.5}
    >
      <Link
        href={c.href}
        className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white transition-all duration-400 hover:-translate-y-1.5 hover:border-coral/40 hover:shadow-[0_24px_54px_rgba(10,10,10,0.1)]"
      >
        <div className="relative h-56 overflow-hidden">
          <Image
            src={c.image}
            alt={c.name}
            fill
            sizes="(min-width:640px) 22rem, 85vw"
            className="object-cover transition-transform duration-[1.1s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.08]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark/55 via-transparent to-transparent" />
          <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-cream/95 px-3 py-1 text-[0.62rem] font-extrabold uppercase tracking-[0.14em] text-ink shadow">
            <Clock className="h-3 w-3 text-coral" /> {c.days}
          </span>
          {luxury ? (
            <span className="absolute right-4 top-4 rounded-full bg-ink/85 px-3.5 py-1 text-[0.7rem] font-extrabold uppercase tracking-[0.08em] shadow-lg ring-1 ring-saffron/50 backdrop-blur">
              <span className="shine shine-gold">{c.price}</span>
            </span>
          ) : (
            <span className="absolute right-4 top-4 rounded-full bg-coral px-3.5 py-1 text-[0.7rem] font-extrabold uppercase tracking-[0.08em] text-white shadow-lg">
              {c.price}
            </span>
          )}
        </div>

        <div className="flex flex-1 flex-col p-5">
          <p className="inline-flex items-center gap-1.5 text-[0.62rem] font-extrabold uppercase tracking-[0.18em] text-coral-dark">
            <MapPin className="h-3 w-3" /> {c.region}
          </p>
          <h3 className="display mt-2 text-xl leading-snug text-ink transition-colors duration-300 group-hover:text-coral-dark">
            {c.name}
          </h3>
          <p className="mt-2 line-clamp-2 flex-1 text-[0.86rem] italic leading-relaxed text-ink-soft">
            {c.tagline}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-line pt-4 text-[0.72rem] font-bold text-ink-soft">
            <span className="inline-flex items-center gap-1.5">
              <TrendingUp className="h-3.5 w-3.5 text-coral" /> {c.altitude}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Gauge className="h-3.5 w-3.5 text-coral" /> {c.grade}
            </span>
          </div>

          <span className="mt-4 inline-flex items-center gap-1.5 text-[0.7rem] font-extrabold uppercase tracking-[0.16em] text-coral-dark">
            View trip
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </Link>
    </CardGlow>
  );
}
