import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Reveal from "@/components/ui/Reveal";
import { photos } from "@/lib/data";
import { whyReasons, whyParadiseIntro, type WhyReason } from "@/lib/paradise";
import {
  ExpertsIllo,
  GuaranteedIllo,
  ResponsibleIllo,
  SafetyIllo,
  ServiceIllo,
  ValueIllo,
} from "@/components/paradise/why-illustrations";

export const metadata: Metadata = {
  title: "Why Paradise Adventure — Our Promise in the Himalaya",
  description:
    "Local Himalayan experts, an uncompromising safety standard, unbeatable value, top-notch service, socially responsible travel and guaranteed departures — the six promises behind every Paradise Adventure journey.",
};

const illos: Record<WhyReason["illo"], (p: { className?: string }) => React.ReactElement> = {
  experts: ExpertsIllo,
  safety: SafetyIllo,
  value: ValueIllo,
  service: ServiceIllo,
  responsible: ResponsibleIllo,
  guaranteed: GuaranteedIllo,
};

export default function WhyParadisePage() {
  return (
    <>
      <Navbar overDark />
      <main>
        {/* Hero */}
        <section className="relative isolate flex min-h-[60vh] items-end overflow-hidden bg-dark pt-20 text-cream">
          <Image
            src={photos.demali}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/55 to-dark/40" />
          <div className="absolute inset-0 bg-gradient-to-r from-dark/80 to-transparent" />
          <div className="relative mx-auto w-full max-w-[1440px] px-4 pb-16 sm:px-6 sm:pb-24">
            <p className="eyebrow eyebrow-lined text-coral-bright">The Paradise Standard</p>
            <h1 className="display mt-5 max-w-4xl text-5xl leading-[1.04] text-cream sm:text-7xl">
              Why travellers choose{" "}
              <span className="display-accent">Paradise.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-cream/80">
              {whyParadiseIntro}
            </p>
          </div>
        </section>

        {/* Reason quick-nav */}
        <section className="border-b border-line bg-cream-deep">
          <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-center gap-x-8 gap-y-3 px-4 py-6 sm:px-6">
            {whyReasons.map((r) => (
              <a
                key={r.key}
                href={`#${r.key}`}
                className="text-[0.74rem] font-bold uppercase tracking-[0.14em] text-ink-soft transition-colors hover:text-coral-dark"
              >
                {r.title}
              </a>
            ))}
          </div>
        </section>

        {/* Detailed reason sections (alternating) */}
        {whyReasons.map((r, i) => {
          const Illo = illos[r.illo];
          const flip = i % 2 === 1;
          return (
            <section
              key={r.key}
              id={r.key}
              className={`scroll-mt-28 py-20 sm:py-24 ${i % 2 === 1 ? "bg-cream-deep" : "bg-white"}`}
            >
              <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20">
                {/* Photo */}
                <Reveal variant="up" className={flip ? "lg:order-2" : ""}>
                  <div className="relative h-[24rem] overflow-hidden rounded-3xl bg-dark-3 sm:h-[30rem]">
                    <Image
                      src={r.image}
                      alt={r.title}
                      fill
                      sizes="(min-width:1024px) 45vw, 100vw"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark/40 to-transparent" />
                  </div>
                </Reveal>

                {/* Copy */}
                <div className={flip ? "lg:order-1" : ""}>
                  <Reveal variant="up">
                    <div className="flex items-center gap-4">
                      <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-coral/10 text-coral-dark">
                        <Illo className="h-11 w-11" />
                      </span>
                      <div>
                        <p className="text-[0.66rem] font-extrabold uppercase tracking-[0.22em] text-coral-dark">
                          Reason {String(i + 1).padStart(2, "0")}
                        </p>
                        <h2 className="display text-3xl text-ink sm:text-4xl">{r.title}</h2>
                      </div>
                    </div>
                  </Reveal>

                  <div className="mt-6 space-y-4">
                    {r.detail.map((p, j) => (
                      <Reveal key={j} variant="up" delay={0.06 + j * 0.05} y={26}>
                        <p className="text-[0.96rem] leading-[1.85] text-ink-soft">{p}</p>
                      </Reveal>
                    ))}
                  </div>

                  <Reveal variant="up" delay={0.15}>
                    <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                      {r.points.map((pt) => (
                        <li
                          key={pt}
                          className="flex items-start gap-2.5 text-[0.88rem] leading-snug text-ink"
                        >
                          <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-alpine/12 text-alpine">
                            <Check className="h-3 w-3" />
                          </span>
                          {pt}
                        </li>
                      ))}
                    </ul>
                  </Reveal>
                </div>
              </div>
            </section>
          );
        })}

        {/* CTA */}
        <section className="relative overflow-hidden bg-dark py-24 text-cream sm:py-28">
          <Image
            src={photos.himalayas}
            alt=""
            fill
            sizes="100vw"
            className="object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-dark/90 via-dark/80 to-dark" />
          <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
            <p className="eyebrow eyebrow-lined justify-center text-coral-bright flex">
              Ready When You Are
            </p>
            <h2 className="display mt-5 text-4xl sm:text-5xl">
              Walk the Himalaya with a team you can{" "}
              <span className="display-accent">trust.</span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-[0.98rem] leading-relaxed text-cream/70">
              Tell us your dates and your dream — our travel designers reply
              personally, usually within a day.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/#contact"
                className="group inline-flex items-center gap-2.5 rounded-full bg-coral px-8 py-4 text-[0.72rem] font-extrabold uppercase tracking-[0.18em] text-white shadow-[0_14px_36px_var(--orange-glow)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-coral-dark"
              >
                Start the conversation
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link
                href="/treks"
                className="inline-flex items-center gap-2.5 rounded-full border border-white/25 px-8 py-4 text-[0.72rem] font-extrabold uppercase tracking-[0.18em] text-cream transition-colors duration-300 hover:border-coral hover:text-coral-bright"
              >
                Browse all treks
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
