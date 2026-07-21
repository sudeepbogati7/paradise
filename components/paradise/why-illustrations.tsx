/**
 * Why-Paradise reason illustrations — the six hand-drawn SVG icons used by the
 * "Why Paradise?" card grid (and the /why-paradise detail page). Grouped here,
 * separate from the general illustration set, so the reason artwork is managed
 * in one place. Square 96×96 line-art with orange accents; strokes use
 * `currentColor` so they tint with the card's text colour.
 */

type P = { className?: string };

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

const orange = "var(--color-coral)";

/** Expert local guides — figure with a summit star badge. */
export function ExpertsIllo({ className = "" }: P) {
  return (
    <svg viewBox="0 0 96 96" aria-hidden className={className}>
      <circle cx="40" cy="30" r="12" {...stroke} />
      <path {...stroke} d="M18 78 q0 -22 22 -22 q22 0 22 22" />
      <path {...stroke} strokeWidth={1.5} opacity="0.6" d="M30 62 l-6 16 M50 62 l6 16" />
      <path d="M70 40 l3.5 7 7.5 1 -5.5 5.5 1.5 7.5 -7 -3.8 -7 3.8 1.5 -7.5 -5.5 -5.5 7.5 -1 Z" fill={orange} opacity="0.95" />
    </svg>
  );
}

/** Safety first — a medical kit with a cross. */
export function SafetyIllo({ className = "" }: P) {
  return (
    <svg viewBox="0 0 96 96" aria-hidden className={className}>
      <rect x="18" y="34" width="60" height="42" rx="6" {...stroke} />
      <path {...stroke} d="M38 34 v-6 a4 4 0 0 1 4 -4 h12 a4 4 0 0 1 4 4 v6" />
      <path d="M44 46 h8 v8 h8 v8 h-8 v8 h-8 v-8 h-8 v-8 h8 Z" fill={orange} opacity="0.95" />
    </svg>
  );
}

/** Best price guarantee — a hand holding a price tag with a $. */
export function ValueIllo({ className = "" }: P) {
  return (
    <svg viewBox="0 0 96 96" aria-hidden className={className}>
      <path {...stroke} d="M14 74 q10 -10 24 -8 l14 2 q8 1 8 -4 q0 -5 -8 -6 l-16 -3" />
      <path {...stroke} strokeWidth={1.5} opacity="0.6" d="M14 66 q8 -6 18 -5" />
      <path {...stroke} d="M58 20 l20 0 0 20 -18 18 -20 -20 Z" />
      <circle cx="66" cy="30" r="3.5" fill={orange} />
      <path {...stroke} strokeWidth={1.8} d="M52 34 q-6 0 -6 5 t6 5 t6 5 t-6 5" />
    </svg>
  );
}

/** Tailor-made / top-notch service — a rosette / quality badge. */
export function ServiceIllo({ className = "" }: P) {
  return (
    <svg viewBox="0 0 96 96" aria-hidden className={className}>
      <path d="M48 14 l7 5 8.5 -1 3 8 7.5 4 -2 8.5 4.5 7 -6 6 -1 8.5 -8.5 1.5 -6 6.5 -8 -3.5 -8 3.5 -6 -6.5 -8.5 -1.5 -1 -8.5 -6 -6 4.5 -7 -2 -8.5 7.5 -4 3 -8 8.5 1 Z" {...stroke} strokeWidth={1.6} />
      <circle cx="48" cy="42" r="15" {...stroke} />
      <path d="M48 34 l2.5 5 5.5 .8 -4 4 1 5.5 -5 -2.7 -5 2.7 1 -5.5 -4 -4 5.5 -.8 Z" fill={orange} opacity="0.95" />
    </svg>
  );
}

/** Government licensed / socially responsible — a hand cradling a plant. */
export function ResponsibleIllo({ className = "" }: P) {
  return (
    <svg viewBox="0 0 96 96" aria-hidden className={className}>
      <path {...stroke} d="M20 60 q28 20 56 0" />
      <path {...stroke} strokeWidth={1.5} opacity="0.6" d="M20 60 q-4 8 4 12 M76 60 q4 8 -4 12" />
      <path {...stroke} d="M48 56 V30" />
      <path d="M48 40 q-14 -2 -16 -16 q14 0 16 12" fill={orange} opacity="0.85" />
      <path d="M48 34 q12 -2 14 -14 q-12 0 -14 10" fill={orange} opacity="0.6" />
    </svg>
  );
}

/** Luxury / guaranteed departures — a calendar with a check. */
export function GuaranteedIllo({ className = "" }: P) {
  return (
    <svg viewBox="0 0 96 96" aria-hidden className={className}>
      <rect x="18" y="24" width="60" height="52" rx="6" {...stroke} />
      <path {...stroke} d="M18 38 h60 M32 18 v12 M64 18 v12" />
      <path {...stroke} strokeWidth={2.4} d="M38 54 l7 8 15 -16" />
      <circle cx="48" cy="55" r="16" stroke={orange} fill="none" strokeWidth={2} opacity="0.9" />
    </svg>
  );
}

/** Tailor-made itineraries — a folded map with a route + pin. */
export function MapIllo({ className = "" }: P) {
  return (
    <svg viewBox="0 0 96 96" aria-hidden className={className}>
      <path {...stroke} d="M18 28 l20 -8 20 8 20 -8 v48 l-20 8 -20 -8 -20 8 Z" />
      <path {...stroke} strokeWidth={1.5} opacity="0.6" d="M38 20 v48 M58 28 v48" />
      <path {...stroke} strokeWidth={2} d="M28 62 q6 -14 18 -12 t14 -14" strokeDasharray="1 6" />
      <path d="M60 20 q8 0 8 8 q0 6 -8 14 q-8 -8 -8 -14 q0 -8 8 -8 Z" fill={orange} opacity="0.95" />
      <circle cx="60" cy="28" r="3" fill="var(--color-cream)" />
    </svg>
  );
}

/** Government licensed — an award ribbon / seal. */
export function RibbonIllo({ className = "" }: P) {
  return (
    <svg viewBox="0 0 96 96" aria-hidden className={className}>
      <circle cx="48" cy="36" r="20" {...stroke} />
      <path d="M40 34 l6 6 12 -12" {...stroke} strokeWidth={2.4} stroke={orange} />
      <path {...stroke} d="M38 52 l-8 26 12 -6 6 10 6 -10 12 6 -8 -26" />
    </svg>
  );
}

/** Luxury at every step — a faceted diamond. */
export function DiamondIllo({ className = "" }: P) {
  return (
    <svg viewBox="0 0 96 96" aria-hidden className={className}>
      <path {...stroke} d="M30 26 h36 l14 18 -32 34 -32 -34 Z" />
      <path {...stroke} strokeWidth={1.5} opacity="0.7" d="M16 44 h64 M30 26 l18 18 18 -18 M48 44 l0 34" />
      <path d="M40 34 h16 l6 8 -14 14 -14 -14 Z" fill={orange} opacity="0.85" />
    </svg>
  );
}
