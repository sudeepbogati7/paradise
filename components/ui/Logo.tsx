/**
 * Paradise Adventure logo — an orange peak-and-sun roundel beside a serif
 * "Paradise" wordmark with a tracked-out ADVENTURE subline.
 * (The client's final logo file will be swapped in later; this mark matches
 * the brand reference.) `invert` switches to the dark-background variant.
 * Pass a Tailwind text-size class via `className` (e.g. `text-2xl`).
 */
export default function Logo({
  className = "text-2xl",
  invert = false,
  priority: _priority = false,
}: {
  className?: string;
  invert?: boolean;
  priority?: boolean;
}) {
  return (
    <span
      className={`inline-flex select-none items-center gap-[0.42em] whitespace-nowrap leading-none ${
        invert ? "text-cream" : "text-ink"
      } ${className}`}
    >
      {/* Roundel: sun + twin peaks */}
      <svg
        viewBox="0 0 48 48"
        aria-hidden
        className="h-[1.55em] w-[1.55em] shrink-0"
      >
        <circle cx="24" cy="24" r="22" fill="var(--color-coral)" />
        <circle cx="31" cy="16.5" r="5" fill="var(--color-cream)" opacity="0.95" />
        <path
          d="M6 34 L18 17 L24.5 26 L29 20 L42 34 Z"
          fill="var(--color-ink)"
        />
        <path
          d="M18 17 L21.5 22 L19.8 24 L16.2 21.5 Z"
          fill="var(--color-cream)"
          opacity="0.9"
        />
      </svg>
      <span className="flex flex-col items-start">
        <span className="display text-[1em] font-bold tracking-[0.005em]">
          Paradise
        </span>
        <span
          className="mt-[0.14em] text-[0.34em] font-extrabold uppercase tracking-[0.5em] text-coral"
          style={{ fontFamily: "var(--font-body)" }}
        >
          Adventure
        </span>
      </span>
    </span>
  );
}
