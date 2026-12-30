"use client";

import { startTransition, useActionState, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Check, Send } from "lucide-react";
import { useExpeditions } from "@/lib/useExpeditions";
import { submitContact, type ContactState } from "@/app/actions/contact";

const STEPS = ["Your journey", "Dates & group", "Your details"];
const DESTINATIONS = ["Nepal", "Bhutan", "Tibet", "Multi-country", "Not sure yet"];
const STYLES = ["Luxury trek", "Luxury tour", "Cultural & sightseeing", "Day trip", "Something else"];
const MONTHS = [
  "Flexible", "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const DURATIONS = ["Flexible", "Up to 7 days", "8–14 days", "15–21 days", "22+ days"];
const BUDGETS = ["Prefer not to say", "Under $1,500", "$1,500–3,000", "$3,000–5,000", "$5,000+"];
const CONTACT_BY = ["Email", "WhatsApp", "Phone call"];

const initial = {
  destination: "Nepal",
  style: "Luxury trek",
  trek: "",
  month: "Flexible",
  duration: "Flexible",
  group: "2",
  budget: BUDGETS[0],
  name: "",
  email: "",
  phone: "",
  country: "",
  contactBy: "Email",
  message: "",
};
type Fields = typeof initial;

const field =
  "w-full rounded-xl border border-line bg-cream-deep px-4 py-3 text-sm text-ink outline-none transition-colors placeholder:text-muted focus:border-ink";
const label = "mb-1.5 block text-[0.66rem] font-extrabold uppercase tracking-[0.18em] text-ink-soft";

function Choices({
  legend,
  name,
  options,
  value,
  onChange,
}: {
  legend: string;
  name: string;
  options: string[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <fieldset>
      <legend className={label}>{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <label
            key={o}
            className="cursor-pointer rounded-full border border-line bg-cream-deep px-4 py-2.5 text-[0.82rem] font-semibold text-ink-soft transition-colors hover:border-coral has-checked:border-coral has-checked:bg-coral has-checked:text-white has-focus-visible:ring-2 has-focus-visible:ring-ink"
          >
            <input
              type="radio"
              name={name}
              value={o}
              checked={value === o}
              onChange={() => onChange(o)}
              className="sr-only"
            />
            {o}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/** Three-step enquiry form: journey → dates & group → contact details. */
export default function ContactForm() {
  const treks = useExpeditions().filter((e) => e.kind !== "peak");
  const [state, action, pending] = useActionState<ContactState, FormData>(submitContact, undefined);
  const [dismissed, setDismissed] = useState<ContactState>(undefined);
  const [step, setStep] = useState(0);
  const [data, setData] = useState<Fields>(initial);
  const headingRef = useRef<HTMLHeadingElement>(null);

  const last = step === STEPS.length - 1;
  const set = (key: keyof Fields) => (value: string) => setData((d) => ({ ...d, [key]: value }));
  const bind = (key: keyof Fields) => ({
    name: key,
    value: data[key],
    onChange: (e: { target: { value: string } }) => set(key)(e.target.value),
  });

  const goTo = (n: number) => {
    setStep(n);
    // Move focus to the new step, and bring its heading back if it scrolled away.
    requestAnimationFrame(() => {
      headingRef.current?.focus({ preventScroll: true });
      headingRef.current?.scrollIntoView({ block: "nearest" });
    });
  };

  if (state?.ok && state !== dismissed) {
    return (
      <div role="status" className="flex min-h-[420px] flex-col items-center justify-center text-center">
        <span className="grid h-16 w-16 place-items-center rounded-full bg-coral text-white">
          <Send className="h-6 w-6" />
        </span>
        <h3 className="display mt-6 text-3xl text-ink">
          Consider it <span className="display-accent">received.</span>
        </h3>
        <p className="mt-3 max-w-xs text-ink-soft">
          Thank you — a travel designer will reply personally, usually within a day.
        </p>
        <button
          type="button"
          onClick={() => {
            setDismissed(state);
            setData(initial);
            setStep(0);
          }}
          className="mt-8 text-[0.7rem] font-extrabold uppercase tracking-[0.18em] text-coral-dark"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        // The browser has already validated the visible step's required fields.
        e.preventDefault();
        if (!last) return goTo(step + 1);
        const body = new FormData();
        for (const [k, v] of Object.entries(data)) body.set(k, v);
        startTransition(() => action(body));
      }}
    >
      {/* Progress */}
      <ol className="grid grid-cols-3 gap-2 sm:gap-3">
        {STEPS.map((s, i) => (
          <li key={s} aria-current={i === step ? "step" : undefined}>
            <button
              type="button"
              disabled={i >= step}
              onClick={() => goTo(i)}
              className="w-full text-left enabled:cursor-pointer"
            >
              <span className="block h-1 overflow-hidden rounded-full bg-line">
                <span
                  className={`block h-full origin-left bg-coral transition-transform duration-500 ${
                    i <= step ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </span>
              <span
                className={`mt-2.5 flex items-center gap-1.5 text-[0.72rem] font-bold ${
                  i <= step ? "text-ink" : "text-muted"
                }`}
              >
                {i < step ? <Check className="h-3.5 w-3.5 text-coral-dark" /> : <span>{i + 1}.</span>}
                {s}
              </span>
            </button>
          </li>
        ))}
      </ol>

      {state?.error && (
        <div role="alert" className="mt-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
          {state.error}
        </div>
      )}

      <div key={step} className="mt-8 min-h-[22rem] space-y-6 motion-safe:[animation:step-in_.35s_ease-out]">
        <h3 ref={headingRef} tabIndex={-1} className="display scroll-mt-44 text-2xl text-ink outline-none">
          {["Where would you like to go?", "When, and with whom?", "How do we reach you?"][step]}
        </h3>

        {step === 0 && (
          <>
            <Choices legend="Destination" name="destination" options={DESTINATIONS} value={data.destination} onChange={(v) => setData((d) => ({ ...d, destination: v, trek: "" }))} />
            <Choices legend="Kind of trip" name="style" options={STYLES} value={data.style} onChange={set("style")} />
            {data.destination === "Nepal" && (
              <label className="block">
                <span className={label}>A trek in mind? (optional)</span>
                <select {...bind("trek")} className={field}>
                  <option value="">Not sure yet / tailor-made</option>
                  {treks.map((t) => (
                    <option key={t.slug} value={t.slug}>{t.name}</option>
                  ))}
                </select>
              </label>
            )}
          </>
        )}

        {step === 1 && (
          <>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className={label}>Preferred month</span>
                <select {...bind("month")} className={field}>
                  {MONTHS.map((m) => <option key={m}>{m}</option>)}
                </select>
              </label>
              <label className="block">
                <span className={label}>Travellers *</span>
                <input {...bind("group")} type="number" min={1} max={50} required className={field} />
              </label>
            </div>
            <Choices legend="Trip length" name="duration" options={DURATIONS} value={data.duration} onChange={set("duration")} />
            <Choices legend="Budget per person (USD)" name="budget" options={BUDGETS} value={data.budget} onChange={set("budget")} />
          </>
        )}

        {step === 2 && (
          <>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className={label}>Full name *</span>
                <input {...bind("name")} required maxLength={120} autoComplete="name" className={field} placeholder="Your name" />
              </label>
              <label className="block">
                <span className={label}>Email *</span>
                <input {...bind("email")} type="email" required autoComplete="email" className={field} placeholder="you@email.com" />
              </label>
              <label className="block">
                <span className={label}>Phone / WhatsApp {data.contactBy === "Email" ? "" : "*"}</span>
                <input {...bind("phone")} type="tel" required={data.contactBy !== "Email"} maxLength={40} autoComplete="tel" className={field} placeholder="+1 234 567 8900" />
              </label>
              <label className="block">
                <span className={label}>Country</span>
                <input {...bind("country")} maxLength={80} autoComplete="country-name" className={field} placeholder="Where you live" />
              </label>
            </div>
            <Choices legend="Best way to reach you" name="contactBy" options={CONTACT_BY} value={data.contactBy} onChange={set("contactBy")} />
            <label className="block">
              <span className={label}>Anything else?</span>
              <textarea {...bind("message")} rows={3} maxLength={2000} className={`${field} resize-none`} placeholder="Occasions, must-sees, dietary needs, fitness…" />
            </label>
          </>
        )}
      </div>

      <div className="mt-8 flex items-center gap-3">
        {step > 0 && (
          <button
            type="button"
            onClick={() => goTo(step - 1)}
            className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-4 text-[0.78rem] font-extrabold uppercase tracking-[0.14em] text-ink-soft transition-colors hover:border-ink hover:text-ink"
          >
            <ArrowLeft className="h-4 w-4" /> Back
          </button>
        )}
        <button
          type="submit"
          disabled={pending}
          className="group inline-flex flex-1 items-center justify-center gap-3 rounded-full bg-coral px-6 py-4 text-[0.78rem] font-extrabold uppercase tracking-[0.14em] text-white transition-colors duration-300 hover:bg-coral-dark disabled:cursor-not-allowed disabled:opacity-60"
        >
          {pending ? "Sending…" : last ? "Send enquiry" : "Continue"}
          {!pending && <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />}
        </button>
      </div>
    </form>
  );
}
