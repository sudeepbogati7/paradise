"use client";

import { useState } from "react";
import { ArrowRight, Check, Mail, User } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { newsletter } from "@/lib/paradise";

/**
 * "Subscribe & Get 10% Off" band — a compact, minimal-height strip above the
 * footer: headline + offer on the left, inline name/email form on the right.
 */
export default function NewsletterBand() {
  const [sent, setSent] = useState(false);

  return (
    <section className="border-t border-line bg-cream-deep">
      <div className="mx-auto grid max-w-[1440px] items-center gap-6 px-4 py-9 sm:px-6 lg:grid-cols-[1fr_1.35fr] lg:gap-14">
        <Reveal variant="up">
          <h2 className="display text-2xl text-ink sm:text-3xl">
            {newsletter.titlePlain}
            <span className="display-accent">{newsletter.titleAccent}</span>
          </h2>
          <p className="mt-1.5 max-w-md text-[0.82rem] leading-relaxed text-muted">
            {newsletter.blurb}
          </p>
        </Reveal>

        <Reveal variant="up" delay={0.1}>
          {sent ? (
            <div className="flex items-center gap-4 rounded-xl border border-line bg-white p-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-coral text-white">
                <Check className="h-5 w-5" />
              </span>
              <p className="text-ink">
                <span className="font-bold">Welcome to Paradise.</span> Your 10%
                welcome offer is on its way to your inbox.
              </p>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="flex flex-col gap-3 md:flex-row"
            >
              <label className="relative w-full">
                <User className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                <input
                  required
                  type="text"
                  name="name"
                  placeholder="Full Name"
                  className="w-full rounded-lg border border-line bg-white px-11 py-3 text-sm text-ink outline-none transition-colors placeholder:text-muted focus:border-coral"
                />
              </label>
              <label className="relative w-full">
                <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                <input
                  required
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  className="w-full rounded-lg border border-line bg-white px-11 py-3 text-sm text-ink outline-none transition-colors placeholder:text-muted focus:border-coral"
                />
              </label>
              <button
                type="submit"
                className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-coral px-8 py-3 text-[0.72rem] font-extrabold uppercase tracking-[0.18em] text-white shadow-[0_10px_28px_var(--orange-glow)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-coral-dark"
              >
                Subscribe
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
