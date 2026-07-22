/**
 * Trip "at a glance" overview icons — a dedicated hand-styled SVG set used by
 * the trek and Bhutan/Tibet detail pages (Country, Duration, Difficulty,
 * Activity, Max altitude, Best season, Accommodation, Meals, Start/End point).
 * 28×28 line-art on `currentColor`, with a warm orange accent where it helps.
 */
type P = { className?: string };

const s = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};
const orange = "var(--color-coral)";

/** Country — a globe with a pin. */
export function CountryIcon({ className = "" }: P) {
  return (
    <svg viewBox="0 0 28 28" aria-hidden className={className}>
      <circle cx="13" cy="13" r="9" {...s} />
      <path {...s} d="M4 13h18M13 4c3 3 3 15 0 18M13 4c-3 3-3 15 0 18" />
      <circle cx="21" cy="20" r="3.4" fill={orange} />
    </svg>
  );
}

/** Duration — a calendar with a check. */
export function DurationIcon({ className = "" }: P) {
  return (
    <svg viewBox="0 0 28 28" aria-hidden className={className}>
      <rect x="4" y="6" width="20" height="18" rx="3" {...s} />
      <path {...s} d="M4 11h20M9 3v5M19 3v5" />
      <path {...s} stroke={orange} strokeWidth={2.2} d="M10 17l2.5 2.5L18 14" />
    </svg>
  );
}

/** Difficulty — a speed/effort gauge. */
export function DifficultyIcon({ className = "" }: P) {
  return (
    <svg viewBox="0 0 28 28" aria-hidden className={className}>
      <path {...s} d="M5 20a9 9 0 1 1 18 0" />
      <path {...s} stroke={orange} strokeWidth={2.2} d="M14 20l5-6" />
      <circle cx="14" cy="20" r="1.8" fill={orange} />
    </svg>
  );
}

/** Activity — a walking / active figure. */
export function ActivityIcon({ className = "" }: P) {
  return (
    <svg viewBox="0 0 28 28" aria-hidden className={className}>
      <circle cx="15" cy="5.5" r="2.4" fill={orange} />
      <path {...s} d="M15 9l-3 5 3 2 1 7M12 14l-4 1M16 16l4 3" />
    </svg>
  );
}

/** Max altitude — a peak with a small flag. */
export function AltitudeIcon({ className = "" }: P) {
  return (
    <svg viewBox="0 0 28 28" aria-hidden className={className}>
      <path {...s} d="M3 22l7-13 5 8 2-3 8 8z" />
      <path d="M10 9l4-4v3l-3 1z" fill={orange} />
      <path {...s} d="M14 5v4" />
    </svg>
  );
}

/** Best season — a cloud with sun. */
export function SeasonIcon({ className = "" }: P) {
  return (
    <svg viewBox="0 0 28 28" aria-hidden className={className}>
      <circle cx="18" cy="9" r="3.2" fill={orange} opacity="0.9" />
      <path {...s} d="M7 21h11a4 4 0 0 0 .5-8 5.5 5.5 0 0 0-10.6 1.6A3.7 3.7 0 0 0 7 21z" />
    </svg>
  );
}

/** Accommodation — a bed. */
export function LodgingIcon({ className = "" }: P) {
  return (
    <svg viewBox="0 0 28 28" aria-hidden className={className}>
      <path {...s} d="M4 20V9M4 14h20a0 0 0 0 1 0 0v6M24 20v-4" />
      <path {...s} d="M8 14v-3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3" />
      <circle cx="9.5" cy="12" r="1.6" fill={orange} />
    </svg>
  );
}

/** Meals — a plate with cutlery. */
export function MealsIcon({ className = "" }: P) {
  return (
    <svg viewBox="0 0 28 28" aria-hidden className={className}>
      <circle cx="13" cy="14" r="6.5" {...s} />
      <circle cx="13" cy="14" r="2.4" fill={orange} />
      <path {...s} d="M23 5v18M23 5c-1.6 0-2.4 1.4-2.4 3.2S21.4 11 23 11" />
    </svg>
  );
}

/** Start / End point — a route with pins. */
export function StartEndIcon({ className = "" }: P) {
  return (
    <svg viewBox="0 0 28 28" aria-hidden className={className}>
      <path {...s} strokeDasharray="1 3.5" d="M8 9c8 0 8 10 12 10" />
      <path d="M8 3.5c2.2 0 3.5 1.7 3.5 3.6C11.5 9.4 8 12 8 12S4.5 9.4 4.5 7.1C4.5 5.2 5.8 3.5 8 3.5z" fill={orange} />
      <circle cx="8" cy="7" r="1.3" fill="var(--color-cream)" />
      <circle cx="20" cy="19" r="2.6" {...s} />
    </svg>
  );
}

export const overviewIcons = {
  country: CountryIcon,
  duration: DurationIcon,
  difficulty: DifficultyIcon,
  activity: ActivityIcon,
  altitude: AltitudeIcon,
  season: SeasonIcon,
  lodging: LodgingIcon,
  meals: MealsIcon,
  startEnd: StartEndIcon,
} as const;

export type OverviewIconKey = keyof typeof overviewIcons;
