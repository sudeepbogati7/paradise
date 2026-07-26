"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import ExpeditionCard, { expeditionHref } from "@/components/ui/ExpeditionCard";
import CompareProvider from "@/components/compare/CompareProvider";
import CompareButton from "@/components/compare/CompareButton";
import { SearchIcon, ChevronDown, CalendarIcon, GaugeIcon, MountainIcon, MapPinIcon, StarIcon, ArrowIcon } from "@/components/ui/icons";
import { trekToCompareItem } from "@/lib/compare";
import type { Trek } from "@/lib/data";

/** Pull the first integer out of a string like "5,143 m" / "$3,450" / "24 days". */
const num = (s: string) => parseInt((s ?? "").replace(/[^\d]/g, ""), 10) || 0;

/** Coarse difficulty bucket derived from the free-text grade. */
function difficultyOf(grade: string): "Easy" | "Moderate" | "Hard" | "Extreme" {
  const g = (grade ?? "").toLowerCase();
  if (/(extreme|expedition|technical|serious)/.test(g)) return "Extreme";
  if (/(strenuous|hard|challeng|demanding)/.test(g)) return "Hard";
  if (/(moderate|inter)/.test(g)) return "Moderate";
  return "Easy";
}

const DIFFICULTIES = ["All", "Easy", "Moderate", "Hard", "Extreme"] as const;
type Difficulty = (typeof DIFFICULTIES)[number];

