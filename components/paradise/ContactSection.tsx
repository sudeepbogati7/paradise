"use client";

import { useActionState, useState } from "react";
import Image from "next/image";
import { ArrowRight, ChevronDown, Mail, MapPin, Phone, Send } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { photos } from "@/lib/data";
import { paradise } from "@/lib/paradise";
import { useExpeditions } from "@/lib/useExpeditions";
import { submitContact, type ContactState } from "@/app/actions/contact";

const MONTHS = ["Flexible", "March", "April", "May", "September", "October", "November"];

const field =
  "w-full rounded-xl border border-white/12 bg-white/[0.05] px-4 py-3 text-sm text-cream outline-none transition-colors placeholder:text-cream/35 focus:border-coral";

const label =
  "mb-1.5 block text-[0.66rem] font-extrabold uppercase tracking-[0.18em] text-cream/50";

/**
 * Contact — the concierge band: pitch + direct lines on the left,
 * enquiry form (server action) on the right, over a faded ridge photo.
 */
export default function ContactSection() {
  const treks = useExpeditions().filter((e) => e.kind !== "peak");
  const [state, action, pending] = useActionState<ContactState, FormData>(submitContact, undefined);
  // "sent" is derived from the action result; `dismissed` lets the user send
  // another enquiry without an effect (avoids set-state-in-effect).
  const [dismissed, setDismissed] = useState(false);
  const sent = Boolean(state?.ok) && !dismissed;

  return (
    <section id="contact" className="relative overflow-hidden bg-dark py-24 text-cream sm:py-32">
      <Image
        src={photos.demali}
        alt=""
        fill
        sizes="100vw"
        className="object-cover opacity-[0.12] grayscale"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-dark via-dark/85 to-dark" />

      <div className="relative z-10 mx-auto grid max-w-[1440px] gap-14 px-4 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        {/* Pitch + direct lines */}
        <Reveal variant="up">
          <h2 className="display mt-5 text-4xl sm:text-5xl lg:text-6xl">
            Tell us where you
            <br />
            <span className="display-accent">dream of standing.</span>
          </h2>
          <p className="mt-7 max-w-md text-[0.98rem] leading-relaxed text-cream/70">
            Every Paradise journey begins with a conversation. Share your dates,
            your pace and your wildest idea — our travel designers reply
            personally within a day.
          </p>

          <dl className="mt-10 space-y-5 border-t border-white/10 pt-8 text-sm">
            <div className="flex items-center gap-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-coral/40 text-coral-bright">
                <MapPin className="h-4.5 w-4.5" />
              </span>
              <span>
                <dt className="text-[0.64rem] font-extrabold uppercase tracking-[0.18em] text-cream/40">Visit us</dt>
                <dd className="mt-0.5 text-cream/85">{paradise.address}</dd>
              </span>
            </div>
            <div className="flex items-center gap-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-coral/40 text-coral-bright">
                <Phone className="h-4.5 w-4.5" />
              </span>
              <span>
                <dt className="text-[0.64rem] font-extrabold uppercase tracking-[0.18em] text-cream/40">Call or WhatsApp</dt>
                <dd className="mt-0.5">
                  <a href={paradise.phoneHref} className="text-cream/85 transition-colors hover:text-coral-bright">
                    {paradise.phone}
                  </a>
                </dd>
              </span>
            </div>
            <div className="flex items-center gap-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-coral/40 text-coral-bright">
                <Mail className="h-4.5 w-4.5" />
              </span>
              <span>
                <dt className="text-[0.64rem] font-extrabold uppercase tracking-[0.18em] text-cream/40">Write to us</dt>
                <dd className="mt-0.5">
                  <a href={`mailto:${paradise.email}`} className="text-cream/85 transition-colors hover:text-coral-bright">
                    {paradise.email}
                  </a>
                </dd>
              </span>
            </div>
          </dl>

          {/* Location map */}
          <a
            href={paradise.mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="group mt-8 block overflow-hidden rounded-2xl border border-white/10"
          >
            <span className="relative block h-40 w-full">
              <Image
                src={photos.nepal}
                alt="Our base in Kathmandu, Nepal"
                fill
                sizes="(min-width:1024px) 40vw, 100vw"
                className="object-cover opacity-70 grayscale transition-all duration-500 group-hover:opacity-90 group-hover:grayscale-0"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-dark/80 to-transparent" />
              <span className="absolute bottom-3 left-4 inline-flex items-center gap-2 text-[0.72rem] font-bold text-cream">
                <MapPin className="h-4 w-4 text-coral-bright" />
                Kathmandu, Nepal — open the map
              </span>
            </span>
          </a>
        </Reveal>

        {/* Enquiry form */}
        <Reveal variant="up" delay={0.1}>
          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm sm:p-9">
            {sent ? (
              <div className="flex min-h-[420px] flex-col items-center justify-center text-center">
                <span className="grid h-16 w-16 place-items-center rounded-full bg-coral text-white">
                  <Send className="h-6 w-6" />
                </span>
                <h3 className="display mt-6 text-3xl text-cream">
                  Consider it <span className="display-accent">received.</span>
                </h3>
                <p className="mt-3 max-w-xs text-cream/65">
                  Thank you — a travel designer will reply personally, usually
                  within a day.
                </p>
                <button
                  onClick={() => setDismissed(true)}
                  className="mt-8 text-[0.7rem] font-extrabold uppercase tracking-[0.18em] text-coral-bright"
                >
                  Send another enquiry
                </button>
              </div>
            ) : (
              <form action={action} className="space-y-4">
                {state?.error && (
                  <div className="rounded-xl border border-red-400/40 bg-red-500/10 px-4 py-3 text-sm font-medium text-red-200">
                    {state.error}
                  </div>
                )}
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className={label}>Name</span>
                    <input name="name" required className={field} placeholder="Your name" autoComplete="name" />
                  </label>
                  <label className="block">
                    <span className={label}>Email</span>
                    <input name="email" required type="email" className={field} placeholder="you@email.com" autoComplete="email" />
                  </label>
                </div>

                <label className="block">
                  <span className={label}>Journey</span>
                  <div className="relative">
                    <select name="trek" defaultValue="" className={`${field} appearance-none pr-10 [&>option]:text-ink`}>
                      <option value="">Not sure yet / tailor-made</option>
                      {treks.map((t) => (
                        <option key={t.slug} value={t.slug}>{t.name}</option>
                      ))}
                      <option value="tours">A tour or private journey</option>
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-cream/40" />
                  </div>
                </label>

                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className={label}>Preferred month</span>
                    <div className="relative">
                      <select name="month" defaultValue="Flexible" className={`${field} appearance-none pr-10 [&>option]:text-ink`}>
                        {MONTHS.map((m) => <option key={m}>{m}</option>)}
                      </select>
                      <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-cream/40" />
                    </div>
                  </label>
                  <label className="block">
                    <span className={label}>Group size</span>
                    <input name="group" type="number" min={1} max={16} defaultValue={2} className={field} />
                  </label>
                </div>

                <label className="block">
                  <span className={label}>Your dream, in a few lines</span>
                  <textarea
                    name="message"
                    rows={4}
                    className={`${field} resize-none`}
                    placeholder="Dates, occasions, must-sees — anything that helps us design it right."
                  />
                </label>

                <button
                  type="submit"
                  disabled={pending}
                  className="group mt-2 inline-flex w-full items-center justify-center gap-3 rounded-full bg-coral px-8 py-4 text-[0.78rem] font-extrabold uppercase tracking-[0.18em] text-white shadow-[0_14px_36px_var(--orange-glow)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-coral-dark disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {pending ? "Sending…" : "Start the conversation"}
                  {!pending && (
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  )}
                </button>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
