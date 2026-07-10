/**
 * Paradise Adventure — SVG illustration set.
 *
 * Minimal line-art drawn with `currentColor` strokes so every piece tints
 * with its surrounding text color; the sun/accent details use the brand
 * orange directly. Each illustration is a drop-in component — to replace one
 * with commissioned artwork later, keep the same viewBox proportions and
 * swap the inner paths (or render an <Image> behind the same wrapper).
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

/** Faint concentric contour lines — a topographic backdrop for dark heroes. */
export function TopoBackdrop({ className = "" }: P) {
  return (
    <svg viewBox="0 0 1440 640" preserveAspectRatio="xMidYMid slice" aria-hidden className={className}>
      <g fill="none" stroke="currentColor" strokeWidth="1">
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <path
            key={i}
            opacity={0.5 - i * 0.05}
            d={`M-60 ${90 + i * 78}
               C 240 ${30 + i * 78}, 420 ${150 + i * 78}, 720 ${80 + i * 78}
               S 1200 ${140 + i * 78}, 1500 ${60 + i * 78}`}
          />
        ))}
      </g>
    </svg>
  );
}

/** Wide ridgeline divider — mountains drawn as a single travelling line. */
export function RidgeDivider({ className = "" }: P) {
  return (
    <svg viewBox="0 0 1200 80" preserveAspectRatio="none" aria-hidden className={className}>
      <path
        {...stroke}
        strokeWidth={1.5}
        d="M0 64 L140 64 L230 28 L290 52 L360 12 L430 56 L480 40 L540 64 L700 64 L780 20 L840 48 L905 8 L980 56 L1040 36 L1100 64 L1200 64"
      />
      <circle cx="912" cy="30" r="7" fill={orange} opacity="0.9" />
    </svg>
  );
}

/** Compass rose — used as a small section accent. */
export function CompassRose({ className = "" }: P) {
  return (
    <svg viewBox="0 0 96 96" aria-hidden className={className}>
      <circle cx="48" cy="48" r="34" {...stroke} strokeWidth={1.5} />
      <circle cx="48" cy="48" r="42" {...stroke} strokeWidth={1} opacity="0.35" strokeDasharray="2 6" />
      <path d="M48 16 L54 44 L48 40 L42 44 Z" fill={orange} />
      <path d="M48 80 L42 52 L48 56 L54 52 Z" {...stroke} strokeWidth={1.5} />
      <path d="M16 48 L44 42 L40 48 L44 54 Z M80 48 L52 54 L56 48 L52 42 Z" {...stroke} strokeWidth={1.2} opacity="0.7" />
      <circle cx="48" cy="48" r="3.5" fill="currentColor" />
    </svg>
  );
}

