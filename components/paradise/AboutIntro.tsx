import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import StatCounter from "@/components/ui/StatCounter";
import { RidgeDivider } from "@/components/paradise/illustrations";
import { aboutParadise } from "@/lib/paradise";

/**
 * About — deliberately text-only (per the brief): a centred serif statement
 * on white, staggered paragraph reveals and a count-up stat row.
 */
export default function AboutIntro() {
  return (
    <section id="about" className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
        <Reveal variant="fade">
          <RidgeDivider className="mx-auto mb-10 h-12 w-full max-w-md text-ink/35" />
        </Reveal>
        <Reveal variant="up">
          <p className="eyebrow eyebrow-lined text-coral-dark">
            {aboutParadise.eyebrow}
          </p>
        </Reveal>

        <Reveal variant="up" delay={0.08}>
          <h2 className="display mt-6 text-4xl text-ink sm:text-5xl lg:text-6xl">
            {aboutParadise.title.map((part) =>
              part.accent ? (
                <span key={part.text} className="display-accent">
                  {part.text}
                </span>
              ) : (
                <span key={part.text}>{part.text}</span>
              ),
            )}
          </h2>
        </Reveal>

        <div className="mt-10 space-y-6 text-left sm:text-center">
          {aboutParadise.body.map((p, i) => (
            <Reveal key={i} variant="up" delay={0.1 + i * 0.08} y={32}>
              <p
                className={
                  i === aboutParadise.body.length - 1
                    ? "display-accent text-lg leading-relaxed sm:text-xl"
                    : "text-[0.98rem] leading-[1.9] text-ink-soft"
                }
              >
                {p}
              </p>
            </Reveal>
          ))}
        </div>

        <Reveal variant="up" delay={0.15}>
          <hr className="hairline mx-auto mt-14 w-2/3" />
          <div className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
            {aboutParadise.stats.map((s) => (
              <StatCounter
                key={s.label}
                value={s.value}
                suffix={s.suffix}
                label={s.label}
              />
            ))}
          </div>
        </Reveal>

        <Reveal variant="up" delay={0.2}>
          <Link
            href="/about"
            className="group mt-14 inline-flex items-center gap-2.5 rounded-full bg-ink px-8 py-4 text-[0.72rem] font-extrabold uppercase tracking-[0.2em] text-cream transition-all duration-300 hover:bg-coral"
          >
            The full story
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
