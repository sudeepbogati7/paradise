import Image from "next/image";
import Link from "next/link";
import { Phone } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { WhatsappIcon } from "@/components/ui/icons";
import { expertCta, paradise } from "@/lib/paradise";

/**
 * Speak to an Expert — a light card with a faint mountain blend. Pitch + call
 * CTA on the left; a single expert avatar and direct contact line on the right.
 */
export default function ExpertCta() {
  return (
    <section className="bg-cream py-16 sm:py-20">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
        <Reveal variant="up">
          <div className="relative overflow-hidden rounded-3xl border border-line bg-white shadow-[0_24px_60px_-40px_rgba(10,10,10,0.4)]">
            {/* Faint mountain blend */}
            <Image
              src="/mountain1.png"
              alt=""
              fill
              sizes="100vw"
              className="pointer-events-none object-cover object-right opacity-[0.06]"
            />

            <div className="relative grid items-center gap-10 p-8 sm:p-12 lg:grid-cols-2">
              {/* Pitch */}
              <div>
                <h2 className="display text-3xl text-ink sm:text-4xl">{expertCta.title}</h2>
                <p className="mt-4 max-w-md text-[0.95rem] leading-relaxed text-ink-soft">
                  {expertCta.body}
                </p>
                <Link
                  href={expertCta.actionHref}
                  className="group mt-7 inline-flex items-center gap-2.5 rounded-full bg-saffron px-7 py-3.5 text-[0.74rem] font-extrabold uppercase tracking-[0.16em] text-ink transition-all duration-300 hover:-translate-y-0.5 hover:bg-saffron-dark hover:text-white"
                >
                  <Phone className="h-4 w-4" />
                  {expertCta.actionLabel}
                </Link>
              </div>

              {/* Single expert + contact */}
              <div className="flex flex-col items-center gap-4 lg:items-end lg:text-right">
                <span className="relative grid h-24 w-24 place-items-center overflow-hidden rounded-full bg-coral ring-4 ring-white shadow-lg">
                  <Image src="/deepak-thapa.jpg" alt={expertCta.personName} fill sizes="96px" className="object-cover" />
                </span>
                <div>
                  <p className="text-base font-bold text-ink">
                    {expertCta.personName} · {expertCta.personCountry} 🇳🇵
                  </p>
                  <a
                    href={`https://wa.me/${paradise.whatsapp}`}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1.5 inline-flex items-center gap-2 text-sm text-ink-soft transition-colors hover:text-coral-dark"
                  >
                    <WhatsappIcon className="h-4 w-4 text-tripadvisor" />
                    WhatsApp <span className="font-bold text-ink">{paradise.phone}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
