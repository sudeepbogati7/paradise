"use client";

import { useActionState, useState } from "react";
import { ArrowRight, ChevronDown, Mail, MapPin, Phone, Send } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { paradise } from "@/lib/paradise";
import { useExpeditions } from "@/lib/useExpeditions";
import { submitContact, type ContactState } from "@/app/actions/contact";

const MONTHS = ["Flexible", "March", "April", "May", "September", "October", "November"];

const field =
  "w-full rounded-xl border border-line bg-cream-deep px-4 py-3 text-sm text-ink outline-none transition-colors placeholder:text-muted focus:border-ink";

const label =
  "mb-1.5 block text-[0.66rem] font-extrabold uppercase tracking-[0.18em] text-ink-soft";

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
            {sent ? (
              <div className="flex min-h-[420px] flex-col items-center justify-center text-center">
                <span className="grid h-16 w-16 place-items-center rounded-full bg-coral text-white">
                  <Send className="h-6 w-6" />
                </span>
                <h3 className="display mt-6 text-3xl text-ink">
                  Consider it <span className="display-accent">received.</span>
                </h3>
                <p className="mt-3 max-w-xs text-ink-soft">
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
                    <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                  </div>
                </label>

                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className={label}>Preferred month</span>
                    <div className="relative">
                      <select name="month" defaultValue="Flexible" className={`${field} appearance-none pr-10 [&>option]:text-ink`}>
                        {MONTHS.map((m) => <option key={m}>{m}</option>)}
                      </select>
                      <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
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
