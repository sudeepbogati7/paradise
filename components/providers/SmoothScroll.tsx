/**
 * Smooth scrolling (Lenis) is intentionally disabled — native scrolling only.
 * GSAP ScrollTrigger works fine on native scroll, and in-page anchors still
 * glide via the `scroll-behavior: smooth` rule in globals.css.
 */
export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
