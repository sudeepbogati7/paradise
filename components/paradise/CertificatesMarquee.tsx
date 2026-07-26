import Image from "next/image";
import Reveal from "@/components/ui/Reveal";
import { certifications } from "@/lib/data";

/**
 * Certifications marquee — an infinite horizontal scroll of the accreditation
 * logos (NMA, TAAN, NTB, IFMGA, …), edge-faded. Duplicated track so the loop is
 * seamless; pauses on hover.
 */
export default function CertificatesMarquee() {
  const row = [...certifications, ...certifications];

  return (
    <section className="border-b border-line bg-cream py-14 sm:py-16">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
        <Reveal variant="up" className="mb-9 text-center">
          <p className="eyebrow text-coral-dark">Certified &amp; trusted</p>
          <h2 className="display mt-2 text-2xl text-ink sm:text-3xl">
            Licensed, insured &amp; <span className="display-accent">accountable.</span>
          </h2>
        </Reveal>
      </div>

      {/* edge-faded infinite track */}
      <div
        className="relative overflow-hidden"
        style={{
          maskImage:
            "linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)",
          WebkitMaskImage:
            "linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)",
        }}
      >
        <div className="marquee-track flex w-max items-center gap-14" style={{ animationDuration: "38s" }}>
          {row.map((c, i) => (
            <div
              key={`${c.short}-${i}`}
              className="flex h-16 w-36 shrink-0 items-center justify-center"
              title={c.name}
            >
              <Image
                src={c.logo}
                alt={c.name}
                width={140}
                height={64}
                sizes="140px"
                className="h-auto max-h-14 w-auto object-contain opacity-70 grayscale transition-all duration-300 hover:opacity-100 hover:grayscale-0"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
