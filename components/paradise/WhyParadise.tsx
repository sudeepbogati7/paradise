import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { whyReasons, whyParadiseIntro, type WhyReason } from "@/lib/paradise";
import {
  ExpertsIllo,
  GuaranteedIllo,
  ResponsibleIllo,
  SafetyIllo,
  ServiceIllo,
  ValueIllo,
} from "./why-illustrations";

const illos: Record<WhyReason["illo"], (p: { className?: string }) => React.ReactElement> = {
  experts: ExpertsIllo,
  safety: SafetyIllo,
  value: ValueIllo,
  service: ServiceIllo,
  responsible: ResponsibleIllo,
  guaranteed: GuaranteedIllo,
};

/** A single reason — icon, title and a short blurb, always visible. No card. */
function Reason({ reason }: { reason: WhyReason }) {
  const Illo = illos[reason.illo];
  return (
    <div className="flex flex-col items-center text-center">
      <span className="text-coral-dark">
        <Illo className="h-14 w-14" />
      </span>
      <h3 className="display mt-5 text-2xl text-ink">{reason.title}</h3>
      <p className="mt-3 max-w-sm text-[0.92rem] leading-relaxed text-ink-soft">
        {reason.detail[0]}
      </p>
    </div>
  );
}

/**
 * Why Paradise — a clean, card-less reasons grid: an SVG icon, title and a
 * short blurb per promise, shown by default. "Find out More" opens the full
 * /why-paradise page.
 */
export default function WhyParadise() {
  return (
    <section id="why-us" className="border-y border-line bg-cream-deep py-24 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <h2 className="display text-4xl text-ink sm:text-5xl">
            Why <span className="display-accent">Paradise?</span>
          </h2>
          <p className="mt-5 text-[0.95rem] leading-relaxed text-ink-soft">{whyParadiseIntro}</p>
        </div>

        <div className="grid items-start gap-x-10 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
          {whyReasons.map((r, i) => (
            <Reveal key={r.key} variant="up" delay={Math.min((i % 3) * 0.08, 0.24)}>
              <Reason reason={r} />
            </Reveal>
          ))}
        </div>

        <div className="mt-16 flex justify-center">
          <Link
            href="/why-paradise"
            className="group inline-flex items-center gap-2.5 rounded-full bg-ink px-8 py-4 text-[0.72rem] font-extrabold uppercase tracking-[0.2em] text-cream transition-all duration-300 hover:bg-coral"
          >
            Find out More
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