/** A string of prayer flags. */
export function PrayerFlags({ className = "" }: P) {
  return (
    <svg viewBox="0 0 240 60" aria-hidden className={className}>
      <path {...stroke} strokeWidth={1.5} d="M4 40 C 60 10, 180 10, 236 44" />
      {[26, 62, 98, 134, 170, 206].map((x, i) => {
        const y = [31, 22, 18, 18, 23, 33][i];
        return (
          <path
            key={x}
            d={`M${x} ${y} l20 ${i % 2 ? 3 : -2} l-2 18 l-16 2 Z`}
            fill={i === 2 ? orange : "none"}
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
            opacity={i === 2 ? 0.9 : 0.8}
          />
        );
      })}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Tour heroes — one signature illustration per journey type           */
/* ------------------------------------------------------------------ */

/** Luxury lodge under twin peaks, smoke curling from the chimney. */
export function LodgeIllo({ className = "" }: P) {
  return (
    <svg viewBox="0 0 320 220" aria-hidden className={className}>
      <circle cx="248" cy="52" r="20" fill={orange} opacity="0.9" />
      <path {...stroke} d="M8 150 L78 62 L118 112 L146 76 L202 150" />
      <path {...stroke} strokeWidth={1.5} opacity="0.6" d="M64 80 L78 96 L92 80 M132 94 L146 108 L158 94" />
      {/* lodge */}
      <path {...stroke} d="M180 150 L226 112 L272 150 Z M192 150 L192 196 L260 196 L260 150" />
      <path {...stroke} strokeWidth={1.5} d="M216 196 L216 168 L236 168 L236 196 M246 160 L254 160" />
      <rect x="200" y="160" width="10" height="10" {...stroke} strokeWidth={1.5} />
      {/* chimney smoke */}
      <path {...stroke} strokeWidth={1.5} opacity="0.7" d="M244 112 L244 98 M244 90 c 6 -4 -6 -10 2 -15 M247 68 c 5 -4 -5 -9 2 -13" />
      {/* ground */}
      <path {...stroke} strokeWidth={1.5} d="M8 196 L180 196 M268 196 L312 196" opacity="0.7" />
      <path {...stroke} strokeWidth={1.5} opacity="0.4" d="M24 178 h28 M60 186 h20" />
    </svg>
  );
}

/** Boudhanath-style stupa with the painted eyes and flags. */
export function StupaIllo({ className = "" }: P) {
  return (
    <svg viewBox="0 0 320 220" aria-hidden className={className}>
      <circle cx="62" cy="46" r="16" fill={orange} opacity="0.9" />
      {/* dome */}
      <path {...stroke} d="M76 172 a84 66 0 0 1 168 0" />
      {/* harmika + eyes */}
      <path {...stroke} d="M138 106 h44 v34 h-44 Z" />
      <path {...stroke} strokeWidth={1.8} d="M146 122 q6 -7 12 0 M162 122 q6 -7 12 0 M160 128 v7" />
      {/* spire */}
      <path {...stroke} strokeWidth={1.6} d="M144 106 L160 40 L176 106 M148 96 h24 M151 84 h18 M154 72 h12 M157 60 h6" />
      {/* flags */}
      <path {...stroke} strokeWidth={1.3} opacity="0.8" d="M160 42 C 110 66, 84 96, 60 138 M160 42 C 210 66, 236 96, 260 138" />
      {[0.25, 0.55, 0.8].map((t) => (
        <g key={t}>
          <rect x={160 - 100 * t - 5} y={42 + 96 * t * t - 2} width="10" height="8" fill={t === 0.55 ? orange : "none"} stroke="currentColor" strokeWidth="1.2" />
          <rect x={160 + 100 * t - 5} y={42 + 96 * t * t - 2} width="10" height="8" fill={t === 0.25 ? orange : "none"} stroke="currentColor" strokeWidth="1.2" />
        </g>
      ))}
      {/* plinth */}
      <path {...stroke} d="M60 172 h200 M76 186 h168 M92 200 h136" opacity="0.85" />
    </svg>
  );
}

/** Potala-palace silhouette on its hill — Tibet. */
export function PotalaIllo({ className = "" }: P) {
  return (
    <svg viewBox="0 0 320 220" aria-hidden className={className}>
      <circle cx="52" cy="50" r="18" fill={orange} opacity="0.9" />
      {/* hill */}
      <path {...stroke} d="M10 200 C 70 176, 110 168, 160 166 C 220 168, 268 178, 310 200" />
      {/* palace tiers */}
      <path {...stroke} d="M96 166 L104 128 L216 128 L224 166" />
      <path {...stroke} d="M124 128 L130 84 L190 84 L196 128" />
      <path {...stroke} strokeWidth={1.6} d="M130 84 L134 68 L186 68 L190 84" />
      {/* windows */}
      <g {...stroke} strokeWidth={1.3} opacity="0.75">
        <path d="M118 142 h10 M140 142 h10 M162 142 h10 M184 142 h10 M118 154 h10 M140 154 h10 M162 154 h10 M184 154 h10" />
        <path d="M142 100 h8 M158 100 h8 M174 100 h8 M142 112 h8 M158 112 h8 M174 112 h8" />
      </g>
      {/* rooftop banners */}
      <path {...stroke} strokeWidth={1.4} d="M144 68 v-12 M160 68 v-16 M176 68 v-12" />
      <path d="M160 52 h12 l-4 4 4 4 h-12 Z" fill={orange} opacity="0.9" />
      {/* steps */}
      <path {...stroke} strokeWidth={1.3} opacity="0.6" d="M150 166 L138 200 M170 166 L182 200 M144 182 h32" />
    </svg>
  );
}

/** Bhutanese dzong with clouds — the last Himalayan kingdom. */
export function DzongIllo({ className = "" }: P) {
  return (
    <svg viewBox="0 0 320 220" aria-hidden className={className}>
      <circle cx="266" cy="44" r="17" fill={orange} opacity="0.9" />
      {/* clouds */}
      <path {...stroke} strokeWidth={1.4} opacity="0.6" d="M30 60 q14 -14 30 0 q16 -12 28 2 M216 84 q12 -12 26 0 q14 -10 24 2" />
      {/* cliff */}
      <path {...stroke} d="M60 200 C 90 180, 96 150, 108 128 M252 200 C 226 182, 220 152, 210 128" />
      {/* dzong body */}
      <path {...stroke} d="M104 170 L112 118 L206 118 L214 170 Z" />
      <path {...stroke} d="M136 118 L140 92 L178 92 L182 118" />
      {/* pagoda roofs */}
      <path {...stroke} strokeWidth={1.8} d="M128 92 h62 M136 80 h46 M146 80 L159 64 L172 80" />
      <path d="M159 64 l0 -10 8 4 -8 4" fill={orange} />
      {/* windows */}
      <g {...stroke} strokeWidth={1.3} opacity="0.75">
        <path d="M124 136 h10 M146 136 h10 M168 136 h10 M188 136 h10 M124 152 h10 M146 152 h10 M168 152 h10 M188 152 h10" />
        <path d="M148 104 h8 M164 104 h8" />
      </g>
      <path {...stroke} strokeWidth={1.5} d="M60 200 h192" opacity="0.8" />
    </svg>
  );
}

/** Helicopter tracing a dashed line over a ridge — heli tours. */
export function HeliIllo({ className = "" }: P) {
  return (
    <svg viewBox="0 0 320 220" aria-hidden className={className}>
      <circle cx="48" cy="140" r="16" fill={orange} opacity="0.9" />
      {/* ridge */}
      <path {...stroke} d="M6 196 L84 116 L128 160 L182 96 L244 164 L272 136 L314 196" />
      <path {...stroke} strokeWidth={1.4} opacity="0.55" d="M170 110 L182 122 L196 108" />
      {/* flight path */}
      <path {...stroke} strokeWidth={1.5} strokeDasharray="2 8" opacity="0.8" d="M18 150 C 80 60, 170 40, 236 56" />
      {/* helicopter */}
      <g {...stroke} strokeWidth={1.8}>
        <path d="M238 62 q16 -8 32 0 q-2 14 -16 14 q-14 0 -16 -14 Z" />
        <path d="M270 64 h22 l-6 -8" />
        <path d="M234 46 h44" />
        <path d="M256 46 v8 M244 84 h26 M250 76 l-2 8 M266 76 l2 8" />
      </g>
      <circle cx="254" cy="64" r="3" fill={orange} />
    </svg>
  );
}

/** One-horned rhino in the tall grass — Chitwan & Bardia safaris. */
export function RhinoIllo({ className = "" }: P) {
  return (
    <svg viewBox="0 0 320 220" aria-hidden className={className}>
      <circle cx="270" cy="48" r="18" fill={orange} opacity="0.9" />
      {/* rhino body */}
      <g {...stroke}>
        <path d="M76 150 q-6 -34 30 -42 q14 -22 46 -20 q40 2 58 22 q20 4 26 18 q6 12 -2 22" />
        <path d="M232 150 q4 14 -8 16 l-14 2 M92 150 q-4 16 8 18" />
        {/* head */}
        <path d="M234 128 q22 2 30 14 q6 10 -2 14 l-16 2" />
        <path d="M262 142 l14 -8 q2 8 -6 14" strokeWidth={1.8} />
        {/* horn */}
        <path d="M268 132 L282 112" strokeWidth={2.2} />
        {/* legs */}
        <path d="M108 166 v26 M140 168 v24 M188 168 v24 M218 166 v26" />
        {/* ear + eye */}
        <path d="M238 120 q4 -10 12 -8" strokeWidth={1.6} />
      </g>
      <circle cx="248" cy="132" r="2.5" fill="currentColor" />
      {/* armour folds */}
      <path {...stroke} strokeWidth={1.3} opacity="0.55" d="M150 92 q4 26 -2 56 M196 96 q6 24 2 52" />
      {/* grass */}
      <g {...stroke} strokeWidth={1.4} opacity="0.7">
        <path d="M34 192 q4 -14 -2 -24 M46 192 q-2 -12 6 -20 M60 192 q4 -10 0 -18" />
        <path d="M252 192 q4 -14 -2 -22 M266 192 q-2 -12 6 -18 M282 192 q4 -10 0 -16" />
        <path d="M20 192 h284" />
      </g>
    </svg>
  );
}

/** Temple square with tiered pagoda — cultural tours. */
export function PagodaIllo({ className = "" }: P) {
  return (
    <svg viewBox="0 0 320 220" aria-hidden className={className}>
      <circle cx="58" cy="48" r="17" fill={orange} opacity="0.9" />
      {/* tiers */}
      <g {...stroke}>
        <path d="M96 196 h128 M108 196 v-22 h104 v22" />
        <path d="M100 174 L160 160 L220 174 M116 160 h88" strokeWidth={1.8} />
        <path d="M124 160 v-24 h72 v24" />
        <path d="M116 136 L160 122 L204 136 M130 122 h60" strokeWidth={1.8} />
        <path d="M138 122 v-22 h44 v22" />
        <path d="M132 100 L160 86 L188 100" strokeWidth={1.8} />
      </g>
      <path d="M160 86 v-14 l8 5 -8 5" fill={orange} />
      {/* door + bell */}
      <path {...stroke} strokeWidth={1.5} d="M150 196 v-14 a10 10 0 0 1 20 0 v14 M120 186 a4 5 0 0 0 8 0 M192 186 a4 5 0 0 0 8 0" />
      {/* pigeons */}
      <path {...stroke} strokeWidth={1.3} opacity="0.6" d="M236 76 q4 -6 8 0 q4 -6 8 0 M244 96 q4 -6 8 0 q4 -6 8 0" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Why-Paradise reason illustrations (replace lucide icons)            */
/*  Square 96×96 viewBox line-art with orange accents.                  */
/* ------------------------------------------------------------------ */

/** Local guide — figure with a summit star badge. */
export function ExpertsIllo({ className = "" }: P) {
  return (
    <svg viewBox="0 0 96 96" aria-hidden className={className}>
      <circle cx="40" cy="30" r="12" {...stroke} />
      <path {...stroke} d="M18 78 q0 -22 22 -22 q22 0 22 22" />
      <path {...stroke} strokeWidth={1.5} opacity="0.6" d="M30 62 l-6 16 M50 62 l6 16" />
      {/* summit star badge */}
      <path d="M70 40 l3.5 7 7.5 1 -5.5 5.5 1.5 7.5 -7 -3.8 -7 3.8 1.5 -7.5 -5.5 -5.5 7.5 -1 Z" fill={orange} opacity="0.95" />
    </svg>
  );
}

/** Safety — a medical kit with a cross. */
export function SafetyIllo({ className = "" }: P) {
  return (
    <svg viewBox="0 0 96 96" aria-hidden className={className}>
      <rect x="18" y="34" width="60" height="42" rx="6" {...stroke} />
      <path {...stroke} d="M38 34 v-6 a4 4 0 0 1 4 -4 h12 a4 4 0 0 1 4 4 v6" />
      <path d="M44 46 h8 v8 h8 v8 h-8 v8 h-8 v-8 h-8 v-8 h8 Z" fill={orange} opacity="0.95" />
    </svg>
  );
}

/** Unbeatable value — a hand holding a price tag with a $. */
export function ValueIllo({ className = "" }: P) {
  return (
    <svg viewBox="0 0 96 96" aria-hidden className={className}>
      {/* hand */}
      <path {...stroke} d="M14 74 q10 -10 24 -8 l14 2 q8 1 8 -4 q0 -5 -8 -6 l-16 -3" />
      <path {...stroke} strokeWidth={1.5} opacity="0.6" d="M14 66 q8 -6 18 -5" />
      {/* price tag */}
      <path {...stroke} d="M58 20 l20 0 0 20 -18 18 -20 -20 Z" />
      <circle cx="66" cy="30" r="3.5" fill={orange} />
      <path {...stroke} strokeWidth={1.8} d="M52 34 q-6 0 -6 5 t6 5 t6 5 t-6 5" />
    </svg>
  );
}

/** Top-notch service — a rosette / quality badge. */
export function ServiceIllo({ className = "" }: P) {
  return (
    <svg viewBox="0 0 96 96" aria-hidden className={className}>
      <path d="M48 14 l7 5 8.5 -1 3 8 7.5 4 -2 8.5 4.5 7 -6 6 -1 8.5 -8.5 1.5 -6 6.5 -8 -3.5 -8 3.5 -6 -6.5 -8.5 -1.5 -1 -8.5 -6 -6 4.5 -7 -2 -8.5 7.5 -4 3 -8 8.5 1 Z" {...stroke} strokeWidth={1.6} />
      <circle cx="48" cy="42" r="15" {...stroke} />
      <path d="M48 34 l2.5 5 5.5 .8 -4 4 1 5.5 -5 -2.7 -5 2.7 1 -5.5 -4 -4 5.5 -.8 Z" fill={orange} opacity="0.95" />
    </svg>
  );
}

/** Socially responsible — a hand cradling a growing plant. */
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

/** Guaranteed departures — a calendar with a check. */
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

/** Champagne glass over peaks — private luxury travel. */
export function LuxuryIllo({ className = "" }: P) {
  return (
    <svg viewBox="0 0 320 220" aria-hidden className={className}>
      <circle cx="256" cy="46" r="18" fill={orange} opacity="0.9" />
      {/* peaks */}
      <path {...stroke} d="M8 168 L92 76 L136 124 L172 84 L232 152" />
      <path {...stroke} strokeWidth={1.4} opacity="0.55" d="M80 90 L92 104 L106 88" />
      {/* glass */}
      <g {...stroke} strokeWidth={1.8}>
        <path d="M226 96 h56 q-4 34 -28 38 q-24 -4 -28 -38 Z" />
        <path d="M254 134 v40 M236 178 h36" />
      </g>
      {/* bubbles */}
      <g fill={orange}>
        <circle cx="246" cy="110" r="2.5" opacity="0.9" />
        <circle cx="258" cy="104" r="2" opacity="0.7" />
        <circle cx="264" cy="116" r="2.2" opacity="0.8" />
      </g>
      {/* ground */}
      <path {...stroke} strokeWidth={1.5} opacity="0.7" d="M8 196 h304" />
      <path {...stroke} strokeWidth={1.3} opacity="0.4" d="M40 182 h30 M84 188 h22" />
    </svg>
  );
}
