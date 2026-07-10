import Image from "next/image";
import { heroFeatures } from "@/lib/paradise";

/**
 * Hero trust strip — four assurances (experience · reviews · price · eco) on a
 * dark band directly beneath the hero, using the brand's own stat SVGs
 * (recoloured cream via filter to read on the dark surface).
 */
export default function HeroFeatures() {
  return (
    <section className="border-b border-white/10 bg-dark text-cream">
      <div className="mx-auto grid max-w-[1440px] gap-px px-4 sm:px-6 md:grid-cols-4">
        {heroFeatures.map((f) => (
          <div
            key={f.title}
            className="group flex items-center gap-4 py-6 md:justify-center md:py-7"
          >
            <span className="grid h-12 w-12 shrink-0 place-items-center transition-transform duration-300 group-hover:scale-110">
              <Image
                src={f.icon}
                alt=""
                width={44}
                height={44}
                aria-hidden
                className="h-11 w-11 object-contain opacity-90 [filter:brightness(0)_invert(1)] transition-[filter] duration-300 group-hover:[filter:brightness(0)_saturate(100%)_invert(58%)_sepia(64%)_saturate(1000%)_hue-rotate(340deg)_brightness(101%)_contrast(96%)]"
              />
            </span>
            <span>
              <span className="block text-[0.95rem] font-extrabold leading-tight tracking-wide text-cream">
                {f.title}
              </span>
              <span className="mt-0.5 block text-[0.82rem] font-semibold text-cream/60">
                {f.note}
              </span>
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
