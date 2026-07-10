import Link from "next/link";
import { ArrowRight, Check, Clock, Star } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { ebcOptions } from "@/lib/paradise";

/**
 * Popular Luxury Trek options — a three-way comparison of our signature
 * five-star journeys (classic, helicopter-return and full-luxury), with the
 * flagship highlighted (mirrors the reference's options row).
 */
export default function EBCOptions() {
  return (
    <section id="ebc-options" className="bg-cream py-24 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
        <Reveal variant="up" className="mx-auto mb-14 max-w-2xl text-center">
          <p className="eyebrow eyebrow-lined justify-center text-coral-dark flex">
            Journeys, Elevated
          </p>
          <h2 className="display mt-4 text-4xl text-ink sm:text-5xl">
            Popular Luxury Trek{" "}
            <span className="display-accent">options.</span>
          </h2>
          <p className="mt-4 text-[0.95rem] leading-relaxed text-ink-soft">
            Three ways to walk the Himalaya in five-star comfort — compare and
            pick the pace, comfort and length that suit you.
          </p>
        </Reveal>

        <div className="grid items-stretch gap-6 lg:grid-cols-3">
          {ebcOptions.map((o, i) => (
            <Reveal key={o.key} variant="up" delay={i * 0.08} className="h-full">
              <div
                className={`relative flex h-full flex-col overflow-hidden rounded-2xl border bg-white p-7 transition-all duration-400 hover:-translate-y-1.5 ${
                  o.best
                    ? "border-coral shadow-[0_28px_60px_rgba(240,123,29,0.16)] lg:-mt-4 lg:mb-4"
                    : "border-line hover:border-coral/40 hover:shadow-[0_22px_50px_rgba(10,10,10,0.09)]"
                }`}
              >
                {o.best && (
                  <span className="absolute right-5 top-5 inline-flex items-center gap-1.5 rounded-full bg-coral px-3 py-1 text-[0.58rem] font-extrabold uppercase tracking-[0.14em] text-white shadow">
                    <Star className="h-3 w-3 fill-white" /> {o.badge}
                  </span>
                )}
                {!o.best && (
                  <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-ink/[0.05] px-3 py-1 text-[0.58rem] font-extrabold uppercase tracking-[0.14em] text-ink-soft">
                    {o.badge}
                  </span>
                )}

                <h3
                  className={`display mt-4 text-2xl leading-snug text-ink ${
                    o.best ? "pr-24" : ""
                  }`}
                >
                  {o.name}
                </h3>

                <div className="mt-4 flex items-center gap-4 text-[0.78rem] font-bold text-ink-soft">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-4 w-4 text-coral" /> {o.duration}
                  </span>
                  <span className="h-4 w-px bg-line" />
                  <span className="text-coral-dark">{o.priceFrom}</span>
                </div>

                <ul className="mt-6 flex-1 space-y-2.5 border-t border-line pt-6">
                  {o.points.map((p) => (
                    <li
                      key={p}
                      className="flex items-start gap-2.5 text-[0.86rem] leading-snug text-ink-soft"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-alpine" />
                      {p}
                    </li>
                  ))}
                </ul>

                <Link
                  href={o.href}
                  className={`group mt-7 inline-flex items-center justify-center gap-2.5 rounded-full px-6 py-3.5 text-[0.72rem] font-extrabold uppercase tracking-[0.16em] transition-all duration-300 ${
                    o.best
                      ? "bg-coral text-white shadow-[0_12px_30px_var(--orange-glow)] hover:bg-coral-dark"
                      : "border border-ink/15 text-ink hover:border-coral hover:bg-coral hover:text-white"
                  }`}
                >
                  View this trip
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
