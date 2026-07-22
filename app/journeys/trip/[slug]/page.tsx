import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Reveal from "@/components/ui/Reveal";
import { ClockIcon, MapPinIcon, StarIcon, UsersIcon } from "@/components/ui/icons";
import BookingChooser from "@/components/booking/BookingChooser";
import TripOverview, { type OverviewItem } from "@/components/paradise/TripOverview";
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

/** Map the journey's facts + fields into the shared "at a glance" overview. */
function buildOverview(j: NonNullable<ReturnType<typeof getJourney>>): OverviewItem[] {
  const byLabel = (l: string) => j.facts.find((f) => f.label.toLowerCase().includes(l))?.value;
  return [
    { icon: "country", label: "Country", value: j.country },
    { icon: "duration", label: "Duration", value: j.days },
    { icon: "difficulty", label: "Difficulty", value: byLabel("grade") ?? "Moderate" },
    { icon: "activity", label: "Style", value: byLabel("style") ?? "Guided" },
    { icon: "altitude", label: "Max. altitude", value: byLabel("altitude") ?? byLabel("avg") ?? "—" },
    { icon: "season", label: "Best season", value: j.bestTime },
    { icon: "lodging", label: "Accommodation", value: "Hotels & lodges" },
    { icon: "meals", label: "Meals", value: "Included" },
    { icon: "startEnd", label: "Region", value: j.region },
  ];
}

/**
 * Bhutan / Tibet journey detail — same layout language as the trek detail page:
 * a hero, the "at a glance" overview grid, highlights, a day-by-day itinerary
 * and a sticky booking sidebar (private-enquiry flow via BookingChooser).
 */
