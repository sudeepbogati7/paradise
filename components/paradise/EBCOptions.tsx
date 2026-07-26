import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays } from "lucide-react";
import CardGlow from "@/components/modern/CardGlow";
import Reveal from "@/components/ui/Reveal";
import { ebcOptions } from "@/lib/paradise";

const badgeStyles = [
  "bg-sky-500 text-white",
  "bg-emerald-500 text-white",
  "bg-saffron text-ink",
];

/**
 * Three fixed luxury options. The compact feature lists are supplied by the
 * shared option data so card copy remains a single source of truth.
 */
export default function EBCOptions() {
  return (
    <section id="ebc-options" className="bg-cream py-24 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
        <Reveal variant="up" className="mx-auto mb-12 max-w-3xl text-center">
          <h2 className="display text-4xl text-ink sm:text-5xl">
            Popular Luxury Trek{" "}
            <span className="display-accent">options.</span>
          </h2>
          <p className="mt-4 text-[0.95rem] leading-relaxed text-ink-soft">
            Compare three signature ways to experience Everest, from the
            classic trail to a fully private luxury departure.
          </p>
        </Reveal>

        <div className="grid items-stretch gap-6 lg:grid-cols-3">
          {ebcOptions.map((option, index) => (
            <Reveal
              key={option.key}
              variant="up"
              delay={Math.min(index * 0.08, 0.2)}
              className="h-full"
            >
              <CardGlow
                radius={16}
                glow={index === 2 ? "212 162 78" : "240 123 29"}
                sheenDelay={index * 1.1}
              >
                <article
                  data-luxury-card
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white transition-all duration-300 hover:-translate-y-1 hover:border-coral/40 hover:shadow-[0_30px_70px_-45px_rgba(20,20,20,0.55)]"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={option.image}
                      alt={option.name}
                      fill
                      sizes="(min-width:1024px) 31vw, (min-width:640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <span
                      className={`absolute left-4 top-4 rounded-full px-3 py-1.5 text-[0.68rem] font-extrabold tracking-wide shadow ${badgeStyles[index]}`}
                    >
                      {option.badge}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <p className="inline-flex items-center gap-2 text-[0.78rem] font-semibold text-ink-soft">
                      <CalendarDays className="h-4 w-4 text-coral" />
                      {option.duration}
                    </p>
                    <h3 className="display mt-3 text-2xl leading-tight text-ink">
                      {option.name}
                    </h3>
                    <p className="mt-2 text-sm font-extrabold text-coral-dark">
                      {option.priceFrom.replace("from $", "from USD ")}
                    </p>

                    <ul className="mt-5 flex-1 space-y-2 border-t border-line pt-5">
                      {option.points.slice(0, 6).map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-[0.84rem] leading-snug text-ink-soft"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-coral" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    <Link
                      href={option.href}
                      className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-5 py-3.5 text-[0.7rem] font-extrabold uppercase tracking-[0.15em] text-white transition-all duration-300 hover:bg-coral hover:text-ink"
                    >
                      View trek
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                  </div>
                </article>
              </CardGlow>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

