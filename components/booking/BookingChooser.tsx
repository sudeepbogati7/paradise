"use client";

import { useActionState, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession } from "next-auth/react";
import { CalendarCheck2, PencilLine, Check, X, Send, CreditCard, Mail, LogIn, Lock } from "lucide-react";
import { submitPrivateRequest, type RequestState } from "@/app/actions/request";

type Trip = {
  slug: string;
  name: string;
  image: string;
  days: string;
  region: string;
  price: string;
  kind?: "trek" | "peak";
};

const field =
  "w-full rounded-xl border border-line bg-cream-deep px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-coral";
const label = "mb-1.5 block text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-muted";

export default function BookingChooser({
  trip,
  className,
  label: triggerLabel = "Book now",
  privateOnly = false,
  noun: nounProp,
}: {
  trip: Trip;
  className?: string;
  label?: React.ReactNode;
  /** skip the fixed-itinerary/pay path and go straight to the enquiry form
   *  (used for bespoke tours that aren't in the fixed-price booking DB) */
  privateOnly?: boolean;
  /** override the noun used in copy (e.g. "journey", "tour") */
  noun?: string;
}) {
  const { status } = useSession();
  const isAuthed = status === "authenticated";
  const pathname = usePathname();
  const loginHref = `/login?callbackUrl=${encodeURIComponent(pathname || "/")}`;

  const [open, setOpen] = useState(false);
  const [view, setView] = useState<"choose" | "private">(privateOnly ? "private" : "choose");
  const [mounted, setMounted] = useState(false);
  const bookHref = `/book/${trip.slug}`;
  const noun = nounProp ?? (trip.kind === "peak" ? "peak" : "trek");

  const [state, action, pending] = useActionState<RequestState, FormData>(submitPrivateRequest, undefined);

  // Portals need the DOM; only render after mount (avoids SSR mismatch).
  useEffect(() => setMounted(true), []);
  // Lock body scroll while the modal is open.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  const openChooser = () => {
    setView(privateOnly ? "private" : "choose");
    setOpen(true);
  };
  const close = () => setOpen(false);

  const modal = (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-ink/70 backdrop-blur-sm" onClick={close} />
          <div className="relative z-10 max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-3xl bg-cream p-6 shadow-[0_50px_100px_-30px_rgba(0,0,0,0.7)] sm:p-8">
            <button
              type="button"
              onClick={close}
              aria-label="Close"
              className="absolute right-5 top-5 grid h-9 w-9 place-items-center rounded-full bg-cream-deep text-ink transition-colors hover:bg-line"
            >
              <X className="h-4 w-4" />
            </button>

            {/* ---- LOGIN GATE — must be signed in to book or enquire ---- */}
            {!isAuthed ? (
              <div className="py-6 text-center">
                <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-coral/15 text-coral">
                  <Lock className="h-6 w-6" />
                </span>
                <h2 className="display mt-5 text-3xl text-ink">Sign in to continue</h2>
                <p className="mx-auto mt-2 max-w-sm leading-relaxed text-ink-soft">
                  Create a free account or log in to book <span className="font-semibold text-ink">{trip.name}</span> or send a private request. It keeps your bookings, dates and preferences in one place.
                </p>

                {/* trip context */}
                <div className="mx-auto mt-6 flex max-w-sm items-center gap-4 rounded-2xl border border-line bg-cream-deep p-4 text-left">
                  <div className="relative h-16 w-20 shrink-0 overflow-hidden rounded-xl bg-cream">
                    <Image src={trip.image} alt={trip.name} fill sizes="80px" className="object-cover" />
                  </div>
                  <div>
                    <p className="display text-lg text-ink">{trip.name}</p>
                    <p className="text-sm text-muted">{trip.days} · {trip.region}</p>
                  </div>
                </div>

                <div className="mt-7 flex flex-col-reverse items-center justify-center gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={close}
                    className="rounded-full border border-line px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.14em] text-ink-soft transition-colors hover:border-ink hover:text-ink"
                  >
                    Cancel
                  </button>
                  <Link
                    href={loginHref}
                    className="inline-flex items-center justify-center gap-2.5 rounded-full bg-coral px-8 py-3.5 text-sm font-semibold uppercase tracking-[0.14em] text-ink transition-colors hover:bg-coral-dark"
                  >
                    <LogIn className="h-4 w-4" /> Log in to continue
                  </Link>
                </div>
                <p className="mt-4 text-sm text-muted">
                  New here?{" "}
                  <Link href={`/register?callbackUrl=${encodeURIComponent(pathname || "/")}`} className="font-semibold text-[#c5621a] hover:underline">
                    Create an account
                  </Link>
                </p>
              </div>
            ) : (
            <>
            {/* ---- CHOOSE ---- */}
            {view === "choose" && (
              <>
                <h2 className="display text-3xl text-ink">Choose your journey</h2>
                <p className="mt-1 text-ink-soft">How would you like to experience {trip.name}?</p>

                <div className="mt-6 grid gap-5 md:grid-cols-2">
                  {/* fixed itinerary */}
                  <div className="flex flex-col rounded-2xl border-2 border-coral bg-cream p-6">
                    <span className="grid h-12 w-12 place-items-center rounded-xl bg-coral/15 text-coral">
                      <CalendarCheck2 className="h-6 w-6" />
                    </span>
                    <h3 className="display mt-4 text-2xl text-ink">Fixed itinerary</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                      Follow our expertly crafted day-by-day itinerary. Best price guaranteed with everything planned for you.
                    </p>
                    <ul className="mt-4 space-y-2.5 text-sm text-ink">
                      {["Pre-planned route", "Best price guarantee", "Instant confirmation", "Secure Stripe payment"].map((f) => (
                        <li key={f} className="flex items-center gap-2.5">
                          <Check className="h-4 w-4 shrink-0 text-alpine" /> {f}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-5 border-t border-line pt-4">
                      <p className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-muted">
                        {trip.price} <span className="font-normal normal-case tracking-normal text-muted">/ person</span>
                      </p>
                    </div>
                    <Link
                      href={bookHref}
                      className="group mt-4 inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-coral px-6 py-3.5 text-[0.74rem] font-semibold uppercase tracking-[0.14em] text-ink transition-colors hover:bg-coral-dark"
                    >
                      <CreditCard className="h-4 w-4" /> Book &amp; pay now
                    </Link>
                  </div>

                  {/* private trek */}
                  <div className="flex flex-col rounded-2xl border border-line bg-cream p-6">
                    <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#c5621a]/12 text-[#c5621a]">
                      <PencilLine className="h-6 w-6" />
                    </span>
                    <h3 className="display mt-4 text-2xl text-ink">Private {noun}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                      Tell us your preferences and we&apos;ll craft a personalised experience just for you.
                    </p>
                    <ul className="mt-4 space-y-2.5 text-sm text-ink">
                      {["Personalised route", "Flexible dates", "Custom group size", "Expert consultation"].map((f) => (
                        <li key={f} className="flex items-center gap-2.5">
                          <Check className="h-4 w-4 shrink-0 text-[#c5621a]" /> {f}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-5 border-t border-line pt-4">
                      <p className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-muted">
                        Price <span className="display text-lg normal-case tracking-normal text-ink">On request</span>
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setView("private")}
                      className="mt-4 inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-[#c5621a]/30 bg-[#c5621a]/10 px-6 py-3.5 text-[0.74rem] font-semibold uppercase tracking-[0.14em] text-[#c5621a] transition-colors hover:bg-[#c5621a]/15"
                    >
                      <Mail className="h-4 w-4" /> Request private {noun}
                    </button>
                  </div>
                </div>
              </>
            )}

            {/* ---- PRIVATE REQUEST FORM ---- */}
            {view === "private" && (
              <>
                <h2 className="display text-3xl text-ink">Private {noun} request</h2>
                <p className="mt-1 text-ink-soft">Tell us your dream {noun} and we&apos;ll make it happen.</p>

                {/* trip context */}
                <div className="mt-5 flex items-center gap-4 rounded-2xl border border-line bg-cream-deep p-4">
                  <div className="relative h-16 w-20 shrink-0 overflow-hidden rounded-xl bg-cream">
                    <Image src={trip.image} alt={trip.name} fill sizes="80px" className="object-cover" />
                  </div>
                  <div>
                    <p className="display text-lg text-ink">{trip.name}</p>
                    <p className="text-sm text-muted">{trip.days} · {trip.region}</p>
                  </div>
                </div>

                {state?.ok ? (
                  <div className="py-8 text-center">
                    <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-alpine text-white">
                      <Check className="h-7 w-7" />
                    </span>
                    <h3 className="display mt-5 text-2xl text-ink">Request sent!</h3>
                    <p className="mx-auto mt-2 max-w-sm leading-relaxed text-ink-soft">
                      Thanks — our team will be in touch shortly to shape an itinerary around you. Check your inbox for a confirmation.
                    </p>
                    <button
                      type="button"
                      onClick={close}
                      className="mt-6 rounded-full bg-ink px-7 py-3 text-sm font-semibold uppercase tracking-[0.14em] text-cream transition-colors hover:bg-coral hover:text-ink"
                    >
                      Done
                    </button>
                  </div>
                ) : (
                  <form action={action} className="mt-5 space-y-4">
                    <input type="hidden" name="slug" value={trip.slug} />
                    {state?.error && (
                      <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">{state.error}</div>
                    )}

                    <div className="grid gap-4 sm:grid-cols-2">
                      <label className="block">
                        <span className={label}>Full name *</span>
                        <input name="name" required className={field} placeholder="Your name" />
                      </label>
                      <label className="block">
                        <span className={label}>Email address *</span>
                        <input name="email" type="email" required className={field} placeholder="you@email.com" />
                      </label>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <label className="block">
                        <span className={label}>Phone / WhatsApp</span>
                        <input name="phone" className={field} placeholder="+1 234 567 8900" />
                      </label>
                      <label className="block">
                        <span className={label}>Preferred start date</span>
                        <input name="preferredDate" type="date" className={field} />
                      </label>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <label className="block">
                        <span className={label}>Group size</span>
                        <input name="groupSize" type="number" min={1} max={50} defaultValue={1} className={field} />
                      </label>
                      <label className="block">
                        <span className={label}>Budget per person (USD)</span>
                        <input name="budgetUSD" type="number" min={0} className={field} placeholder="e.g. 1500" />
                      </label>
                    </div>

                    <label className="block">
                      <span className={label}>Customization requests *</span>
                      <textarea
                        name="message"
                        required
                        rows={4}
                        className={`${field} resize-none`}
                        placeholder="Describe any changes you'd like: extra acclimatization days, different route, specific accommodation…"
                      />
                    </label>

                    <label className="flex items-start gap-3 text-sm text-ink-soft">
                      <input type="checkbox" name="agree" required className="mt-0.5 h-4 w-4 accent-coral" />
                      <span>
                        I have read and agree to the{" "}
                        <Link href="/legal/terms" target="_blank" className="font-semibold text-[#c5621a] hover:underline">Terms &amp; Conditions</Link>{" "}
                        and{" "}
                        <Link href="/legal/booking-cancellation" target="_blank" className="font-semibold text-[#c5621a] hover:underline">Refund Policy</Link>.
                      </span>
                    </label>

                    <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row">
                      <button
                        type="button"
                        onClick={() => (privateOnly ? close() : setView("choose"))}
                        className="rounded-full border border-line px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.14em] text-ink-soft transition-colors hover:border-ink hover:text-ink sm:w-auto"
                      >
                        {privateOnly ? "Cancel" : "Back"}
                      </button>
                      <button
                        type="submit"
                        disabled={pending}
                        className="group inline-flex flex-1 items-center justify-center gap-2.5 rounded-full bg-coral px-8 py-3.5 text-sm font-semibold uppercase tracking-[0.14em] text-ink transition-colors hover:bg-coral-dark disabled:opacity-60"
                      >
                        <Send className="h-4 w-4" /> {pending ? "Sending…" : "Send request"}
                      </button>
                    </div>
                  </form>
                )}
              </>
            )}
            </>
            )}
          </div>
        </div>
  );

  return (
    <>
      <button type="button" onClick={openChooser} className={className}>
        {triggerLabel}
      </button>
      {open && mounted ? createPortal(modal, document.body) : null}
    </>
  );
}
