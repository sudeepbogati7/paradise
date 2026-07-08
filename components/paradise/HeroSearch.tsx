"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Check,
  ChevronDown,
  Gauge,
  MapPin,
  Minus,
  Plus,
  Search,
  Timer,
  Users,
  type LucideIcon,
} from "lucide-react";
import {
  searchDestinations,
  searchDifficulties,
  searchDurations,
  searchTabs,
} from "@/lib/paradise";

/* ------------------------------------------------------------------ */
/*  Custom dropdown — a styled popover, not a native <select>          */
/* ------------------------------------------------------------------ */
function Dropdown({
  icon: Icon,
  label,
  placeholder,
  value,
  options,
  onChange,
  open,
  onToggle,
}: {
  icon: LucideIcon;
  label: string;
  placeholder: string;
  value: string;
  options: string[];
  onChange: (v: string) => void;
  open: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="relative border-line px-3 py-3.5 sm:px-5 lg:border-r">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full items-center gap-3 text-left"
      >
        <span
          className={`grid h-9 w-9 shrink-0 place-items-center rounded-full transition-colors ${
            open || value ? "bg-coral/12 text-coral" : "bg-ink/[0.05] text-ink-soft"
          }`}
        >
          <Icon className="h-4 w-4" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-[0.6rem] font-extrabold uppercase tracking-[0.2em] text-muted">
            {label}
          </span>
          <span
            className={`block truncate text-[0.9rem] font-semibold ${
              value ? "text-ink" : "text-ink-soft"
            }`}
          >
            {value || placeholder}
          </span>
        </span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-muted transition-transform duration-300 ${
            open ? "rotate-180 text-coral" : ""
          }`}
        />
      </button>

      {/* popover — opens upward so it never clips below the hero fold */}
      <div
        className={`absolute bottom-[calc(100%+0.4rem)] left-2 right-2 z-30 origin-bottom overflow-hidden rounded-xl border border-line bg-white shadow-[0_-24px_60px_rgba(10,10,10,0.28)] transition-all duration-200 ${
          open
            ? "visible scale-100 opacity-100"
            : "invisible scale-95 opacity-0"
        }`}
      >
        <ul className="max-h-64 overflow-y-auto py-1.5">
          {options.map((o) => {
            const on = o === value;
            return (
              <li key={o}>
                <button
                  type="button"
                  onClick={() => onChange(on ? "" : o)}
                  className={`flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left text-[0.85rem] transition-colors ${
                    on
                      ? "bg-coral/[0.07] font-semibold text-coral-dark"
                      : "text-ink-soft hover:bg-cream-deep hover:text-ink"
                  }`}
                >
                  {o}
                  {on && <Check className="h-4 w-4 text-coral" />}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

/**
 * Hero search — a floating light card with journey-type tabs
 * (Luxury / Nepal Treks / Tours / Cultural / Tibet / Bhutan) over styled
 * destination, duration, difficulty dropdowns and a group-size stepper.
 */
export default function HeroSearch() {
  const router = useRouter();
  const [tab, setTab] = useState(searchTabs[1]); // Nepal Treks by default
  const [destination, setDestination] = useState("");
  const [duration, setDuration] = useState("");
  const [difficulty, setDifficulty] = useState("");
  const [group, setGroup] = useState(1);
  const [openKey, setOpenKey] = useState<string | null>(null);
  const rootRef = useRef<HTMLFormElement>(null);

  // Close any open popover on outside click / Escape.
  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpenKey(null);
      }
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenKey(null);
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const toggle = (k: string) => setOpenKey((v) => (v === k ? null : k));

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
      ref={rootRef}
      onSubmit={submit}
      className="w-full rounded-2xl bg-cream/97 shadow-[0_32px_80px_rgba(0,0,0,0.5)] ring-1 ring-white/40 backdrop-blur"
    >
      {/* Tabs */}
      <div className="scrollbar-none flex gap-1 overflow-x-auto border-b border-line px-3 pt-1 sm:px-5">
        {searchTabs.map((t) => (
          <button
            key={t.key}
            type="button"
            onClick={() => setTab(t)}
            className={`relative shrink-0 px-3.5 py-3.5 text-[0.72rem] font-extrabold uppercase tracking-[0.16em] transition-colors sm:px-4 ${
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
      <div className="grid items-center lg:grid-cols-[1.15fr_1fr_1fr_1.05fr_auto]">
        <Dropdown
          icon={MapPin}
          label="Destination"
          placeholder="Where to go?"
          value={destination}
          options={searchDestinations}
          onChange={(v) => {
            setDestination(v);
            setOpenKey(null);
          }}
          open={openKey === "dest"}
          onToggle={() => toggle("dest")}
        />
        <Dropdown
          icon={Timer}
          label="Duration"
          placeholder="How long?"
          value={duration}
          options={searchDurations}
          onChange={(v) => {
            setDuration(v);
            setOpenKey(null);
          }}
          open={openKey === "dur"}
          onToggle={() => toggle("dur")}
        />
        <Dropdown
          icon={Gauge}
          label="Difficulty"
          placeholder="Select level"
          value={difficulty}
          options={searchDifficulties}
          onChange={(v) => {
            setDifficulty(v);
            setOpenKey(null);
          }}
          open={openKey === "diff"}
          onToggle={() => toggle("diff")}
        />

        {/* Group size */}
        <div className="flex items-center gap-3 border-line px-3 py-3.5 sm:px-5 lg:border-r">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-ink/[0.05] text-ink-soft">
            <Users className="h-4 w-4" />
          </span>
          <span className="flex-1">
            <span className="block text-[0.6rem] font-extrabold uppercase tracking-[0.2em] text-muted">
              Group Size
            </span>
            <span className="mt-1 flex items-center gap-2.5">
              <button
                type="button"
                aria-label="Fewer people"
                onClick={() => setGroup((g) => Math.max(1, g - 1))}
                className="grid h-6 w-6 place-items-center rounded-full border border-coral/50 text-coral transition-colors hover:bg-coral hover:text-white"
              >
                <Minus className="h-3 w-3" />
              </button>
              <span className="min-w-16 text-center text-[0.85rem] font-semibold text-ink">
                {group} {group === 1 ? "Guest" : "Guests"}
              </span>
              <button
                type="button"
                aria-label="More people"
                onClick={() => setGroup((g) => Math.min(16, g + 1))}
                className="grid h-6 w-6 place-items-center rounded-full border border-coral/50 text-coral transition-colors hover:bg-coral hover:text-white"
              >
                <Plus className="h-3 w-3" />
              </button>
            </span>
          </span>
        </div>

        <div className="p-3 lg:p-3">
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
