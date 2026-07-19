import Image from "next/image";

/**
 * Paradise Adventure logo — the brand mark (orange sun, silver peaks and a
 * trekker) from `public/logo.png`, paired with a typeset "Paradise / ADVENTURE"
 * wordmark so it reads on any background.
 *
 * The PNG is a square lockup whose own "PARADISE ADVENTURE" text is baked in
 * near-black; on the dark navbar that text would vanish, so we crop the image
 * to its upper graphic portion (the sun/peaks/trekker mark) and render the
 * wordmark ourselves in the brand serif. `invert` switches the wordmark to the
 * cream (dark-background) variant. Pass a Tailwind text-size class via
 * `className` (e.g. `text-2xl`) — the mark scales with it.
 */
export default function Logo({
  className = "text-2xl",
  invert = false,
  priority = false,
}: {
  className?: string;
  invert?: boolean;
  priority?: boolean;
}) {
  return (
    <span
      className={`inline-flex select-none items-center gap-[0.5em] whitespace-nowrap leading-none ${
        invert ? "text-cream" : "text-ink"
      } ${className}`}
    >
      {/* Brand mark — crop to the upper graphic (sun + peaks + trekker), the
          PNG's own baked-in wordmark (bottom ~28%) is hidden by the ratio box. */}
      <span className="relative block aspect-square h-[1.7em] w-[1.7em] shrink-0 overflow-hidden">
        <Image
          src="/logo.png"
          alt="Paradise Adventure"
          fill
          priority={priority}
          sizes="64px"
          className="scale-[1.42] object-cover object-top"
        />
      </span>
      <span className="flex flex-col items-start">
        <span
          className={`display text-[1em] font-bold tracking-[0.005em] ${
            invert ? "shine [--shine-hi:#fff]" : ""
          }`}
        >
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
