import Image from "next/image";
import Link from "next/link";
import { CalendarDays } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import CardGlow from "@/components/modern/CardGlow";
import EdgeCarousel from "./EdgeCarousel";
import type { CountryTrip } from "@/lib/paradise";

/**
 * Best of Bhutan / Best of Tibet — a titled row of trip cards (image, duration,
 * name, price) in the shared edge-carousel (side-end arrows + edge fade).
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
  return (
    <section
      id={id}
      className={tone === "white" ? "bg-white py-24 sm:py-28" : "bg-cream-deep py-24 sm:py-28"}
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
        <Reveal variant="up" className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="display text-4xl text-ink sm:text-5xl">
            {title} <span className="display-accent">{accent}</span>
          </h2>
          <p className="mt-4 text-[0.95rem] leading-relaxed text-ink-soft">{lead}</p>
        </Reveal>

        <EdgeCarousel
          ariaLabel={`${title} trips`}
          itemClass="w-[80vw] sm:w-[20rem]"
          fade={tone === "white" ? "white" : "cream-deep"}
          speed={40}
          reverse={tone === "white"}
          fullWidth
        >
          {trips.map((t, i) => (
            <CardGlow key={t.name} radius={16} sheenDelay={(i % 4) * 1.1}>
              <Link
                href={t.href}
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
            </CardGlow>
          ))}
        </EdgeCarousel>
      </div>
    </section>
  );
}
