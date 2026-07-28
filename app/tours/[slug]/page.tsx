import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Calendar, Clock, MapPin, Star, Sparkles, Mountain, ChevronRight } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Reveal from "@/components/ui/Reveal";
import { StarIcon, ShieldIcon } from "@/components/ui/icons";
import BookingChooser from "@/components/booking/BookingChooser";
import { getTour, tours } from "@/lib/tours";
import { getAllTreks, getAllExpeditions } from "@/lib/expeditions";
import { getJourneyPackagesByCountry } from "@/lib/journeyPackages";
import { photos } from "@/lib/data";
import { CompassRose, RidgeDivider } from "@/components/paradise/illustrations";

export const dynamic = "force-dynamic";

export function generateStaticParams() {
  return tours.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tour = getTour(slug);
  if (!tour) return { title: "Tours — Paradise Adventure" };
  return { title: `${tour.name} — Paradise Adventure`, description: tour.lead };
}

// Map each tour slug to a hero photo from our gallery
const heroPhotos: Record<string, string> = {
  "luxury-travel": photos.accommodation,
  "cultural-tours": photos.nepal,
  "tibet-tours": photos.demali,
  "bhutan-tours": photos.himalayas,
  "helicopter-tours": photos.khumbu,
  "wildlife-safari": photos.walking,
};

// Showcase strip photos per slug (4 images)
const showcasePhotos: Record<string, string[]> = {
  "luxury-travel": [photos.accommodation, photos.himalayas, photos.khumbu, photos.nightSky],
  "cultural-tours": [photos.nepal, photos.baseCamp, photos.walking, photos.himalayas],
  "tibet-tours": [photos.demali, photos.himalayas, photos.baseCamp, photos.nightSky],
  "bhutan-tours": [photos.himalayas, photos.walking, photos.nepal, photos.khumbu],
  "helicopter-tours": [photos.khumbu, photos.himalayas, photos.demali, photos.baseCamp],
  "wildlife-safari": [photos.walking, photos.nepal, photos.himalayas, photos.nightSky],
};

type TripCard = {
  id: string;
  name: string;
  days: string;
  price: string;
  image: string;
  blurb: string;
  href: string;
  region?: string;
  grade?: string;
};

async function getTripCards(slug: string): Promise<TripCard[]> {
  if (slug === "tibet-tours") {
    const pkgs = await getJourneyPackagesByCountry("Tibet");
    return pkgs.map((p) => ({
      id: p.id,
      name: p.name,
      days: p.days,
      price: p.price,
      image: p.hero,
      blurb: p.lead,
      href: `/tours/tibet/${p.slug}`,
      region: p.region,
      grade: (p.facts as { label: string; value: string }[])?.find((f) => f.label === "Grade")?.value,
    }));
  }

  if (slug === "bhutan-tours") {
    const pkgs = await getJourneyPackagesByCountry("Bhutan");
    return pkgs.map((p) => ({
      id: p.id,
      name: p.name,
      days: p.days,
      price: p.price,
      image: p.hero,
      blurb: p.lead,
      href: `/tours/bhutan/${p.slug}`,
      region: p.region,
      grade: (p.facts as { label: string; value: string }[])?.find((f) => f.label === "Grade")?.value,
    }));
  }

  // For Nepal-based pages, pull from expeditions
  const treks = await getAllTreks();
  if (slug === "luxury-travel") {
    return treks.filter((t) => t.featured).slice(0, 6).map((t) => ({
      id: t.id,
      name: t.name,
      days: t.days,
      price: t.price,
      image: t.image,
      blurb: t.tagline,
      href: `/treks/${t.slug}`,
      region: t.region,
      grade: t.grade,
    }));
  }

  // helicopter-tours — show all treks but limit
  if (slug === "helicopter-tours") {
    const all = await getAllExpeditions();
    return all.slice(0, 6).map((t) => ({
      id: t.id,
      name: t.name,
      days: t.days,
      price: t.price,
      image: t.image,
      blurb: t.tagline,
      href: `/${t.kind === "peak" ? "treks" : "treks"}/${t.slug}`,
      region: t.region,
      grade: t.grade,
    }));
  }

  // cultural-tours, wildlife-safari — show treks
  return treks.slice(0, 6).map((t) => ({
    id: t.id,
    name: t.name,
    days: t.days,
    price: t.price,
    image: t.image,
    blurb: t.tagline,
    href: `/treks/${t.slug}`,
    region: t.region,
    grade: t.grade,
  }));
}

