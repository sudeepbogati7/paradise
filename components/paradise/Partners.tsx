import Image from "next/image";
import Reveal from "@/components/ui/Reveal";
import { certifications } from "@/lib/data";
import { partnerNote } from "@/lib/paradise";

/**
 * "We're associated with" — a calm partner/accreditation band before the
 * footer, reusing the certification marks (real partner logos supplied later).
 */
export default function Partners() {
  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
        <Reveal variant="up" className="mx-auto mb-10 max-w-xl text-center">
          <p className="eyebrow eyebrow-lined justify-center text-coral-dark flex">
            We&apos;re Associated With
          </p>
          <p className="mt-4 text-[0.9rem] leading-relaxed text-ink-soft">
            {partnerNote}
          </p>
        </Reveal>

        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
          {certifications.map((c) => (
            <span
              key={c.short}
              title={c.name}
              className="flex h-20 w-32 shrink-0 items-center justify-center rounded-xl border border-line bg-white px-4 transition-all duration-400 hover:-translate-y-1 hover:border-coral/40 hover:shadow-[0_14px_36px_rgba(240,123,29,0.12)]"
            >
              <Image
                src={c.logo}
                alt={c.name}
                width={110}
                height={52}
                className="max-h-12 w-auto object-contain"
              />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
