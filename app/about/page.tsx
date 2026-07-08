import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Reveal from "@/components/ui/Reveal";
import StatCounter from "@/components/ui/StatCounter";
import WhyParadise from "@/components/paradise/WhyParadise";
import Testimonials from "@/components/paradise/Testimonials";
import { about, stats, photos, team, certifications } from "@/lib/data";

export const metadata: Metadata = {
  title: "About — Paradise Adventure",
  description:
    "Paradise Adventure crafts luxury treks and journeys across Nepal, Tibet and Bhutan — a government-licensed Kathmandu company built by guides who grew up beneath these peaks.",
};

export default function AboutPage() {
  return (
    <>
      <Navbar overDark />
      <main>
        {/* Hero */}
        <section className="relative flex h-[80vh] min-h-[560px] items-end overflow-hidden bg-dark">
          <Image
            src={photos.khumbu}
            alt="The Khumbu valley in golden light"
            fill
            priority
            sizes="100vw"
            className="kenburns object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/45 to-dark/25" />
          <div className="relative mx-auto w-full max-w-[1440px] px-4 pb-16 sm:px-6 sm:pb-20">
            <Reveal variant="up">
              <p className="eyebrow eyebrow-lined text-coral-bright">
                About Paradise Adventure
              </p>
              <h1 className="display mt-5 max-w-4xl text-4xl text-cream sm:text-6xl lg:text-7xl">
                The Himalaya deserves to be seen{" "}
                <span className="display-accent">beautifully.</span>
              </h1>
              <p className="mt-7 max-w-xl text-base leading-relaxed text-cream/80 sm:text-lg">
                {about.mission.body[0]}
              </p>
            </Reveal>
          </div>
        </section>

        {/* Story */}
        <section id="our-story" className="paper scroll-mt-24 py-24 sm:py-32">
          <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <Reveal variant="mask" className="relative order-2 lg:order-1">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-cream-deep shadow-[0_40px_80px_-40px_rgba(10,10,10,0.5)]">
                <Image
                  src={photos.accommodation}
                  alt="Hand-selected mountain lodges on the trail"
                  fill
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover"
                />
                <span className="absolute left-5 top-5 rounded-full bg-cream/90 px-4 py-2 text-[0.66rem] font-extrabold uppercase tracking-[0.18em] text-ink backdrop-blur">
                  Comfort at altitude
                </span>
              </div>
            </Reveal>
            <Reveal variant="up" delay={0.1} className="order-1 lg:order-2">
              <p className="eyebrow eyebrow-lined text-coral-dark">
                {about.mission.eyebrow}
              </p>
              <h2 className="display mt-5 text-4xl text-ink sm:text-5xl">
                Built by those <span className="display-accent">born here.</span>
              </h2>
              <div className="mt-6 space-y-4">
                {about.mission.body.slice(1).map((p, i) => (
                  <p
                    key={p.slice(0, 40)}
                    className={`leading-[1.85] ${i === 0 ? "text-lg text-ink" : "text-ink-soft"}`}
                  >
                    {p}
                  </p>
                ))}
              </div>
              <div className="mt-9 grid grid-cols-1 gap-6 border-t border-line pt-8 min-[400px]:grid-cols-3">
                {stats.map((s) => (
                  <StatCounter key={s.label} {...s} />
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* Philosophy */}
        <section className="relative overflow-hidden bg-dark py-24 text-cream sm:py-32">
          <Image
            src={photos.nightSky}
            alt=""
            fill
            sizes="100vw"
            className="object-cover opacity-20 grayscale"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-dark via-dark/85 to-dark" />
          <div className="relative mx-auto max-w-[900px] px-4 text-center sm:px-6">
            <Reveal variant="up">
              <p className="eyebrow eyebrow-lined justify-center text-coral-bright flex">
                {about.upThere.eyebrow}
              </p>
              <h2 className="display mt-5 text-4xl sm:text-5xl lg:text-6xl">
                Luxury is <span className="display-accent">attention,</span> not
                excess.
              </h2>
            </Reveal>
            {about.upThere.body.map((p, i) => (
              <Reveal key={i} variant="up" delay={0.1 + i * 0.05}>
                <p
                  className={`mx-auto mt-7 max-w-2xl leading-[1.9] ${
                    i === 0 ? "text-lg text-cream/90" : "text-cream/65"
                  }`}
                >
                  {p}
                </p>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Team */}
        <section id="our-team" className="paper scroll-mt-24 py-24 sm:py-32">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
            <Reveal variant="up">
              <p className="eyebrow eyebrow-lined text-coral-dark">Our Team</p>
              <h2 className="display mt-5 max-w-3xl text-4xl text-ink sm:text-5xl">
                The people who make it{" "}
                <span className="display-accent">effortless.</span>
              </h2>
            </Reveal>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {team.map((m, i) => (
                <Reveal key={m.name} variant="up" delay={(i % 4) * 0.08}>
                  <div className="group">
                    <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-cream-deep">
                      <Image
                        src={m.img}
                        alt={m.name}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover grayscale transition-all duration-700 group-hover:scale-[1.04] group-hover:grayscale-0"
                      />
                      <span className="absolute left-4 top-4 rounded-full bg-dark/70 px-3 py-1 text-[0.6rem] font-extrabold uppercase tracking-[0.16em] text-cream backdrop-blur">
                        {m.tag}
                      </span>
                    </div>
                    <h3 className="display mt-4 text-2xl text-ink">{m.name}</h3>
                    <p className="text-[0.7rem] font-extrabold uppercase tracking-[0.16em] text-coral-dark">
                      {m.role}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                      {m.note}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Certifications */}
        <section id="certifications" className="scroll-mt-24 bg-cream-deep py-24 sm:py-32">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
            <div className="grid items-end gap-8 border-b border-line pb-12 lg:grid-cols-[1.4fr_1fr]">
              <Reveal variant="up">
                <p className="eyebrow eyebrow-lined text-coral-dark">
                  Certifications &amp; Associations
                </p>
                <h2 className="display mt-5 text-4xl text-ink sm:text-5xl">
                  Licensed, insured &amp;{" "}
                  <span className="display-accent">accountable.</span>
                </h2>
              </Reveal>
              <Reveal variant="up" delay={0.1}>
                <p className="max-w-sm leading-relaxed text-ink-soft lg:pb-2">
                  We hold every permit and membership that keeps you safe and our
                  crew fairly treated — and we&apos;re proud to show them.
                </p>
              </Reveal>
            </div>
            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {certifications.map((crt, i) => (
                <Reveal key={crt.name} variant="up" delay={(i % 3) * 0.07} className="h-full">
                  <div className="flex h-full items-center gap-5 rounded-2xl border border-line bg-cream p-7 transition-all duration-400 hover:-translate-y-1 hover:border-coral/40 hover:shadow-[0_18px_44px_rgba(240,123,29,0.1)] sm:p-8">
                    <span className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white p-2 ring-1 ring-line">
                      <Image
                        src={crt.logo}
                        alt={crt.name}
                        width={80}
                        height={80}
                        className="h-full w-full object-contain"
                      />
                    </span>
                    <span className="font-semibold text-ink">{crt.name}</span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Why us + testimonials (shared with home) */}
        <WhyParadise />
        <Testimonials />

        {/* Tailor-made CTA */}
        <section className="bg-dark py-24 text-cream sm:py-32">
          <div className="mx-auto max-w-[1100px] px-4 text-center sm:px-6">
            <Reveal variant="up">
              <p className="eyebrow eyebrow-lined justify-center text-coral-bright flex">
                {about.bespoke.eyebrow}
              </p>
              <h2 className="display mt-5 text-4xl sm:text-5xl lg:text-6xl">
                Dreaming of something{" "}
                <span className="display-accent">entirely yours?</span>
              </h2>
              <p className="mx-auto mt-7 max-w-xl leading-relaxed text-cream/75">
                {about.bespoke.body}
              </p>
              <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
                <Link
                  href="/#contact"
                  className="group inline-flex items-center gap-3 rounded-full bg-coral px-9 py-4 text-[0.78rem] font-extrabold uppercase tracking-[0.18em] text-white shadow-[0_14px_36px_var(--orange-glow)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-coral-dark"
                >
                  Start the conversation
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/treks"
                  className="rounded-full border border-cream/35 px-9 py-4 text-[0.78rem] font-extrabold uppercase tracking-[0.18em] text-cream transition-colors duration-300 hover:bg-cream hover:text-ink"
                >
                  Browse the journeys
                </Link>
              </div>
              <p className="mt-12 text-[0.7rem] font-extrabold uppercase tracking-[0.32em] text-cream/40">
                Walk far · Live well
              </p>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