export default async function JourneyTripPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const j = getJourney(slug);
  if (!j) notFound();

  const trip = { slug: j.slug, name: j.name, image: j.hero, days: j.days, region: j.region, price: j.price };
  const overview = buildOverview(j);
  const more = journeys.filter((o) => o.country === j.country && o.slug !== j.slug).slice(0, 3);

  return (
    <>
      <Navbar overDark />
      <main className="bg-cream">
        {/* ---- Hero ---- */}
        <section className="relative isolate flex min-h-[64vh] items-end overflow-hidden bg-dark text-cream">
          <Image src={j.hero} alt={j.name} fill priority sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/45 to-dark/25" />
          <div className="relative mx-auto w-full max-w-[1440px] px-4 pb-14 pt-32 sm:px-6 sm:pb-18">
            <Reveal variant="up">
              <Link href={`/${j.country.toLowerCase()}`} className="text-[0.72rem] font-extrabold uppercase tracking-[0.2em] text-coral-bright">
                Best of {j.country}
              </Link>
              <h1 className="display mt-3 max-w-4xl text-5xl leading-[1.05] text-cream sm:text-6xl">{j.name}</h1>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-cream/85">{j.lead}</p>
              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-semibold text-cream/90">
                <span className="inline-flex items-center gap-2"><MapPinIcon className="h-4 w-4 text-coral-bright" /> {j.region}</span>
                <span className="inline-flex items-center gap-2"><ClockIcon className="h-4 w-4 text-coral-bright" /> {j.days}</span>
                <span className="inline-flex items-center gap-2"><StarIcon className="h-4 w-4 text-coral-bright" /> 5.0</span>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ---- Body: content + booking sidebar ---- */}
        <section className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 sm:py-20">
          <div className="grid gap-10 lg:grid-cols-[1fr_360px] lg:gap-14">
            {/* main */}
            <div>
              {/* overview intro */}
              <Reveal variant="up">
                <h2 className="display text-3xl text-ink sm:text-4xl">
                  About this <span className="display-accent">journey.</span>
                </h2>
                <div className="mt-5 space-y-4">
                  {j.overview.map((p, i) => (
                    <p key={i} className="text-[0.96rem] leading-[1.85] text-ink-soft">{p}</p>
                  ))}
                </div>
              </Reveal>

              {/* at a glance */}
              <Reveal variant="up" className="mt-10">
                <h3 className="display text-2xl text-ink sm:text-3xl">At a glance</h3>
                <span className="mt-3 block h-0.5 w-16 bg-coral" />
                <div className="mt-6">
                  <TripOverview items={overview} />
                </div>
              </Reveal>

              {/* highlights */}
              <Reveal variant="up" className="mt-12">
                <h3 className="display text-2xl text-ink sm:text-3xl">Trip highlights</h3>
                <span className="mt-3 block h-0.5 w-16 bg-coral" />
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {j.highlights.map((h) => (
                    <div key={h} className="flex items-start gap-3 rounded-2xl border border-line bg-white p-4">
                      <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-coral text-white">
                        <Check className="h-3.5 w-3.5" />
                      </span>
                      <span className="leading-snug text-ink">{h}</span>
                    </div>
                  ))}
                </div>
              </Reveal>

              {/* itinerary */}
              <Reveal variant="up" className="mt-12">
                <h3 className="display text-2xl text-ink sm:text-3xl">Day by day</h3>
                <span className="mt-3 block h-0.5 w-16 bg-coral" />
                <ol className="relative mt-8 border-l-2 border-line">
                  {j.itinerary.map((d, i) => (
                    <li key={i} className="relative ml-6 pb-8 last:pb-0">
                      <span className="absolute -left-[1.95rem] top-1 grid h-6 w-6 place-items-center rounded-full border-2 border-coral bg-cream text-[0.6rem] font-extrabold text-coral-dark">
                        {i + 1}
                      </span>
                      <p className="text-[0.66rem] font-bold uppercase tracking-[0.16em] text-coral-dark">{d.day}</p>
                      <h4 className="display mt-1 text-lg text-ink">{d.title}</h4>
                      <p className="mt-1.5 text-[0.9rem] leading-relaxed text-ink-soft">{d.text}</p>
                    </li>
                  ))}
                </ol>
              </Reveal>
            </div>

            {/* booking sidebar */}
            <aside>
              <div className="lg:sticky lg:top-28">
                <div className="overflow-hidden rounded-3xl border border-line bg-white shadow-[0_40px_90px_-55px_rgba(20,20,20,0.5)]">
                  <div className="relative aspect-[4/3] w-full">
                    <Image src={j.gallery[1] ?? j.hero} alt={j.name} fill sizes="360px" className="object-cover" />
                  </div>
                  <div className="p-6">
                    <p className="text-[0.62rem] font-bold uppercase tracking-[0.16em] text-muted">Trip cost</p>
                    <p className="mt-1 flex items-baseline gap-1.5">
                      <span className="display text-3xl text-ink">{j.price}</span>
                      <span className="text-[0.8rem] font-medium text-muted">/ person</span>
                    </p>
                    <div className="mt-4 flex items-center gap-2 text-sm text-ink-soft">
                      <UsersIcon className="h-4 w-4 text-coral" /> Private departures · flexible dates
                    </div>
                    <BookingChooser
                      trip={trip}
                      privateOnly
                      noun="journey"
                      label="Enquire & book"
                      className="mt-5 block w-full rounded-full bg-coral px-6 py-4 text-center text-sm font-bold uppercase tracking-[0.14em] text-ink transition-colors hover:bg-coral-dark hover:text-white"
                    />
                    <ul className="mt-6 space-y-2.5 border-t border-line pt-5 text-sm text-ink-soft">
                      {j.included.map((inc) => (
                        <li key={inc} className="flex items-start gap-2.5">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-coral" /> {inc}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </section>

        {/* ---- More journeys ---- */}
        {more.length > 0 && (
          <section className="border-t border-line bg-cream-deep py-16 sm:py-20">
            <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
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
                      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white transition-all duration-300 hover:-translate-y-1 hover:border-coral/40 hover:shadow-[0_30px_60px_-40px_rgba(20,20,20,0.55)]"
                    >
                      <div className="relative aspect-[16/11] overflow-hidden">
                        <Image src={o.hero} alt={o.name} fill sizes="(min-width:1024px) 30vw, 90vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                      </div>
                      <div className="flex flex-1 flex-col p-5">
                        <p className="text-[0.66rem] font-bold uppercase tracking-[0.16em] text-muted">{o.days}</p>
                        <h3 className="display mt-1.5 text-xl text-ink transition-colors group-hover:text-coral-dark">{o.name}</h3>
                        <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-[0.7rem] font-extrabold uppercase tracking-[0.16em] text-coral-dark">
                          View journey
                          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                        </span>
                      </div>
                    </Link>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
