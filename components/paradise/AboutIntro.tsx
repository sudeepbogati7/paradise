import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { photos } from "@/lib/data";
import { aboutParadise } from "@/lib/paradise";

/**
 * Your Trusted Partner — the reference's about block: a team/expedition photo
 * beside the brand story and a count-up stat row, on white.
 */
export default function AboutIntro() {
  return (
    <section id="about" className="bg-white py-24 sm:py-32">
      <div className="mx-auto grid max-w-[1440px] items-center gap-14 px-4 sm:px-6 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
        {/* Photo */}
        <Reveal variant="up" className="order-2 lg:order-1">
          <div className="relative">
            <div className="relative h-[26rem] overflow-hidden rounded-3xl bg-dark-3 sm:h-[32rem]">
              <Image
                src={photos.baseCamp}
                alt="A Paradise Adventure expedition team at base camp"
                fill
                sizes="(min-width:1024px) 45vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark/40 to-transparent" />
            </div>
            {/* Floating years badge */}
            <div className="absolute -bottom-6 -right-4 hidden rounded-2xl bg-coral px-7 py-5 text-center text-white shadow-[0_20px_50px_var(--orange-glow)] sm:block">
              <span className="display block text-4xl leading-none">15+</span>
              <span className="mt-1 block text-[0.62rem] font-extrabold uppercase tracking-[0.18em] text-white/85">
                Years in the Himalaya
              </span>
            </div>
          </div>
        </Reveal>

        {/* Copy */}
        <div className="order-1 lg:order-2">
          <Reveal variant="up">
            <p className="eyebrow eyebrow-lined text-coral-dark">
              Your Trusted Partner
            </p>
            <h2 className="display mt-4 text-4xl text-ink sm:text-5xl">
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

          <div className="mt-6 space-y-5">
            {aboutParadise.body.slice(0, 2).map((p, i) => (
              <Reveal key={i} variant="up" delay={0.08 + i * 0.06} y={28}>
                <p className="text-[0.96rem] leading-[1.85] text-ink-soft">{p}</p>
              </Reveal>
            ))}
          </div>

          <Reveal variant="up" delay={0.15}>
            <hr className="hairline mt-9" />
          </Reveal>

          <Reveal variant="up" delay={0.2}>
            <Link
              href="/about"
              className="group mt-10 inline-flex items-center gap-2.5 rounded-full bg-ink px-8 py-4 text-[0.72rem] font-extrabold uppercase tracking-[0.2em] text-cream transition-all duration-300 hover:bg-coral"
            >
              The full story
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
