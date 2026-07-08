"use client";

import { useActionState, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { ArrowIcon, CheckIcon } from "@/components/ui/icons";
import { useExpeditions } from "@/lib/useExpeditions";
import { submitPrivateRequest, type RequestState } from "@/app/actions/request";

const ACCOMMODATION = ["Basic teahouse", "Comfort lodges", "Luxury", "Tents / camping", "I'll self-book"];

export default function PersonalizeTrip() {
  const expeditions = useExpeditions();
  const treks = expeditions.filter((e) => e.kind !== "peak");
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  // local UI state for the non-action-bound controls
  const [persons, setPersons] = useState(2);
  const [destination, setDestination] = useState(""); // holds the chosen trek slug ("" = surprise me)
  const [accommodation, setAccommodation] = useState("Comfort lodges");

  const [state, formAction, pending] = useActionState<RequestState, FormData>(submitPrivateRequest, undefined);

  useEffect(() => setMounted(true), []);
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  const close = () => setOpen(false);

  const field =
    "w-full rounded-xl border border-line bg-cream-deep px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-coral";
  const label = "mb-1.5 block text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-muted";

  const selectedTrek = treks.find((t) => t.slug === destination);
  // The private-request action builds its own email; we compose a rich message
  // from the tailor-made preferences so nothing is lost.
  const composedMessage = [
    `Personalise-a-trip request via the site.`,
    `Destination: ${selectedTrek ? selectedTrek.name : "Not sure yet — open to suggestions"}`,
    `Accommodation preference: ${accommodation}`,
  ].join("\n");

  const modal = (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-ink/75 backdrop-blur-sm" onClick={close} />
          <div className="relative z-10 max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-cream p-6 shadow-[0_50px_100px_-30px_rgba(0,0,0,0.7)] sm:p-8">
            <button
              type="button"
              onClick={close}
              aria-label="Close"
              className="absolute right-5 top-5 grid h-9 w-9 place-items-center rounded-full text-ink transition-colors hover:bg-cream-deep"
            >
              <span className="text-2xl leading-none">&times;</span>
            </button>

            {state?.ok ? (
              <div className="py-8 text-center">
                <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-alpine text-white">
                  <CheckIcon className="h-7 w-7" />
                </span>
                <h2 className="display mt-5 text-3xl text-ink">We&apos;re on it.</h2>
                <p className="mx-auto mt-3 max-w-sm leading-relaxed text-ink-soft">
                  Your request has been sent to our team and we&apos;ll reply personally with a tailored plan. Check your inbox for a confirmation.
                </p>
                <button
                  type="button"
                  onClick={close}
                  className="mt-7 rounded-full bg-ink px-7 py-3 text-sm font-semibold uppercase tracking-[0.14em] text-cream transition-colors hover:bg-coral hover:text-ink"
                >
                  Done
                </button>
              </div>
            ) : (
              <>
                <p className="eyebrow mb-2 text-[#c5621a]">Tailor-made</p>
                <h2 className="display text-3xl text-ink sm:text-4xl">Personalise your trip</h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                  Tell us a little about your dream trip and we&apos;ll shape an
                  itinerary around you.
                </p>

                <form action={formAction} className="mt-6 space-y-4">
                  {/* fields the action reads */}
                  <input type="hidden" name="slug" value={destination} />
                  <input type="hidden" name="groupSize" value={persons} />
                  <input type="hidden" name="message" value={composedMessage} />
                  <input type="hidden" name="agree" value="on" />

                  {state?.error && (
                    <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
                      {state.error}
                    </div>
                  )}

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className={label}>Your name *</label>
                      <input name="name" required className={field} placeholder="Jane Doe" />
                    </div>
                    <div>
                      <label className={label}>Email address *</label>
                      <input name="email" type="email" required className={field} placeholder="you@email.com" />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className={label}>Phone / WhatsApp</label>
                      <input name="phone" className={field} placeholder="+1 234 567 8900" />
                    </div>
                    <div>
                      <label className={label}>Preferred date</label>
                      <input type="date" name="preferredDate" className={field} />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className={label}>Number of travellers</label>
                      <div className="flex items-center justify-between rounded-xl border border-line bg-cream-deep px-2 py-1.5">
                        <button type="button" onClick={() => setPersons((p) => Math.max(1, p - 1))} className="grid h-9 w-9 place-items-center rounded-lg text-xl text-ink hover:bg-cream">−</button>
                        <span className="text-sm font-semibold text-ink">{persons} {persons === 1 ? "person" : "people"}</span>
                        <button type="button" onClick={() => setPersons((p) => Math.min(20, p + 1))} className="grid h-9 w-9 place-items-center rounded-lg text-xl text-ink hover:bg-cream">+</button>
                      </div>
                    </div>
                    <div>
                      <label className={label}>Budget per person (USD)</label>
                      <input name="budgetUSD" type="number" min={0} className={field} placeholder="e.g. 1500" />
                    </div>
                  </div>

                  <div>
                    <label className={label}>Where do you want to go?</label>
                    <select className={field} value={destination} onChange={(e) => setDestination(e.target.value)}>
                      <option value="">Not sure yet — surprise me</option>
                      {treks.map((t) => (
                        <option key={t.slug} value={t.slug}>{t.name}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className={label}>Accommodation preference</label>
                    <div className="flex flex-wrap gap-2">
                      {ACCOMMODATION.map((a) => (
                        <button
                          type="button"
                          key={a}
                          onClick={() => setAccommodation(a)}
                          className={`rounded-full border px-4 py-2 text-[0.78rem] font-medium transition-colors ${
                            accommodation === a
                              ? "border-coral bg-coral text-ink"
                              : "border-line bg-cream-deep text-ink-soft hover:border-coral"
                          }`}
                        >
                          {a}
                        </button>
                      ))}
                    </div>
                  </div>

                  <p className="text-[0.72rem] leading-relaxed text-muted">
                    By sending this you agree to our{" "}
                    <Link href="/legal/terms" target="_blank" className="font-semibold text-[#c5621a] hover:underline">Terms</Link>{" "}
                    and{" "}
                    <Link href="/legal/privacy" target="_blank" className="font-semibold text-[#c5621a] hover:underline">Privacy Policy</Link>.
                  </p>

                  <button
                    type="submit"
                    disabled={pending}
                    className="group mt-2 flex w-full items-center justify-center gap-3 rounded-full bg-coral px-8 py-4 text-sm font-semibold uppercase tracking-[0.14em] text-ink transition-colors hover:bg-coral-dark disabled:opacity-60"
                  >
                    {pending ? "Sending…" : "Send my request"}
                    {!pending && <ArrowIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
  );

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="border-b-2 border-coral pb-0.5 text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-[#c5621a] transition-colors hover:text-cream"
      >
        <span className="hidden sm:inline">Personalise your trip</span>
        <span className="sm:hidden">Plan a trip</span>
      </button>
      {open && mounted ? createPortal(modal, document.body) : null}
    </>
  );
}
