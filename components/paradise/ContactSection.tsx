import { Mail, MapPin, Phone } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { paradise } from "@/lib/paradise";
import ContactForm from "./ContactForm";

/**
 * Contact — the concierge band: pitch + direct lines on the left,
 * the multi-step enquiry form on the right.
 */
export default function ContactSection() {
  return (
    <section id="contact" className="bg-cream py-20 sm:py-28">
      <div className="mx-auto grid max-w-[1440px] gap-14 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-start lg:gap-24">
        {/* Pitch + direct lines */}
        <Reveal variant="up">
          <p className="text-[0.68rem] font-extrabold uppercase tracking-[0.2em] text-coral-dark">
            Start a conversation
          </p>
          <h2 className="mt-4 text-4xl font-extrabold leading-tight text-ink sm:text-5xl lg:text-6xl">
            Tell us where you
            <br />
            <span className="text-coral-dark">dream of standing.</span>
          </h2>
          <p className="mt-7 max-w-md text-[0.98rem] leading-relaxed text-ink-soft">
            Every Paradise journey begins with a conversation. Share your dates,
            your pace and your wildest idea — our travel designers reply
            personally within a day.
          </p>

          <dl className="mt-10 space-y-5 border-t border-line pt-8 text-sm">
            <div className="flex items-center gap-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-coral/35 bg-coral/10 text-coral-dark">
                <MapPin className="h-4.5 w-4.5" />
              </span>
              <span>
                <dt className="text-[0.64rem] font-extrabold uppercase tracking-[0.18em] text-muted">Visit us</dt>
                <dd className="mt-0.5 font-semibold text-ink">{paradise.address}</dd>
              </span>
            </div>
            <div className="flex items-center gap-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-coral/35 bg-coral/10 text-coral-dark">
                <Phone className="h-4.5 w-4.5" />
              </span>
              <span>
                <dt className="text-[0.64rem] font-extrabold uppercase tracking-[0.18em] text-muted">Call or WhatsApp</dt>
                <dd className="mt-0.5">
                  <a href={paradise.phoneHref} className="font-semibold text-ink transition-colors hover:text-coral-dark">
                    {paradise.phone}
                  </a>
                </dd>
              </span>
            </div>
            <div className="flex items-center gap-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-coral/35 bg-coral/10 text-coral-dark">
                <Mail className="h-4.5 w-4.5" />
              </span>
              <span>
                <dt className="text-[0.64rem] font-extrabold uppercase tracking-[0.18em] text-muted">Write to us</dt>
                <dd className="mt-0.5">
                  <a href={`mailto:${paradise.email}`} className="font-semibold text-ink transition-colors hover:text-coral-dark">
                    {paradise.email}
                  </a>
                </dd>
              </span>
            </div>
          </dl>

          <p className="mt-8 max-w-sm rounded-2xl border border-line bg-white p-5 text-sm leading-relaxed text-ink-soft">
            Prefer to meet in person? Our Kathmandu team can arrange a private
            consultation at the office before or after your arrival.
          </p>
        </Reveal>

        {/* Enquiry form */}
        <Reveal variant="up" delay={0.1}>
          <div className="rounded-3xl bg-white p-6 shadow-xl ring-1 ring-line sm:p-9">
            <ContactForm />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
