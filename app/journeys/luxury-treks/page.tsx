import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  Gauge,
  Gem,
  Headset,
  Mountain,
  Sparkles,
  Star,
  Utensils,
  Wine,
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Reveal from "@/components/ui/Reveal";
import BookingChooser from "@/components/booking/BookingChooser";
import { RidgeDivider } from "@/components/paradise/illustrations";
import { getLuxuryTreks } from "@/lib/expeditions";
import { photos } from "@/lib/data";

export const revalidate = 0; // always read the live DB — reflects admin luxury toggles

export const metadata: Metadata = {
  title: "Luxury Treks — Paradise Adventure",
  description:
    "The great Himalayan trails, walked in five-star comfort — hand-picked lodges, curated dining, helicopter connections and a team whose only job is you.",
};

/** Static content — the promise of a Paradise luxury trek. */
const pillars = [
  { icon: Gem, title: "Hand-picked lodges", text: "The finest rooms on each trail — heritage stays in the city, boutique lodges with the best views in the hills." },
  { icon: Utensils, title: "Curated dining", text: "Chefs who learn your tastes, fresh menus at altitude and a table set for every sunrise." },
  { icon: Mountain, title: "Helicopter on demand", text: "Skip a long day, beat the weather, or fly to breakfast beneath Everest — a heli is always on standby." },
  { icon: Headset, title: "A dedicated designer", text: "One person owns your journey end to end, from the airport pickup to the farewell dinner." },
];

const steps = [
  { n: "01", title: "Tell us your dream", text: "Share your dates, pace and the experiences that matter most. Every luxury trek is private and built from a blank page." },
  { n: "02", title: "We design it around you", text: "Your travel designer crafts the itinerary, secures the finest lodges and handles every permit and flight." },
  { n: "03", title: "Walk, and be cared for", text: "Arrive to a private guide, porter team and chef — and give everything to the mountain, nothing to the logistics." },
];

/** A small "flag" ribbon shown on each trek, derived from its status. */
function flagFor(t: { flagship?: boolean; featured?: boolean }, i: number): { label: string; tone: string } | null {
  if (t.flagship) return { label: "Best Seller", tone: "bg-coral text-white" };
  if (t.featured) return { label: "Featured", tone: "bg-ink text-cream" };
  if (i === 0) return { label: "Signature", tone: "bg-saffron text-ink" };
  return null;
}