export default async function TourPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tour = getTour(slug);
  if (!tour) notFound();

  const [tripCards] = await Promise.all([getTripCards(slug)]);

  const heroImg = heroPhotos[slug] ?? photos.himalayas;
  const showcase = showcasePhotos[slug] ?? [photos.himalayas, photos.khumbu, photos.baseCamp, photos.nepal];

  // Synthetic trip used by the uniform BookingChooser (bespoke → private enquiry).
  const bookingTrip = {
    slug: `tour-${tour.slug}`,
    name: tour.name,
    image: heroImg,
    days: tour.meta.duration,
    region: tour.kicker,
    price: "On request",
  };

  return (
    <>
      <Navbar overDark />
      <main>
        {/* ── Photo Hero ── */}
        <section className="relative min-h-[92vh] overflow-hidden">
          <Image
            src={heroImg}
            alt={tour.name}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          {/* Multi-layer gradient for editorial depth */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-black/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />

          <div className="relative flex min-h-[92vh] items-center">
            <div className="mx-auto w-full max-w-[1440px] px-4 pb-24 pt-40 sm:px-6 lg:px-12">
              <Reveal variant="up">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-[0.65rem] font-extrabold uppercase tracking-[0.2em] text-white backdrop-blur-sm">
                  {tour.kicker}
                </span>
                <h1 className="display mt-6 max-w-3xl text-5xl leading-[1.05] text-white sm:text-6xl lg:text-7xl">
                  {tour.name.split(" ").slice(0, -1).join(" ")}{" "}
                  <span className="display-accent">{tour.name.split(" ").slice(-1)}</span>
                </h1>
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80">
                  {tour.lead}
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  {[
                    { Icon: Clock, label: tour.meta.duration },
                    { Icon: Calendar, label: tour.meta.bestTime },
                    { Icon: Sparkles, label: tour.meta.style },
                  ].map(({ Icon, label }) => (
                    <span
                      key={label}
                      className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[0.72rem] font-bold tracking-wide text-white/90 backdrop-blur-sm"
                    >
                      <Icon className="h-3.5 w-3.5 text-[#f07b1d]" />
                      {label}
                    </span>
                  ))}
                </div>

                <div className="mt-10 flex flex-wrap gap-4">
                  <BookingChooser
                    trip={bookingTrip}
                    privateOnly
                    noun="journey"
                    label="Design this journey"
                    className="group inline-flex items-center gap-3 rounded-full bg-[#f07b1d] px-8 py-4 text-[0.75rem] font-extrabold uppercase tracking-[0.18em] text-white shadow-[0_14px_36px_rgba(240,123,29,0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#d4690f]"
                  />
                  <a
                    href="#featured-trips"
                    className="rounded-full border border-white/30 px-8 py-4 text-[0.75rem] font-extrabold uppercase tracking-[0.18em] text-white transition-colors duration-300 hover:bg-white/10 backdrop-blur-sm"
                  >
                    Browse trips
                  </a>
                </div>
              </Reveal>
            </div>
          </div>

          {/* Scroll indicator */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40">
            <span className="text-[0.6rem] uppercase tracking-[0.2em]">Scroll</span>
            <span className="h-8 w-px bg-gradient-to-b from-white/40 to-transparent" />
          </div>
        </section>

        {/* ── Intro + Highlights ── */}
        <section className="paper py-20 sm:py-28">
          <div className="mx-auto grid max-w-[1440px] gap-14 px-4 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
            <Reveal variant="up">
              <CompassRose className="h-16 w-16 text-ink/70" />
              <h2 className="display mt-6 text-3xl text-ink sm:text-4xl">
                The journey,{" "}
                <span className="display-accent">in essence.</span>
              </h2>
              <div className="mt-6 space-y-5">
                {tour.intro.map((p) => (
                  <p key={p.slice(0, 32)} className="leading-[1.9] text-ink-soft">
                    {p}
                  </p>
                ))}
              </div>
            </Reveal>

            <div className="grid content-start gap-4 sm:grid-cols-2">
              {tour.highlights.map((h, i) => (
                <Reveal key={h.title} variant="up" delay={0.08 + (i % 4) * 0.07}>
                  <div className="h-full rounded-2xl border border-line bg-white p-6 transition-all duration-400 hover:-translate-y-1 hover:border-[#f07b1d]/40 hover:shadow-[0_18px_44px_rgba(240,123,29,0.1)]">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#f07b1d]/10 text-[#c5621a]">
                      <ShieldIcon className="h-5 w-5" />
                    </span>
                    <h3 className="display mt-4 text-lg text-ink">{h.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-soft">{h.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ── Photo Showcase Strip ── */}
        <section className="bg-white py-6">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
              {showcase.map((src, i) => (
                <Reveal key={src + i} variant="up" delay={(i % 4) * 0.07}>
                  <figure
                    className={`group relative overflow-hidden rounded-2xl ${
                      i % 2 === 0 ? "aspect-[3/4]" : "aspect-square lg:mt-8"
                    }`}
                  >
                    <Image
                      src={src}
                      alt={`${tour.name} — photo ${i + 1}`}
                      fill
                      sizes="(min-width: 1024px) 24vw, 45vw"
                      className="object-cover transition-transform duration-[1.3s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ── Signature Experiences ── */}
        <section className="bg-white py-20 sm:py-28">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
            <Reveal variant="up">
              <p className="eyebrow eyebrow-lined text-[#c5621a]">Signature Experiences</p>
              <h2 className="display mt-4 max-w-2xl text-3xl text-ink sm:text-5xl">
                Moments we <span className="display-accent">design for.</span>
              </h2>
            </Reveal>
            <div className="mt-12 grid gap-x-12 gap-y-10 md:grid-cols-2">
              {tour.experiences.map((e, i) => (
                <Reveal key={e.title} variant="up" delay={(i % 2) * 0.08}>
                  <div className="flex gap-6 border-t border-line pt-8">
                    <span className="display-accent shrink-0 text-4xl">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="display text-xl text-ink sm:text-2xl">{e.title}</h3>
                      <p className="mt-2.5 max-w-lg text-[0.95rem] leading-[1.85] text-ink-soft">
                        {e.text}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ── Featured Trips from DB ── */}
        <section id="featured-trips" className="bg-[#f6f4f1] py-20 sm:py-28">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
            <Reveal variant="up">
              <p className="eyebrow eyebrow-lined text-[#c5621a]">Featured Journeys</p>
              <div className="mt-4 flex flex-wrap items-end justify-between gap-6">
                <h2 className="display max-w-2xl text-3xl text-ink sm:text-5xl">
                  Handpicked trips,{" "}
                  <span className="display-accent">ready for you.</span>
                </h2>
                <Link
                  href="/contact"
                  className="hidden shrink-0 items-center gap-2 text-sm font-bold text-[#c5621a] hover:underline sm:flex"
                >
                  Request a custom itinerary
                  <ChevronRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>

            {tripCards.length > 0 ? (
              <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {tripCards.map((card, i) => (
                  <Reveal key={card.id} variant="up" delay={(i % 3) * 0.07}>
                    <Link
                      href={card.href}
                      className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-black/5 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_32px_64px_rgba(0,0,0,0.12)]"
                    >
                      {/* Image */}
                      <div className="relative aspect-[4/3] overflow-hidden">
                        <Image
                          src={card.image}
                          alt={card.name}
                          fill
                          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 90vw"
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

                        {/* Meta pills on image */}
                        <div className="absolute bottom-4 left-4 flex flex-wrap gap-2">
                          {card.days && (
                            <span className="flex items-center gap-1.5 rounded-full bg-black/50 px-3 py-1 text-[0.65rem] font-bold uppercase tracking-wide text-white backdrop-blur-sm">
                              <Clock className="h-3 w-3" />
                              {card.days}
                            </span>
                          )}
                          {card.region && (
                            <span className="flex items-center gap-1.5 rounded-full bg-black/50 px-3 py-1 text-[0.65rem] font-bold uppercase tracking-wide text-white backdrop-blur-sm">
                              <MapPin className="h-3 w-3" />
                              {card.region}
                            </span>
                          )}
                        </div>

                        {/* Grade badge */}
                        {card.grade && (
                          <span className="absolute right-4 top-4 rounded-full bg-[#f07b1d] px-3 py-1 text-[0.62rem] font-extrabold uppercase tracking-wide text-white">
                            {card.grade}
                          </span>
                        )}
                      </div>

                      {/* Body */}
                      <div className="flex flex-1 flex-col p-6">
                        <h3 className="display text-xl text-ink group-hover:text-[#c5621a] transition-colors duration-300">
                          {card.name}
                        </h3>
                        <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-soft line-clamp-3">
                          {card.blurb}
                        </p>

                        <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
                          <span className="text-lg font-extrabold text-[#c5621a]">
                            {card.price}
                          </span>
                          <span className="flex items-center gap-1.5 text-[0.72rem] font-bold uppercase tracking-wide text-ink/60 group-hover:text-[#c5621a] transition-colors duration-300">
                            View details
                            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                          </span>
                        </div>
                      </div>
                    </Link>
                  </Reveal>
                ))}
              </div>
            ) : (
              /* Empty state */
              <div className="mt-16 flex flex-col items-center gap-6 rounded-3xl border-2 border-dashed border-line bg-white py-20 text-center">
                <Mountain className="h-12 w-12 text-ink/20" />
                <div>
                  <p className="text-lg font-bold text-ink">Trips coming soon</p>
                  <p className="mt-1 text-sm text-ink-soft">
                    Contact us for a tailor-made itinerary designed around your dates.
                  </p>
                </div>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-[#f07b1d] px-6 py-3 text-[0.75rem] font-extrabold uppercase tracking-[0.18em] text-white hover:bg-[#d4690f] transition-colors"
                >
                  Get in touch <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            )}

            <div className="mt-10 flex sm:hidden justify-center">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#c5621a] hover:underline"
              >
                Request a custom itinerary
                <ChevronRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* ── Trust band ── */}
        <section className="border-y border-line bg-white py-12">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
            <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
              {[
                { Icon: Star, value: "5.0", label: "TripAdvisor rating" },
                { Icon: ShieldIcon, value: "19+", label: "Years of experience" },
                { Icon: Mountain, value: "500+", label: "Trips completed" },
                { Icon: StarIcon, value: "100%", label: "Private & tailor-made" },
              ].map(({ Icon, value, label }) => (
                <div key={label} className="flex flex-col items-center gap-2 text-center">
                  <Icon className="h-6 w-6 text-[#c5621a]" />
                  <p className="text-2xl font-extrabold text-ink">{value}</p>
                  <p className="text-xs text-ink-soft">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="relative overflow-hidden bg-[#0a0a0a] py-20 text-white sm:py-24">
          <div className="pointer-events-none absolute inset-0">
            <Image
              src={heroImg}
              alt=""
              fill
              sizes="100vw"
              className="object-cover object-center opacity-20"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent" />
          </div>
          <RidgeDivider className="absolute inset-x-0 top-0 h-12 w-full rotate-180 text-white/10" />
          <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
            <Reveal variant="up">
              <h2 className="display text-3xl sm:text-5xl">
                Ready when <span className="display-accent">you are.</span>
              </h2>
              <p className="mx-auto mt-5 max-w-xl leading-relaxed text-white/70">
                {tour.ctaNote}
              </p>
              <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
                <BookingChooser
                  trip={bookingTrip}
                  privateOnly
                  noun="journey"
                  label="Start the conversation"
                  className="group inline-flex items-center gap-3 rounded-full bg-[#f07b1d] px-9 py-4 text-[0.75rem] font-extrabold uppercase tracking-[0.18em] text-white shadow-[0_14px_36px_rgba(240,123,29,0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#d4690f]"
                />
                <Link
                  href="/tours"
                  className="rounded-full border border-white/30 px-9 py-4 text-[0.75rem] font-extrabold uppercase tracking-[0.18em] text-white transition-colors duration-300 hover:bg-white/10"
                >
                  Explore other tours
                </Link>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
