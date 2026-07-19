import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/ui/Reveal";

const PARAGRAPHS = [
  "For most of trekking history, you had to choose either to see the greatest mountains on earth or be comfortable getting there. We started Paradise Adventure to end that choice — and because we wanted to build the company we wished existed when we were guiding these trails ourselves.",
  "We were born beneath these peaks. Our guides grew up in the villages you'll pass through, learned these passes before they learned to drive, and still call this range home. That's not a marketing line — it's why we can't treat a trek like a transaction. When you walk with us, you're not a booking number. You're a guest in our house, and in Nepal, a guest in the house is family.",
  "Family means we worry about the things you shouldn't have to. Every itinerary is built in-house, not licensed from a template. Every guide is certified and paid fairly, because the people keeping you safe at 5,000 metres deserve to be looked after too. Every departure carries rescue insurance, satellite communication, and daily health checks — quiet safeguards you'll hopefully never notice, because that's the point.",
];

/**
 * Your Trusted Partner — a clean expedition photo beside the brand story.
 * No badge, no eyebrow line: the heading carries it.
 */
export default function AboutIntro() {
  return (
    <section id="about" className="bg-white py-24 sm:py-32">
      <div className="mx-auto grid max-w-[1440px] items-stretch gap-14 px-4 sm:px-6 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
        {/* Photo — fills the column so it matches the copy height */}
        <Reveal variant="up" className="order-2 lg:order-1 lg:h-full">
          <div className="relative h-[26rem] overflow-hidden rounded-3xl bg-dark-3 sm:h-[34rem] lg:h-full lg:min-h-[30rem]">
            <Image
              src="/about-landing.jpeg"
              alt="A Paradise Adventure expedition in the Himalaya"
              fill
              sizes="(min-width:1024px) 45vw, 100vw"
              className="object-cover"
            />
          </div>
        </Reveal>

        {/* Copy */}
        <div className="order-1 flex flex-col justify-center lg:order-2">
          <Reveal variant="up">
            <h2 className="display text-4xl text-ink sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08]">
              The Himalaya, <span className="display-accent">uncompromised.</span>
            </h2>
          </Reveal>

          <div className="mt-7 space-y-5">
            {PARAGRAPHS.map((p, i) => (
              <Reveal key={i} variant="up" delay={0.06 + i * 0.06} y={26}>
                <p className="text-[0.96rem] leading-[1.85] text-ink-soft">{p}</p>
              </Reveal>
            ))}
          </div>

          <Reveal variant="up" delay={0.2}>
            <Link
              href="/about"
              className="group mt-9 inline-flex items-center gap-2.5 rounded-full bg-ink px-8 py-4 text-[0.72rem] font-extrabold uppercase tracking-[0.2em] text-cream transition-all duration-300 hover:bg-coral"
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