export default async function LuxuryTreksPage() {
  const treks = await getLuxuryTreks();

  return (
    <>
      <Navbar overDark />
      <main>
        {/* ── Hero ── */}
        <section className="relative isolate flex min-h-[64vh] items-end overflow-hidden bg-dark pt-20 text-cream">
          <Image
            src={photos.accommodation}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/60 to-dark/40" />
          <div className="absolute inset-0 bg-gradient-to-r from-dark/80 to-transparent" />
          <div className="relative mx-auto w-full max-w-[1440px] px-4 pb-16 sm:px-6 sm:pb-20">
            <Reveal variant="up">
              <p className="eyebrow eyebrow-lined text-coral-bright">
                <Sparkles className="mr-1 inline h-3.5 w-3.5" /> Journeys · Luxury
              </p>
              <h1 className="display mt-5 max-w-3xl text-5xl text-cream sm:text-7xl">
                Luxury <span className="display-accent">Treks.</span>
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-cream/80">
                The same legendary trails our travellers love — walked lodge-to-lodge
                in five-star comfort. Hand-picked stays with the finest views, curated
                dining at altitude and helicopter connections on demand.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                {[
                  { Icon: Star, label: "5.0 average rating" },
                  { Icon: Mountain, label: `${treks.length || "Signature"} luxury ${treks.length === 1 ? "journey" : "journeys"}` },
                  { Icon: Sparkles, label: "Private & tailor-made" },
                ].map(({ Icon, label }) => (
                  <span
                    key={label}
                    className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[0.72rem] font-bold tracking-wide text-cream/90 backdrop-blur-sm"
                  >
                    <Icon className="h-3.5 w-3.5 text-coral-bright" /> {label}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>
          <RidgeDivider className="absolute inset-x-0 bottom-0 h-14 w-full text-cream/25" />
        </section>

        {/* ── Static: what makes it luxury ── */}
        <section className="bg-white py-20 sm:py-24">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
            <Reveal variant="up" className="mx-auto max-w-2xl text-center">
              <p className="eyebrow eyebrow-lined justify-center text-coral-dark">
                The Paradise Standard
              </p>
              <h2 className="display mt-4 text-4xl text-ink sm:text-5xl">
                Not roughing it. <span className="display-accent">Refining it.</span>
              </h2>
              <p className="mt-4 text-[0.95rem] leading-relaxed text-ink-soft">
                A luxury trek keeps everything that makes the Himalaya unforgettable —
                and removes everything that doesn&apos;t.
              </p>
            </Reveal>

            <div className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
              {pillars.map((p, i) => (
                <Reveal key={p.title} variant="up" delay={Math.min(i * 0.08, 0.24)}>
                  <div className="text-center">
                    <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-coral/10 text-coral-dark">
                      <p.icon className="h-6 w-6" />
                    </span>
                    <h3 className="display mt-5 text-xl text-ink">{p.title}</h3>
                    <p className="mt-2.5 text-[0.9rem] leading-relaxed text-ink-soft">
                      {p.text}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ── Editorial listing — alternating wide rows (DB luxury treks) ── */}
        <section className="border-t border-line bg-cream py-16 sm:py-24">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
            <Reveal variant="up">
              <p className="eyebrow eyebrow-lined text-coral-dark">The Collection</p>
              <h2 className="display mt-4 text-4xl text-ink sm:text-5xl">
                Our luxury <span className="display-accent">journeys.</span>
              </h2>
              <p className="mt-3 text-[0.9rem] text-muted">
                <span className="font-extrabold text-ink">{treks.length}</span>{" "}
                {treks.length === 1 ? "trek" : "treks"} — every one all-inclusive, private on request.
              </p>
            </Reveal>

            {treks.length > 0 ? (
              <div className="mt-10 flex flex-col gap-8">
                {treks.map((t, i) => {
                  const flag = flagFor(t, i);
                  const reversed = i % 2 === 1;
                  return (
                    <Reveal key={t.slug} variant="up" delay={Math.min(i * 0.05, 0.2)}>
                      <article className="group grid overflow-hidden rounded-3xl border border-line bg-white transition-all duration-500 hover:border-coral/40 hover:shadow-[0_30px_70px_-40px_rgba(10,10,10,0.4)] md:grid-cols-2">
                        {/* image + flag */}
                        <Link
                          href={`/treks/${t.slug}`}
                          className={`relative block aspect-[16/11] overflow-hidden md:aspect-auto md:min-h-[22rem] ${reversed ? "md:order-2" : ""}`}
                        >
                          <Image
                            src={t.image}
                            alt={t.name}
                            fill
                            sizes="(min-width: 768px) 50vw, 100vw"
                            className="object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.05]"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-dark/40 to-transparent" />
                          {flag && (
                            <span className={`absolute left-5 top-5 inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-[0.66rem] font-extrabold uppercase tracking-[0.14em] shadow-lg ${flag.tone}`}>
                              {flag.label === "Best Seller" && <Star className="h-3 w-3 fill-current" />}
                              {flag.label}
                            </span>
                          )}
                          <span className="absolute bottom-5 left-5 inline-flex items-center gap-1.5 rounded-md bg-cream/95 px-3 py-1.5 text-[0.62rem] font-bold uppercase tracking-[0.1em] text-ink shadow">
                            <Wine className="h-3 w-3 text-coral" /> All-inclusive luxury
                          </span>
                        </Link>

                        {/* body */}
                        <div className="flex flex-col justify-center p-7 sm:p-10">
                          <p className="text-[0.66rem] font-bold uppercase tracking-[0.18em] text-coral-dark">
                            {t.region}
                          </p>
                          <h3 className="display mt-2 text-3xl leading-tight text-ink transition-colors duration-300 group-hover:text-coral-dark sm:text-4xl">
                            {t.name}
                          </h3>
                          <p className="mt-3 max-w-md text-[0.95rem] italic leading-relaxed text-ink-soft">
                            {t.tagline}
                          </p>

                          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-[0.82rem] font-semibold text-ink-soft">
                            <span className="inline-flex items-center gap-1.5">
                              <Calendar className="h-4 w-4 text-coral" /> {t.days}
                            </span>
                            <span className="inline-flex items-center gap-1.5">
                              <Mountain className="h-4 w-4 text-coral" /> {t.altitude}
                            </span>
                            <span className="inline-flex items-center gap-1.5">
                              <Gauge className="h-4 w-4 text-coral" /> {t.grade}
                            </span>
                            <span className="inline-flex items-center gap-1.5">
                              <Star className="h-4 w-4 fill-saffron text-saffron" /> 5.0
                            </span>
                          </div>

                          <div className="mt-7 flex flex-wrap items-end justify-between gap-4 border-t border-dashed border-line pt-6">
                            <div>
                              <p className="text-[0.64rem] font-bold uppercase tracking-[0.16em] text-muted">
                                From
                              </p>
                              <p className="display text-2xl text-ink">
                                {t.price.replace(/^from\s*/i, "")}
                                <span className="ml-1.5 text-[0.8rem] font-medium not-italic text-muted">/ person</span>
                              </p>
                            </div>
                            <div className="flex flex-wrap gap-3">
                              <Link
                                href={`/treks/${t.slug}`}
                                className="inline-flex items-center gap-2 rounded-full border border-ink/15 px-6 py-3 text-[0.7rem] font-extrabold uppercase tracking-[0.14em] text-ink transition-all duration-300 hover:border-coral hover:text-coral-dark"
                              >
                                View trip
                                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                              </Link>
                              <BookingChooser
                                trip={{
                                  slug: t.slug,
                                  name: t.name,
                                  image: t.image,
                                  days: t.days,
                                  region: t.region,
                                  price: t.price,
                                  kind: "trek",
                                }}
                                noun="luxury trek"
                                label="Book now"
                                className="inline-flex items-center gap-2 rounded-full bg-coral px-6 py-3 text-[0.7rem] font-extrabold uppercase tracking-[0.14em] text-white transition-colors duration-300 hover:bg-coral-dark"
                              />
                            </div>
                          </div>
                        </div>
                      </article>
                    </Reveal>
                  );
                })}
              </div>
            ) : (
              <div className="mt-12 rounded-3xl border border-dashed border-line bg-white p-12 text-center">
                <Gem className="mx-auto h-10 w-10 text-ink/20" />
                <p className="display mt-4 text-2xl text-ink">Curating our next luxury departures</p>
                <p className="mx-auto mt-2 max-w-md text-ink-soft">
                  Our luxury collection is being finalised. Tell us your dates and we&apos;ll design a private five-star trek around you.
                </p>
                <Link
                  href="/contact"
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-coral px-7 py-3.5 text-[0.72rem] font-extrabold uppercase tracking-[0.18em] text-white transition-colors hover:bg-coral-dark"
                >
                  Plan a private trek <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            )}
          </div>
        </section>

        {/* ── Static: how it works ── */}
        <section className="relative overflow-hidden bg-dark py-20 text-cream sm:py-24">
          <div className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[60rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(184,201,216,0.08),transparent)]" />
          <div className="relative mx-auto max-w-[1100px] px-4 sm:px-6">
            <Reveal variant="up">
              <p className="eyebrow eyebrow-lined text-coral-bright">How It Works</p>
              <h2 className="display mt-4 text-4xl sm:text-5xl">
                Effortless from <span className="display-accent">first call.</span>
              </h2>
            </Reveal>
            <div className="mt-12 grid gap-x-10 gap-y-10 md:grid-cols-3">
              {steps.map((s, i) => (
                <Reveal key={s.n} variant="up" delay={i * 0.08}>
                  <div className="border-t border-white/15 pt-6">
                    <span className="display-accent text-3xl">{s.n}</span>
                    <h3 className="display mt-3 text-2xl text-cream">{s.title}</h3>
                    <p className="mt-2.5 text-[0.9rem] leading-relaxed text-cream/65">
                      {s.text}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal variant="up" delay={0.1}>
              <div className="mt-14 flex flex-col items-center gap-4 rounded-3xl border border-white/10 bg-white/[0.04] p-8 text-center sm:flex-row sm:justify-between sm:p-10 sm:text-left">
                <div>
                  <h3 className="display text-2xl text-cream sm:text-3xl">
                    Ready to walk in comfort?
                  </h3>
                  <p className="mt-2 max-w-lg text-cream/65">
                    Every luxury trek is private and priced to its design. Tell us your dates and dreams.
                  </p>
                </div>
                <Link
                  href="/contact"
                  className="inline-flex shrink-0 items-center gap-2.5 rounded-full bg-coral px-8 py-4 text-[0.72rem] font-extrabold uppercase tracking-[0.18em] text-ink transition-colors duration-300 hover:bg-coral-dark hover:text-white"
                >
                  Speak to a designer
                  <ArrowRight className="h-4 w-4" />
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
