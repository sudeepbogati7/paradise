import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Calendar, Check, MapPin, Mountain } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Reveal from "@/components/ui/Reveal";
import BookingChooser from "@/components/booking/BookingChooser";
import { getJourney, journeys } from "@/lib/journeys";

export function generateStaticParams() {
  return journeys.map((j) => ({ slug: j.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const j = getJourney(slug);
  if (!j) return { title: "Journeys — Paradise Adventure" };
  return { title: `${j.name} — Paradise Adventure`, description: j.lead };
}

/**
 * Editorial full-bleed journey page (Best of Bhutan / Tibet). Distinct from the
 * trek detail page: a cinematic hero, a story-flow overview beside a facts card,
 * a highlights strip, a day-by-day timeline, a gallery, and a sticky book bar.
 * Reuses the shared BookingChooser (private-enquiry flow) so booking stays
 * consistent with the rest of the site.
 */
export default async function JourneyTripPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const j = getJourney(slug);
  if (!j) notFound();

  const trip = {
    slug: j.slug,
    name: j.name,
    image: j.hero,
    days: j.days,
    region: j.region,
    price: j.price,
  };
  const more = journeys.filter((o) => o.country === j.country && o.slug !== j.slug).slice(0, 3);

  return (
    <>
      <Navbar overDark />
      <main className="bg-cream">
        {/* ---- Cinematic hero ---- */}
        <section className="relative isolate flex min-h-[86vh] items-end overflow-hidden bg-dark text-cream">
          <Image src={j.hero} alt={j.name} fill priority sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/40 to-dark/25" />
          <div className="absolute inset-0 bg-gradient-to-r from-dark/60 to-transparent" />

          <div className="relative mx-auto w-full max-w-[1440px] px-4 pb-16 pt-32 sm:px-6 sm:pb-24">
            <Reveal variant="up">
              <Link
                href="/#best-of-bhutan"
                className="text-[0.72rem] font-extrabold uppercase tracking-[0.2em] text-coral-bright"
              >
                Best of {j.country}
              </Link>
              <p className="mt-4 text-[0.8rem] font-bold uppercase tracking-[0.18em] text-cream/70">
                {j.kicker}
              </p>
              <h1 className="display mt-3 max-w-4xl text-5xl leading-[1.05] text-cream sm:text-7xl">
                {j.name}
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-cream/85">{j.lead}</p>

              <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm font-semibold text-cream/90">
                <span className="inline-flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-coral-bright" /> {j.region}
                </span>
                <span className="inline-flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-coral-bright" /> {j.days}
                </span>
                <span className="inline-flex items-center gap-2">
                  <Mountain className="h-4 w-4 text-coral-bright" /> {j.bestTime}
                </span>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ---- Overview story + facts card ---- */}
        <section className="mx-auto max-w-[1440px] px-4 py-20 sm:px-6 sm:py-28">
          <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
            <Reveal variant="up">
              <p className="eyebrow eyebrow-shine text-coral-dark">The journey</p>
              <h2 className="display mt-3 text-3xl text-ink sm:text-4xl">
                What makes it <span className="display-accent">unforgettable.</span>
              </h2>
              <div className="mt-6 space-y-5">
                {j.overview.map((p, i) => (
                  <p key={i} className="text-[0.98rem] leading-[1.85] text-ink-soft">
                    {p}
                  </p>
                ))}
              </div>
            </Reveal>

            {/* facts + booking */}
            <Reveal variant="up" delay={0.1}>
              <div className="lg:sticky lg:top-28">
                <div className="overflow-hidden rounded-3xl border border-line bg-white shadow-[0_40px_90px_-50px_rgba(20,20,20,0.5)]">
                  <div className="grid grid-cols-2 gap-px bg-line">
                    {j.facts.map((f) => (
                      <div key={f.label} className="bg-white p-5">
                        <p className="text-[0.62rem] font-bold uppercase tracking-[0.16em] text-muted">
                          {f.label}
                        </p>
                        <p className="display mt-1 text-lg text-ink">{f.value}</p>
                      </div>
                    ))}
                  </div>
                  <div className="border-t border-line p-6">
                    <p className="text-[0.66rem] font-bold uppercase tracking-[0.16em] text-muted">
                      Trip cost
                    </p>
                    <p className="mt-1 flex items-baseline gap-1.5">
                      <span className="display text-3xl text-ink">{j.price}</span>
                      <span className="text-[0.8rem] font-medium text-muted">/ person</span>
                    </p>
                    <BookingChooser
                      trip={trip}
                      privateOnly
                      noun="journey"
                      label="Enquire & book"
                      className="mt-5 block w-full rounded-full bg-coral px-6 py-4 text-center text-sm font-bold uppercase tracking-[0.14em] text-ink transition-colors hover:bg-coral-dark hover:text-white"
                    />
                    <p className="mt-3 text-center text-xs text-muted">
                      Bespoke departures · flexible dates
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ---- Highlights strip ---- */}
        <section className="border-y border-line bg-cream-deep py-16 sm:py-20">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
            <Reveal variant="up">
              <h2 className="display text-2xl text-ink sm:text-3xl">Trip highlights</h2>
            </Reveal>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {j.highlights.map((h, i) => (
                <Reveal key={h} variant="up" delay={Math.min(i * 0.05, 0.3)}>
                  <div className="flex h-full items-start gap-3 rounded-2xl border border-line bg-white p-5">
                    <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-coral/12 text-coral-dark">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    <span className="text-[0.92rem] font-semibold leading-snug text-ink">{h}</span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ---- Day-by-day timeline ---- */}
        <section className="mx-auto max-w-[1440px] px-4 py-20 sm:px-6 sm:py-28">
          <Reveal variant="up" className="max-w-2xl">
            <p className="eyebrow eyebrow-shine text-coral-dark">Day by day</p>
            <h2 className="display mt-3 text-3xl text-ink sm:text-4xl">
              Your <span className="display-accent">itinerary.</span>
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
            {/* timeline */}
            <ol className="relative border-l-2 border-line">
              {j.itinerary.map((d, i) => (
                <Reveal key={i} variant="up" delay={Math.min(i * 0.03, 0.3)}>
                  <li className="relative ml-6 pb-8 last:pb-0">
                    <span className="absolute -left-[1.95rem] top-1 grid h-6 w-6 place-items-center rounded-full border-2 border-coral bg-cream text-[0.6rem] font-extrabold text-coral-dark">
                      {i + 1}
                    </span>
                    <p className="text-[0.66rem] font-bold uppercase tracking-[0.16em] text-coral-dark">
                      {d.day}
                    </p>
                    <h3 className="display mt-1 text-lg text-ink">{d.title}</h3>
                    <p className="mt-1.5 text-[0.9rem] leading-relaxed text-ink-soft">{d.text}</p>
                  </li>
                </Reveal>
              ))}
            </ol>

            {/* what's included + sticky image */}
            <div className="lg:sticky lg:top-28 lg:self-start">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl">
                <Image
                  src={j.gallery[1] ?? j.hero}
                  alt={j.name}
                  fill
                  sizes="(min-width:1024px) 45vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="mt-6 rounded-3xl border border-line bg-white p-7">
                <h3 className="display text-xl text-ink">What&apos;s included</h3>
                <ul className="mt-4 space-y-3">
                  {j.included.map((inc) => (
                    <li key={inc} className="flex items-start gap-3 text-[0.9rem] text-ink-soft">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-coral" /> {inc}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ---- Gallery band ---- */}
        <section className="bg-dark py-4">
          <div className="grid grid-cols-2 gap-1 sm:grid-cols-3">
            {j.gallery.map((src, i) => (
              <div key={i} className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={src}
                  alt={`${j.name} ${i + 1}`}
                  fill
                  sizes="(min-width:640px) 33vw, 50vw"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
            ))}
          </div>
        </section>

        {/* ---- CTA band ---- */}
        <section className="relative overflow-hidden bg-dark py-20 text-cream sm:py-24">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-70"
            style={{
              background:
                "radial-gradient(60% 80% at 50% 0%, rgba(240,123,29,0.28), transparent 60%)",
            }}
          />
          <div className="relative mx-auto max-w-2xl px-4 text-center sm:px-6">
            <h2 className="display text-3xl text-cream sm:text-4xl">
              Ready for <span className="display-accent">{j.name}?</span>
            </h2>
            <p className="mt-4 leading-relaxed text-cream/70">
              Tell us your dates and preferences — we&apos;ll shape a private itinerary and handle
              every permit, flight and detail from Kathmandu onward.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <BookingChooser
                trip={trip}
                privateOnly
                noun="journey"
                label="Enquire & book"
                className="inline-flex items-center gap-2 rounded-full bg-coral px-8 py-4 text-[0.74rem] font-extrabold uppercase tracking-[0.16em] text-ink transition-colors hover:bg-coral-bright"
              />
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-cream/25 px-8 py-4 text-[0.74rem] font-extrabold uppercase tracking-[0.16em] text-cream transition-colors hover:border-coral-bright hover:text-coral-bright"
              >
                Ask a question
              </Link>
            </div>
          </div>
        </section>

        {/* ---- More journeys ---- */}
        {more.length > 0 && (
          <section className="mx-auto max-w-[1440px] px-4 py-20 sm:px-6 sm:py-24">
            <Reveal variant="up">
              <h2 className="display text-2xl text-ink sm:text-3xl">
                More of <span className="display-accent">{j.country}.</span>
              </h2>
            </Reveal>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {more.map((o, i) => (
                <Reveal key={o.slug} variant="up" delay={Math.min(i * 0.05, 0.2)}>
                  <Link
                    href={`/journeys/trip/${o.slug}`}
                    className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white transition-all duration-300 hover:-translate-y-1 hover:border-coral/40 hover:shadow-[0_30px_60px_-35px_rgba(20,20,20,0.55)]"
                  >
                    <div className="relative aspect-[16/11] overflow-hidden">
                      <Image
                        src={o.hero}
                        alt={o.name}
                        fill
                        sizes="(min-width:1024px) 30vw, 90vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <p className="text-[0.66rem] font-bold uppercase tracking-[0.16em] text-muted">
                        {o.days}
                      </p>
                      <h3 className="display mt-1.5 text-xl text-ink transition-colors group-hover:text-coral-dark">
                        {o.name}
                      </h3>
                      <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-[0.7rem] font-extrabold uppercase tracking-[0.16em] text-coral-dark">
                        View journey
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
