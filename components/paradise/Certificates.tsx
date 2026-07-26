import Image from "next/image";
import Reveal from "@/components/ui/Reveal";
import { certifications } from "@/lib/data";

/**
 * Certifications & associations — a seamless scrolling marquee of the
 * accreditation logos (duplicated track, pauses on hover).
 */
export default function Certificates() {
  const row = [...certifications, ...certifications];
  return (
    <section id="certifications" className="border-y border-line bg-cream py-14">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
        <Reveal variant="up">
          <p className="eyebrow eyebrow-shine flex justify-center text-coral-dark">
            Certified &amp; Trusted By
          </p>
        </Reveal>
      </div>
      <div
        className="mt-9 overflow-hidden"
        style={{
          maskImage:
            "linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent)",
          WebkitMaskImage:
            "linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent)",
        }}
      >
        <div className="marquee-track flex w-max items-center gap-5 pr-5">
          {row.map((c, i) => (
            <span
              key={`${c.short}-${i}`}
              title={c.name}
              className="flex h-20 w-40 shrink-0 flex-col items-center justify-center gap-1.5 rounded-xl border border-line bg-white px-4 transition-all duration-400 hover:-translate-y-1 hover:border-coral/40 hover:shadow-[0_14px_36px_rgba(240,123,29,0.12)]"
            >
              <Image
                src={c.logo}
                alt={c.name}
                width={96}
                height={44}
                className="h-auto max-h-11 w-auto object-contain"
              />
              <span className="text-[0.58rem] font-extrabold uppercase tracking-[0.18em] text-muted">
                {c.short}
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