export default function TreksExplorer({
  treks,
  noun = "trek",
  initialBand,
  initialQuery,
}: {
  treks: Trek[];
  noun?: "trek" | "peak";
  /** Preselect the altitude band (from the page's ?band= query, passed server-side). */
  initialBand?: string;
  /** Seed the search box (from the page's ?q= query — e.g. the home hero search). */
  initialQuery?: string;
}) {
  const nounPlural = noun === "peak" ? "peaks" : "treks";

  // spotlight = admin-featured item, else the first one
  const spotlight = useMemo(() => treks.find((t) => t.featured) ?? treks[0], [treks]);

  // derived facets
  const regions = useMemo(() => {
    const set = new Set(treks.map((t) => t.region.split("·")[0].trim()).filter(Boolean));
    return ["All", ...Array.from(set).sort()];
  }, [treks]);

  const priceBounds = useMemo(() => {
    const prices = treks.map((t) => num(t.price)).filter((p) => p > 0);
    if (prices.length === 0) return { min: 0, max: 2000 };
    return { min: Math.min(...prices), max: Math.max(...prices) };
  }, [treks]);
  const durationMax = useMemo(() => Math.max(...treks.map((t) => num(t.days)), 20), [treks]);
  const altitudeMax = useMemo(() => Math.max(...treks.map((t) => num(t.altitude)), 0), [treks]);

  const difficultyCounts = useMemo(() => {
    const c: Record<string, number> = { Easy: 0, Moderate: 0, Hard: 0, Extreme: 0 };
    treks.forEach((t) => (c[difficultyOf(t.grade)] += 1));
    return c;
  }, [treks]);

  // band facet (peaks only) — e.g. "6000m" / "7000m"
  const isPeak = noun === "peak";
  const bandCounts = useMemo(() => {
    const c: Record<string, number> = {};
    treks.forEach((t) => {
      if (t.band) c[t.band] = (c[t.band] ?? 0) + 1;
    });
    return c;
  }, [treks]);
  const bands = useMemo(() => Object.keys(bandCounts).sort(), [bandCounts]);
  const showBands = isPeak && bands.length > 0;

  // filter state
  const [query, setQuery] = useState(initialQuery ?? "");
  const [difficulty, setDifficulty] = useState<Difficulty>("All");
  // Preselect the band from the ?band= deep-link (passed in server-side) when valid.
  const [band, setBand] = useState<string>(initialBand && bandCounts[initialBand] ? initialBand : "All");
  const [region, setRegion] = useState("All");
  const [maxPrice, setMaxPrice] = useState(priceBounds.max);
  const [maxDuration, setMaxDuration] = useState(durationMax);

  const q = query.trim().toLowerCase();
  const filtered = useMemo(
    () =>
      treks.filter((t) => {
        const hay = `${t.name} ${t.region} ${t.tagline} ${t.meta}`.toLowerCase();
        const okQ = !q || hay.includes(q);
        const okD = difficulty === "All" || difficultyOf(t.grade) === difficulty;
        const okB = band === "All" || t.band === band;
        const okR = region === "All" || t.region.toLowerCase().includes(region.toLowerCase());
        const okP = num(t.price) <= maxPrice;
        const okDur = num(t.days) <= maxDuration;
        return okQ && okD && okB && okR && okP && okDur;
      }),
    [treks, q, difficulty, band, region, maxPrice, maxDuration],
  );

  const active =
    q || difficulty !== "All" || band !== "All" || region !== "All" || maxPrice < priceBounds.max || maxDuration < durationMax;
  const reset = () => {
    setQuery("");
    setDifficulty("All");
    setBand("All");
    setRegion("All");
    setMaxPrice(priceBounds.max);
    setMaxDuration(durationMax);
  };

  const stats = [
    { value: String(treks.length), label: nounPlural },
    { value: String(regions.length - 1), label: "regions" },
    { value: altitudeMax ? `${altitudeMax.toLocaleString("en-US")}m` : "—", label: "max altitude" },
    { value: priceBounds.min ? `$${priceBounds.min.toLocaleString("en-US")}` : "—", label: "starting price" },
  ];

  const sliderCls = "h-1.5 w-full cursor-pointer appearance-none rounded-full bg-line accent-coral";

  return (
    <CompareProvider label={nounPlural}>
    <div>
      {/* stats strip */}
      <div className="mt-8 grid grid-cols-2 gap-3 rounded-2xl border border-line bg-cream p-2 sm:grid-cols-4 sm:p-3">
        {stats.map((s) => (
          <div key={s.label} className="rounded-xl px-4 py-4 text-center">
            <div className="display text-2xl text-ink sm:text-3xl">{s.value}</div>
            <div className="mt-1 text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-muted">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Most Popular spotlight */}
      {spotlight && (
        <div className="mt-6 overflow-hidden rounded-3xl border border-line bg-cream shadow-[0_30px_70px_-45px_rgba(20,20,20,0.5)]">
          <div className="grid md:grid-cols-2">
            <div className="relative aspect-[16/11] w-full md:aspect-auto md:min-h-[320px]">
              <Image src={spotlight.hero || spotlight.image} alt={spotlight.name} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
              <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-saffron px-3 py-1.5 text-[0.64rem] font-bold uppercase tracking-[0.12em] text-ink shadow">
                <StarIcon className="h-3.5 w-3.5" /> Most popular
              </span>
            </div>
            <div className="flex flex-col justify-center p-7 sm:p-9">
              <p className="inline-flex items-center gap-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-muted">
                <MapPinIcon className="h-4 w-4 text-[#c5621a]" /> {spotlight.region}
              </p>
              <h3 className="display mt-2 text-3xl leading-tight text-ink sm:text-4xl">{spotlight.name}</h3>
              <p className="mt-3 max-w-md leading-relaxed text-ink-soft">{spotlight.tagline}.</p>
              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium text-ink-soft">
                <span className="inline-flex items-center gap-1.5"><CalendarIcon className="h-4 w-4 text-muted" /> {spotlight.days}</span>
                <span className="inline-flex items-center gap-1.5"><MountainIcon className="h-4 w-4 text-muted" /> {spotlight.altitude}</span>
                <span className="inline-flex items-center gap-1.5"><GaugeIcon className="h-4 w-4 text-muted" /> {spotlight.grade}</span>
              </div>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <span className="display text-2xl text-ink">{spotlight.price}<span className="text-sm font-normal text-muted"> / person</span></span>
                <Link
                  href={expeditionHref(spotlight)}
                  className="group inline-flex items-center gap-2.5 rounded-full bg-coral px-7 py-3.5 text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-ink transition-colors hover:bg-coral-dark"
                >
                  View {noun}
                  <ArrowIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
                <CompareButton
                  item={trekToCompareItem(spotlight)}
                  className="border-ink/15 bg-white text-ink hover:bg-cream-deep"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* sidebar + grid */}
      <div className="mt-8 grid gap-8 lg:grid-cols-[300px_1fr]">
        {/* filters sidebar */}
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-2xl border border-line bg-cream p-6 shadow-[0_20px_50px_-40px_rgba(20,20,20,0.5)]">
            <p className="display flex items-center gap-2 text-lg text-ink">
              <span className="grid h-6 w-6 place-items-center rounded-md bg-ink text-cream text-[0.7rem]">≋</span> Filters
            </p>

            {/* search */}
            <div className="mt-5">
              <label className="mb-2 block text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-muted">Search</label>
              <div className="relative">
                <SearchIcon className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={`${noun === "peak" ? "Peak" : "Trek"} name or region…`}
                  className="w-full rounded-xl border border-line bg-cream-deep py-2.5 pl-10 pr-3 text-sm text-ink outline-none transition-colors placeholder:text-muted focus:border-ink"
                />
              </div>
            </div>

            {/* difficulty */}
            <div className="mt-6">
              <label className="mb-2 block text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-muted">Difficulty</label>
              <div className="flex flex-wrap gap-2">
                {DIFFICULTIES.map((d) => {
                  const on = difficulty === d;
                  const count = d === "All" ? treks.length : difficultyCounts[d];
                  return (
                    <button
                      key={d}
                      onClick={() => setDifficulty(d)}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[0.78rem] font-semibold transition-colors ${
                        on ? "border-coral bg-coral text-ink" : "border-line text-ink-soft hover:border-coral"
                      }`}
                    >
                      {d}
                      <span className={`rounded-full px-1.5 text-[0.64rem] ${on ? "bg-ink/15 text-ink" : "bg-ink/5 text-muted"}`}>{count}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* altitude band (peaks only) */}
            {showBands && (
              <div className="mt-6">
                <label className="mb-2 block text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-muted">Altitude band</label>
                <div className="flex flex-wrap gap-2">
                  {["All", ...bands].map((b) => {
                    const on = band === b;
                    const count = b === "All" ? treks.length : bandCounts[b];
                    return (
                      <button
                        key={b}
                        onClick={() => setBand(b)}
                        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[0.78rem] font-semibold transition-colors ${
                          on ? "border-coral bg-coral text-ink" : "border-line text-ink-soft hover:border-coral"
                        }`}
                      >
                        {b}
                        <span className={`rounded-full px-1.5 text-[0.64rem] ${on ? "bg-ink/15 text-ink" : "bg-ink/5 text-muted"}`}>{count}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* region */}
            <div className="mt-6">
              <label className="mb-2 block text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-muted">Region</label>
              <div className="relative">
                <select
                  value={region}
                  onChange={(e) => setRegion(e.target.value)}
                  className="w-full appearance-none rounded-xl border border-line bg-cream-deep py-2.5 pl-4 pr-9 text-sm font-semibold text-ink outline-none focus:border-ink"
                >
                  {regions.map((r) => (
                    <option key={r}>{r}</option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
              </div>
            </div>

            {/* max price */}
            <div className="mt-6">
              <div className="mb-2 flex items-center justify-between">
                <label className="text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-muted">Max price</label>
                <span className="text-[0.78rem] font-bold text-[#c5621a]">${maxPrice.toLocaleString("en-US")}</span>
              </div>
              <input
                type="range"
                min={priceBounds.min}
                max={priceBounds.max}
                step={50}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className={sliderCls}
              />
              <div className="mt-1 flex justify-between text-[0.66rem] text-muted">
                <span>${priceBounds.min.toLocaleString("en-US")}</span>
                <span>${priceBounds.max.toLocaleString("en-US")}</span>
              </div>
            </div>

            {/* max duration */}
            <div className="mt-6">
              <div className="mb-2 flex items-center justify-between">
                <label className="text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-muted">Max duration</label>
                <span className="text-[0.78rem] font-bold text-[#c5621a]">{maxDuration} days</span>
              </div>
              <input
                type="range"
                min={1}
                max={durationMax}
                step={1}
                value={maxDuration}
                onChange={(e) => setMaxDuration(Number(e.target.value))}
                className={sliderCls}
              />
              <div className="mt-1 flex justify-between text-[0.66rem] text-muted">
                <span>1 day</span>
                <span>{durationMax} days</span>
              </div>
            </div>

            {active && (
              <button onClick={reset} className="mt-6 w-full rounded-full border border-line py-2.5 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-ink-soft transition-colors hover:border-ink hover:text-ink">
                Clear filters
              </button>
            )}
          </div>
        </aside>

        {/* results */}
        <div>
          <p className="text-sm text-muted">
            <span className="font-bold text-ink">{filtered.length}</span> {filtered.length === 1 ? noun : nounPlural}
            {active ? " match your filters" : " in the catalogue"}
          </p>

          {filtered.length ? (
            <div className="mt-4 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {filtered.map((t, i) => (
                <ExpeditionCard
                  key={t.slug}
                  item={t}
                  index={i}
                  compareItem={trekToCompareItem(t)}
                />
              ))}
            </div>
          ) : (
            <div className="mt-6 rounded-2xl border border-line bg-cream p-12 text-center">
              <p className="display text-2xl text-ink">No {nounPlural} match that.</p>
              <p className="mt-2 text-ink-soft">Try widening your filters.</p>
              <button onClick={reset} className="mt-5 text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-[#c5621a]">
                Clear filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
    </CompareProvider>
  );
}
