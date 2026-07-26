"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowIcon,
  ShareIcon,
  StarIcon,
  BadgeCheckIcon,
  CheckIcon,
  UsersIcon,
  ClockIcon,
  MountainIcon,
  MapPinIcon,
  HeartIcon,
  ShieldIcon,
} from "@/components/ui/icons";
import TripOverview, { type OverviewItem } from "@/components/paradise/TripOverview";
import BookingChooser from "@/components/booking/BookingChooser";
import { huxDifference, reviews as sampleReviews } from "@/lib/data";
import type { JourneyPackageRecord } from "@/lib/journeyPackages";

const TABS = ["Overview", "Itinerary", "Map", "When to Go", "Includes", "Safety", "Gallery", "Reviews"] as const;
type Tab = (typeof TABS)[number];

function Stars({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <span className="flex text-[#c5621a]">
      {Array.from({ length: 5 }).map((_, i) => (
        <StarIcon key={i} className={className} />
      ))}
    </span>
  );
}

function Cross({ className = "h-3 w-3" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={2.4}>
      <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
    </svg>
  );
}

export default function JourneyDetail({ data }: { data: JourneyPackageRecord }) {
  const [tab, setTab] = useState<Tab>("Overview");
  const [openDay, setOpenDay] = useState<number | null>(0);
  const [persons, setPersons] = useState(1);
  const [wished, setWished] = useState(false);

  const countryHref = `/${data.country.toLowerCase()}`;
  const reviewCount = 80 + ((data.slug.length * 43) % 160);
  const avgRating = "4.9";

  // Quick facts for TripOverview
  const overview: OverviewItem[] = useMemo(() => {
    const byLabel = (l: string) => data.facts.find((f) => f.label.toLowerCase().includes(l))?.value;
    return [
      { icon: "country", label: "Country", value: data.country },
      { icon: "duration", label: "Duration", value: data.days },
      { icon: "difficulty", label: "Difficulty", value: byLabel("grade") ?? byLabel("difficulty") ?? "Moderate" },
      { icon: "activity", label: "Style", value: byLabel("style") ?? "Guided" },
      { icon: "altitude", label: "Max. altitude", value: byLabel("altitude") ?? byLabel("avg") ?? "—" },
      { icon: "season", label: "Best time", value: data.bestTime },
      { icon: "lodging", label: "Accommodation", value: byLabel("accommodation") ?? "Hotels & lodges" },
      { icon: "meals", label: "Meals", value: "Included" },
      { icon: "startEnd", label: "Region", value: data.region },
    ];
  }, [data]);

  // Permits from stored JSON
  const permits = useMemo(() => {
    const arr = Array.isArray(data.permits) ? data.permits as { name: string; note: string; included: boolean }[] : [];
    if (arr.length) return arr;
    // Sensible defaults for Bhutan/Tibet
    if (data.country === "Bhutan") {
      return [
        { name: "Bhutan visa", note: "Arranged end-to-end by us before departure.", included: true },
        { name: "Sustainable Development Fee", note: "USD 100/day — mandatory for all visitors. Included in price.", included: true },
        { name: "Tour guide requirement", note: "All visitors must travel with a licensed Bhutanese guide. Included.", included: true },
        { name: "Travel insurance", note: "Mandatory cover for altitude & evacuation. Arranged by you.", included: false },
      ];
    }
    return [
      { name: "Tibet Travel Permit", note: "Required for all visitors to Tibet — arranged end-to-end by us.", included: true },
      { name: "Alien Travel Permit", note: "For restricted areas outside Lhasa. Included.", included: true },
      { name: "China visa", note: "Required before arrival — we provide a support letter.", included: false },
      { name: "Travel insurance", note: "Mandatory cover for altitude & evacuation. Arranged by you.", included: false },
    ];
  }, [data.permits, data.country]);

  // Safety from stored JSON
  const safety = useMemo(() => {
    const arr = Array.isArray(data.safety) ? data.safety as { title: string; body: string }[] : [];
    if (arr.length) return arr;
    if (data.country === "Bhutan") {
      return [
        { title: "Licensed guides", body: "All guides are certified by the Tourism Council of Bhutan with first-aid training." },
        { title: "Medical support", body: "Group medical kit, pulse oximeter and altitude medication carried throughout." },
        { title: "Helicopter evacuation", body: "Available from most locations in Bhutan — evacuation plan confirmed before departure." },
        { title: "Daily briefings", body: "Guides monitor weather, trail conditions and each traveller's wellbeing every day." },
      ];
    }
    return [
      { title: "Acclimatisation protocol", body: "Gradual altitude gain with rest days at key intervals — the route is designed around safe ascent." },
      { title: "Oxygen & medical kit", body: "Supplemental oxygen and a comprehensive medical kit carried on all Tibet routes." },
      { title: "Evacuation plan", body: "Helicopter evacuation available from most areas — insurance and plan confirmed before departure." },
      { title: "Expert Tibet guides", body: "Licensed, bilingual Tibetan guides with extensive high-plateau experience." },
    ];
  }, [data.safety, data.country]);

  // Approach from stored array
  const approach = data.approach ?? [];

  // When-to-go seasons for this country
  const seasons = useMemo(() => {
    if (data.country === "Bhutan") {
      return [
        { name: "Spring", months: "March — May", recommended: true, note: "The main season — rhododendrons in bloom, clear skies and the spring festival calendar. Comfortable temperatures make this ideal for most itineraries.", wind: "Light", temp: "15–25 °C in the valleys", crowd: "Moderate" },
        { name: "Summer", months: "June — August", recommended: false, note: "Monsoon season. Heavy rains, lush landscapes and very few visitors. Some roads may be affected; treks are off the table but cultural tours are workable.", wind: "Variable", temp: "Warm and humid", crowd: "Very low" },
        { name: "Autumn", months: "September — November", recommended: true, note: "Crisp, clear skies after the monsoon. The Himalayan views are at their best and the Thimphu Tshechu festival falls in this window — a highlight of any visit.", wind: "Light–moderate", temp: "10–22 °C", crowd: "High" },
        { name: "Winter", months: "December — February", recommended: false, note: "Cold but clear. Lower valleys and cultural circuits are very much doable with the right clothing. The Black-necked Crane Festival at Phobjikha is in November–December.", wind: "Light, cold", temp: "Below freezing at altitude", crowd: "Low" },
      ];
    }
    return [
      { name: "Spring", months: "April — June", recommended: false, note: "Good shoulder season before the summer heat. Monasteries are less crowded and the landscape is green. Some high passes may still have residual snow.", wind: "Light–moderate", temp: "Mild days, cold nights at altitude", crowd: "Low" },
      { name: "Summer", months: "July — September", recommended: true, note: "The main Tibet season. Stable, warm weather and the best access across the plateau. Kailash yatra season peaks in July–August; book well ahead.", wind: "Light on the plateau", temp: "Warm days, cool nights", crowd: "Moderate–high" },
      { name: "Autumn", months: "September — October", recommended: true, note: "Crystal-clear skies and excellent visibility across the plateau. One of the finest times for photography and the Friendship Highway overland.", wind: "Light", temp: "Cool days, cold nights", crowd: "Moderate" },
      { name: "Winter", months: "November — March", recommended: false, note: "The plateau is bitterly cold and many remote areas are inaccessible. Only Lhasa-based cultural tours run comfortably in winter. Not suitable for Kailash.", wind: "Strong at altitude", temp: "Well below freezing at altitude", crowd: "Very low" },
    ];
  }, [data.country]);

  const trip = { slug: data.slug, name: data.name, image: data.hero, days: data.days, region: data.region, price: data.price };

  return (
    <main>
      {/* HERO */}
      <section className="relative isolate flex min-h-screen flex-col justify-end overflow-hidden bg-ink pb-14 pt-28 text-cream">
        <Image src={data.hero} alt={data.name} fill loading="eager" sizes="100vw" className="object-cover opacity-60" />
        <div className="absolute inset-0 bg-linear-to-t from-ink via-ink/60 to-ink/25" />
        <div className="relative mx-auto w-full max-w-[1400px] px-5 sm:px-8">
          <div className="flex items-center justify-between">
            <Link href={countryHref} className="inline-flex items-center gap-2 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-cream/70 transition-colors hover:text-[#c5621a]">
              <ArrowIcon className="h-4 w-4 rotate-180" /> {data.country}
            </Link>
            <span className="inline-flex items-center gap-2 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-cream/55">
              <ShareIcon className="h-4 w-4" /> Share
            </span>
          </div>
          <p className="eyebrow mt-8 text-cream/60">{data.region}</p>
          <h1 className="display mt-3 max-w-4xl text-4xl uppercase leading-[0.92] sm:text-6xl lg:text-7xl">{data.name}</h1>
          <p className="mt-4 max-w-2xl text-base text-cream/85 sm:text-lg">{data.lead}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
            <span className="flex items-center gap-2"><Stars /> <span className="text-cream/70">{avgRating} · {reviewCount} reviews</span></span>
            <span className="flex items-center gap-2 text-cream/70"><BadgeCheckIcon className="h-5 w-5 text-[#c5621a]" /> {data.days} · {data.country}</span>
          </div>
          <span className="mt-10 inline-flex items-center gap-2 text-[0.66rem] font-semibold uppercase tracking-[0.2em] text-cream/50">
            <ArrowIcon className="h-3.5 w-3.5 rotate-90" /> Scroll to explore
          </span>
        </div>
      </section>

      {/* TABS */}
      <div className="sticky top-20 z-30 border-b border-line bg-cream/90 backdrop-blur">
        <div className="mx-auto flex max-w-[1400px] gap-1 overflow-x-auto px-3 sm:px-8">
          {TABS.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`shrink-0 border-b-2 px-4 py-4 text-sm font-semibold transition-colors ${
                tab === t ? "border-coral text-ink" : "border-transparent text-muted hover:text-ink"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* CONTENT + booking */}
      <section className="paper py-12 sm:py-16">
        <div className="mx-auto grid max-w-[1400px] items-start gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_360px] lg:gap-16">
          {/* main */}
          <div className="min-w-0">

            {/* OVERVIEW */}
            {tab === "Overview" && (
              <div className="space-y-14">
                <div>
                  <h2 className="display text-3xl text-ink sm:text-4xl">Journey at a glance</h2>
                  <span className="mt-3 block h-0.5 w-16 bg-coral" />
                  <div className="mt-6">
                    <TripOverview items={overview} />
                  </div>
                  <div className="mt-8">
                    <button
                      onClick={() => setTab("Itinerary")}
                      className="group/btn flex w-full items-center justify-center gap-3 rounded-full bg-ink px-6 py-4 text-sm font-semibold uppercase tracking-[0.12em] text-cream transition-colors hover:bg-coral hover:text-ink"
                    >
                      View full itinerary
                      <ArrowIcon className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
                    </button>
                  </div>
                </div>

                <div>
                  <h2 className="display text-3xl text-ink sm:text-4xl">About this journey</h2>
                  <span className="mt-3 block h-0.5 w-16 bg-coral" />
                  <div className="mt-6 space-y-4">
                    {data.overview.map((p, i) => (
                      <p key={i} className="leading-relaxed text-ink-soft">{p}</p>
                    ))}
                  </div>
                </div>

                <div>
                  <h2 className="display text-3xl text-ink sm:text-4xl">Highlights</h2>
                  <span className="mt-3 block h-0.5 w-16 bg-coral" />
                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    {data.highlights.map((h) => (
                      <div key={h} className="flex items-start gap-3 rounded-2xl border border-line bg-cream-deep p-4">
                        <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-coral text-ink">
                          <CheckIcon className="h-3.5 w-3.5" />
                        </span>
                        <span className="leading-snug text-ink">{h}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* ITINERARY */}
            {tab === "Itinerary" && (
              <div>
                <h2 className="display text-3xl text-ink sm:text-4xl">Itinerary</h2>
                <p className="mt-3 text-ink-soft">Day by day, the shape of the journey. Tap any day to expand the detail.</p>
                <div className="mt-8 space-y-3">
                  {data.itinerary.map((d, i) => {
                    const on = openDay === i;
                    return (
                      <div key={`${d.day}-${i}`} className={`overflow-hidden rounded-2xl border transition-colors ${on ? "border-coral/50 bg-cream" : "border-line bg-cream"}`}>
                        <button
                          onClick={() => setOpenDay(on ? null : i)}
                          aria-expanded={on}
                          className="flex w-full items-center gap-4 px-5 py-4 text-left transition-colors hover:bg-cream-deep"
                        >
                          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-ink text-[0.7rem] font-bold uppercase tracking-[0.08em] text-cream">
                            {d.day.replace(/day\s*/i, "D")}
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="display block text-lg leading-tight text-ink">{d.title}</span>
                            <span className="text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-muted">{d.day}</span>
                          </span>
                          <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border text-lg transition-all duration-300 ${on ? "rotate-45 border-coral bg-coral text-ink" : "border-line text-ink"}`}>
                            +
                          </span>
                        </button>
                        <div className={`grid transition-all duration-500 ease-out-expo ${on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                          <div className="overflow-hidden">
                            <div className="border-t border-line px-5 py-5">
                              <p className="leading-relaxed text-ink-soft">{d.text}</p>
                              
                              {(d as any).note && (
                                <aside className="mt-4 flex gap-3 rounded-xl border border-coral/25 bg-coral/10 p-4">
                                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-coral text-xs font-extrabold text-ink">
                                    i
                                  </span>
                                  <div>
                                    <p className="text-[0.62rem] font-extrabold uppercase tracking-[0.15em] text-coral-dark">
                                      Note
                                    </p>
                                    <p className="mt-1 text-sm leading-relaxed text-ink">{(d as any).note}</p>
                                  </div>
                                </aside>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* MAP */}
            {tab === "Map" && (
              <div>
                <h2 className="display text-3xl text-ink sm:text-4xl">Route map</h2>
                <p className="mt-3 text-ink-soft">The shape of the journey across {data.region}.</p>
                <figure className="mt-6 overflow-hidden rounded-2xl border border-line bg-cream-deep">
                  <div className="relative aspect-[16/9] w-full">
                    <Image src={data.mapImage || "/map.jpg"} alt={`${data.name} route map`} fill sizes="(max-width: 1024px) 100vw, 60vw" className="object-contain" />
                  </div>
                  <figcaption className="flex items-center gap-2 px-5 py-3 text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-muted">
                    <MapPinIcon className="h-4 w-4 text-[#c5621a]" /> Route map · {data.region}
                  </figcaption>
                </figure>
                <div className="mt-6 grid gap-4 sm:grid-cols-3">
                  {[
                    { icon: ClockIcon, label: "Duration", value: data.days },
                    { icon: MapPinIcon, label: "Region", value: data.region },
                    { icon: MountainIcon, label: "Best time", value: data.bestTime },
                  ].map((s) => (
                    <div key={s.label} className="rounded-2xl border border-line bg-cream-deep p-5 text-center">
                      <s.icon className="mx-auto h-6 w-6 text-[#c5621a]" />
                      <div className="display mt-3 text-lg text-ink">{s.value}</div>
                      <div className="mt-1 text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-muted">{s.label}</div>
                    </div>
                  ))}
                </div>
                {data.mapNote && (
                  <p className="mt-6 max-w-2xl leading-relaxed text-ink-soft">{data.mapNote}</p>
                )}
              </div>
            )}

            {/* WHEN TO GO */}
            {tab === "When to Go" && (
              <div>
                <p className="eyebrow mb-2 text-[#c5621a]">Timing your visit</p>
                <h2 className="display text-3xl text-ink sm:text-4xl">When to go</h2>
                <p className="mt-3 max-w-3xl leading-relaxed text-ink-soft">
                  {data.country === "Bhutan"
                    ? "Bhutan's seasons are defined by the monsoon and the festival calendar. Spring and autumn are the classic windows — clear skies, comfortable temperatures and the best access. We match your travel window to your interests."
                    : "Tibet's plateau climate is shaped by altitude and the monsoon. The main travel season runs April to October, with the warmest, most stable conditions in summer. The Kailash pilgrimage peaks in July–August."}
                </p>
                {(() => {
                  const best = seasons.find((s) => s.recommended);
                  if (!best) return null;
                  return (
                    <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 rounded-2xl border border-coral bg-coral/5 p-5">
                      <span className="rounded-full bg-coral px-3 py-1 text-[0.62rem] font-bold uppercase tracking-[0.12em] text-ink">Our pick</span>
                      <p className="text-sm leading-relaxed text-ink">
                        <span className="font-semibold">{best.name} ({best.months})</span> is the sweet spot for visiting {data.country}. Book early; it fills fastest.
                      </p>
                    </div>
                  );
                })()}
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {seasons.map((s) => (
                    <div key={s.name} className={`rounded-2xl border p-6 ${s.recommended ? "border-coral bg-coral/5" : "border-line bg-cream-deep"}`}>
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h3 className="display text-2xl text-ink">{s.name}</h3>
                          <p className="mt-0.5 text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-muted">{s.months}</p>
                        </div>
                        {s.recommended && (
                          <span className="rounded-full bg-coral px-2.5 py-1 text-[0.6rem] font-bold uppercase tracking-[0.12em] text-ink">Recommended</span>
                        )}
                      </div>
                      <p className="mt-4 leading-relaxed text-ink-soft">{s.note}</p>
                      <dl className="mt-5 grid grid-cols-2 gap-4 border-t border-line pt-5 text-sm">
                        {[["Wind", s.wind], ["Temperature", s.temp], ["Crowd level", s.crowd]].map(([k, v]) => (
                          <div key={k}>
                            <dt className="text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-muted">{k}</dt>
                            <dd className="mt-0.5 font-semibold text-ink">{v}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* INCLUDES */}
            {tab === "Includes" && (
              <div className="space-y-14">
                {permits.length > 0 && (
                  <div>
                    <p className="eyebrow mb-2 text-[#c5621a]">Permits &amp; requirements</p>
                    <h2 className="display text-3xl text-ink sm:text-4xl">Permits &amp; fees</h2>
                    <p className="mt-3 text-ink-soft">All the paperwork your {data.country} journey requires — handled by us unless marked otherwise.</p>
                    <div className="mt-6 grid gap-4 sm:grid-cols-2">
                      {permits.map((p) => (
                        <div key={p.name} className="rounded-2xl border border-line bg-cream-deep p-5">
                          <div className="flex items-start justify-between gap-3">
                            <h3 className="font-semibold text-ink">{p.name}</h3>
                            <span className={`shrink-0 rounded-full px-2.5 py-0.5 text-[0.6rem] font-bold uppercase tracking-[0.1em] ${p.included ? "bg-alpine/10 text-alpine ring-1 ring-alpine/25" : "bg-danger/10 text-danger ring-1 ring-danger/25"}`}>
                              {p.included ? "Included" : "Not included"}
                            </span>
                          </div>
                          <p className="mt-2 text-sm leading-relaxed text-ink-soft">{p.note}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                <div>
                  <h2 className="display flex items-center gap-3 text-2xl text-ink sm:text-3xl">
                    <span className="grid h-8 w-8 place-items-center rounded-full bg-green-600 text-white"><CheckIcon className="h-4 w-4" /></span>
                    What&apos;s included
                  </h2>
                  <ul className="mt-6 space-y-3">
                    {data.included.map((it) => (
                      <li key={it} className="flex items-start gap-3 rounded-xl border border-green-700/20 bg-green-700/5 p-4 text-ink">
                        <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-green-600" /> {it}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {/* SAFETY */}
            {tab === "Safety" && (
              <div>
                <p className="eyebrow mb-2 text-[#c5621a]">Safety protocols</p>
                <h2 className="display text-3xl text-ink sm:text-4xl">Support &amp; safety</h2>
                <p className="mt-3 text-ink-soft">How we keep you safe and supported throughout your {data.country} journey.</p>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {safety.map((s) => (
                    <div key={s.title} className="rounded-2xl border border-line bg-cream-deep p-6">
                      <span className="grid h-10 w-10 place-items-center rounded-xl bg-ink text-cream"><ShieldIcon className="h-5 w-5" /></span>
                      <h3 className="display mt-4 text-xl text-ink">{s.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink-soft">{s.body}</p>
                    </div>
                  ))}
                </div>
                {approach.length > 0 && (
                  <div className="mt-12 border-t border-line pt-12">
                    <p className="eyebrow mb-2 text-[#c5621a]">Getting there</p>
                    <h2 className="display text-3xl text-ink sm:text-4xl">Approach &amp; timeline</h2>
                    <p className="mt-3 text-ink-soft">Step by step, the journey from start to finish.</p>
                    <ol className="mt-6 ml-3.5 border-l-2 border-line">
                      {approach.map((step, i) => {
                        const sep = step.indexOf(" — ");
                        const title = sep === -1 ? "" : step.slice(0, sep).trim();
                        const body = sep === -1 ? step : step.slice(sep + 3).trim();
                        return (
                          <li key={i} className="relative py-4 pl-8 pr-2">
                            <span className="absolute left-0 top-4 grid h-7 w-7 shrink-0 -translate-x-1/2 place-items-center rounded-full bg-coral text-[0.7rem] font-bold text-ink ring-4 ring-cream">{i + 1}</span>
                            {title && <p className="display text-lg text-ink">{title}</p>}
                            <p className={`leading-relaxed text-ink-soft ${title ? "mt-1" : ""}`}>{body}</p>
                          </li>
                        );
                      })}
                    </ol>
                  </div>
                )}
              </div>
            )}

            {/* GALLERY */}
            {tab === "Gallery" && (
              <div>
                <h2 className="display text-3xl text-ink sm:text-4xl">On the journey</h2>
                <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {[data.hero, ...data.gallery].map((src, i) => (
                    <div key={`${src}-${i}`} className="group relative aspect-[3/4] overflow-hidden rounded-sm bg-cream-deep">
                      <Image src={src} alt={`${data.name} ${i + 1}`} fill sizes="(max-width:640px) 50vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* REVIEWS */}
            {tab === "Reviews" && (
              <div>
                <div className="flex flex-wrap items-center gap-6 rounded-2xl border border-line bg-cream-deep p-6">
                  <div className="text-center">
                    <div className="display text-5xl text-ink">{avgRating}</div>
                    <Stars className="mt-1 h-4 w-4" />
                    <div className="mt-1 text-[0.72rem] uppercase tracking-[0.14em] text-muted">{reviewCount} reviews</div>
                  </div>
                  <p className="max-w-md leading-relaxed text-ink-soft">
                    Travellers consistently rate the guides, the cultural depth and the seamless logistics of this {data.country} journey.
                  </p>
                </div>
                <div className="mt-6 space-y-4">
                  {sampleReviews.map((r) => (
                    <div key={r.name} className="rounded-2xl border border-line bg-cream p-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <span className="grid h-10 w-10 place-items-center rounded-full bg-coral text-sm font-semibold text-ink">{r.name.split(" ").map((p: string) => p[0]).join("")}</span>
                          <div>
                            <div className="text-sm font-semibold text-ink">{r.name}</div>
                            <div className="text-[0.72rem] text-muted">{r.country} · {r.date}</div>
                          </div>
                        </div>
                        <span className="flex text-[#c5621a]">{Array.from({ length: r.rating }).map((_, i) => <StarIcon key={i} className="h-3.5 w-3.5" />)}</span>
                      </div>
                      <p className="mt-4 leading-relaxed text-ink-soft">&ldquo;{r.text}&rdquo;</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* booking card */}
          <aside>
            <div className="lg:sticky lg:top-40">
              <div className="overflow-hidden rounded-2xl border border-line bg-cream shadow-[0_40px_90px_-50px_rgba(20,20,20,0.6)]">
                <div className="p-6">
                  <div className="flex items-end justify-between">
                    <div>
                      <span className="text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-muted">Trip cost</span>
                      <div className="display mt-0.5 text-2xl text-ink">{data.price}<span className="text-base font-normal text-muted"> / person</span></div>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-coral/10 px-3 py-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.1em] text-[#c5621a]"><ClockIcon className="h-3.5 w-3.5" /> {data.days}</span>
                  </div>
                  <div className="mt-3 flex items-center gap-2 text-sm">
                    <Stars className="h-3.5 w-3.5" /> <span className="font-semibold text-ink">{avgRating}</span> <span className="text-muted">({reviewCount} reviews)</span>
                  </div>

                  <div className="mt-5 border-t border-line pt-5">
                    <p className="mb-2 inline-flex items-center gap-2 text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-muted"><UsersIcon className="h-4 w-4" /> Group size</p>
                    <div className="flex items-center justify-between rounded-xl border border-line bg-cream-deep p-1.5">
                      <button onClick={() => setPersons((p) => Math.max(1, p - 1))} className="grid h-10 w-10 place-items-center rounded-lg text-xl text-ink hover:bg-cream">−</button>
                      <span className="text-sm font-semibold text-ink">{persons} {persons === 1 ? "person" : "people"}</span>
                      <button onClick={() => setPersons((p) => Math.min(16, p + 1))} className="grid h-10 w-10 place-items-center rounded-lg text-xl text-ink hover:bg-cream">+</button>
                    </div>
                  </div>

                  <BookingChooser
                    trip={trip}
                    privateOnly
                    noun="journey"
                    label="Enquire & book"
                    className="mt-5 block w-full rounded-full bg-coral px-6 py-4 text-center text-sm font-semibold uppercase tracking-[0.14em] text-ink transition-colors hover:bg-coral-dark"
                  />
                  <button onClick={() => setWished((w) => !w)} className="mt-3 flex w-full items-center justify-center gap-2 text-sm font-medium text-ink-soft transition-colors hover:text-[#c5621a]">
                    <HeartIcon className={`h-4 w-4 ${wished ? "text-[#c5621a]" : ""}`} /> {wished ? "Saved to wishlist" : "Add to wishlist"}
                  </button>

                  <ul className="mt-5 space-y-2.5 border-t border-line pt-5 text-[0.85rem] text-ink-soft">
                    {["Private departures", "All permits handled", "Expert local guides", "24/7 support throughout"].map((t) => (
                      <li key={t} className="flex items-center gap-2.5"><CheckIcon className="h-4 w-4 shrink-0 text-[#c5621a]" /> {t}</li>
                    ))}
                  </ul>

                  <div className="mt-5 rounded-xl border border-line bg-cream-deep p-5">
                    <p className="display text-base text-ink">The Paradise Difference</p>
                    <ul className="mt-3 space-y-2">
                      {huxDifference.map((d) => (
                        <li key={d} className="flex items-start gap-2.5 text-[0.82rem] leading-snug text-ink-soft"><span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-coral" /> {d}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
