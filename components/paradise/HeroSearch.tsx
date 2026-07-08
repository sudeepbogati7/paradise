"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronDown, Minus, Plus, Search } from "lucide-react";
import {
  searchDestinations,
  searchDifficulties,
  searchDurations,
  searchTabs,
} from "@/lib/paradise";

const selectClass =
  "w-full cursor-pointer appearance-none bg-transparent pr-7 text-[0.95rem] font-semibold text-ink outline-none";

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="relative border-line px-5 py-4 lg:border-r">
      <p className="mb-1.5 text-[0.64rem] font-extrabold uppercase tracking-[0.2em] text-ink">
        {label}
      </p>
      {children}
    </div>
  );
}

/**
 * Hero search — a floating light card with journey-type tabs
 * (Luxury / Nepal Treks / Mountaineering / Tours / Tibet / Bhutan) over
 * destination, duration, difficulty and group-size controls.
 */
export default function HeroSearch() {
  const router = useRouter();
  const [tab, setTab] = useState(searchTabs[1]); // Nepal Treks by default
  const [destination, setDestination] = useState("");
  const [duration, setDuration] = useState("");
  const [difficulty, setDifficulty] = useState("");
  const [group, setGroup] = useState(1);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (destination) params.set("q", destination);
    if (duration) params.set("duration", duration);
    if (difficulty) params.set("difficulty", difficulty);
    params.set("group", String(group));
    const qs = params.toString();
    router.push(tab.href.includes("#") ? tab.href : `${tab.href}${qs ? `?${qs}` : ""}`);
  };

  return (
    <form
      onSubmit={submit}
      className="w-full overflow-hidden rounded-2xl bg-cream/97 shadow-[0_32px_80px_rgba(0,0,0,0.45)] backdrop-blur"
    >
      {/* Tabs */}
      <div className="flex gap-1 overflow-x-auto border-b border-line px-3 pt-1 sm:px-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {searchTabs.map((t) => (
          <button
            key={t.key}
            type="button"
            onClick={() => setTab(t)}
            className={`relative shrink-0 px-3.5 py-3.5 text-[0.72rem] font-extrabold uppercase tracking-[0.18em] transition-colors sm:px-4 ${
              tab.key === t.key ? "text-coral" : "text-ink-soft hover:text-ink"
            }`}
          >
            {t.label}
            <span
              className={`absolute inset-x-3 bottom-0 h-0.5 rounded-full bg-coral transition-transform duration-300 ${
                tab.key === t.key ? "scale-x-100" : "scale-x-0"
              }`}
            />
          </button>
        ))}
      </div>

      {/* Fields */}
      <div className="grid items-center lg:grid-cols-[1.1fr_1fr_1fr_1fr_auto]">
        <Field label="Destination">
          <select
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            className={selectClass}
            aria-label="Destination"
          >
            <option value="">Where to go?</option>
            {searchDestinations.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 translate-y-1 text-muted" />
        </Field>

        <Field label="Duration">
          <select
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
            className={selectClass}
            aria-label="Duration"
          >
            <option value="">How long?</option>
            {searchDurations.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 translate-y-1 text-muted" />
        </Field>

        <Field label="Difficulty">
          <select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
            className={selectClass}
            aria-label="Difficulty"
          >
            <option value="">Select level</option>
            {searchDifficulties.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 translate-y-1 text-muted" />
        </Field>

        <Field label="Group Size">
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Fewer people"
              onClick={() => setGroup((g) => Math.max(1, g - 1))}
              className="grid h-7 w-7 place-items-center rounded-full border border-coral/50 text-coral transition-colors hover:bg-coral hover:text-white"
            >
              <Minus className="h-3.5 w-3.5" />
            </button>
            <span className="min-w-[4.5rem] text-center text-[0.95rem] font-semibold text-ink">
              {group} {group === 1 ? "Person" : "People"}
            </span>
            <button
              type="button"
              aria-label="More people"
              onClick={() => setGroup((g) => Math.min(16, g + 1))}
              className="grid h-7 w-7 place-items-center rounded-full border border-coral/50 text-coral transition-colors hover:bg-coral hover:text-white"
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
          </div>
        </Field>

        <div className="p-3 lg:p-4">
          <button
            type="submit"
            className="group inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-coral px-8 py-4 text-[0.78rem] font-extrabold uppercase tracking-[0.18em] text-white shadow-[0_12px_30px_var(--orange-glow)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-coral-dark"
          >
            <Search className="h-4 w-4 transition-transform duration-300 group-hover:scale-110" />
            Search
          </button>
        </div>
      </div>
    </form>
  );
}
