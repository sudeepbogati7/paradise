"use client";

import { useState } from "react";
import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import {
  MountainIcon,
  PeakIcon,
  ShieldIcon,
  CompassIcon,
  GaugeIcon,
  HeartIcon,
  MapPinIcon,
  CheckIcon,
  ArrowIcon,
  ChevronDown,
} from "@/components/ui/icons";

/* ------------------------------------------------------------------ *
 *  1 · Choosing the right peak — clickable category tabs
 * ------------------------------------------------------------------ */

type PeakRow = { name: string; altitude: string; note: string };
type PeakTier = {
  key: string;
  label: string;
  headline: string;
  blurb: string;
  spec: { label: string; value: string }[];
  peaks: PeakRow[];
};

const peakTiers: PeakTier[] = [
  {
    key: "trekking",
    label: "Trekking Peaks",
    headline: "Your first Himalayan summit",
    blurb:
      "Nepal's designated trekking peaks are the genuine entry point to high-altitude climbing — reached on foot, with a short technical crux you learn on the glacier.",
    spec: [
      { label: "Altitude", value: "5,500 – 6,500 m" },
      { label: "Trip length", value: "14 – 18 days" },
      { label: "Experience", value: "Fit trekkers, no prior climbing" },
      { label: "Technical grade", value: "PD – PD+" },
      { label: "Success rate", value: "High with our acclimatisation profile" },
    ],
    peaks: [
      { name: "Island Peak", altitude: "6,189 m", note: "Fixed-rope headwall & a corniced summit ridge" },
      { name: "Mera Peak", altitude: "6,476 m", note: "Highest trekking peak — a long non-technical snow plod" },
      { name: "Lobuche East", altitude: "6,119 m", note: "A sharper, more alpine feel above the Khumbu glacier" },
      { name: "Chulu Far East", altitude: "6,059 m", note: "A friendly first 6,000er on the Annapurna Circuit" },
      { name: "Pisang Peak", altitude: "6,091 m", note: "A shapely snow-and-rock pyramid above Manang" },
    ],
  },
  {
    key: "entry-6000",
    label: "6,000 m · Entry-Level",
    headline: "Genuine alpinism, coached from scratch",
    blurb:
      "The 6,000 m band is where you learn to move as a climber — crampon technique, jumar and belay on fixed lines, self-arrest and crevasse basics — on real glaciated ground.",
    spec: [
      { label: "Altitude", value: "6,000 – 6,500 m" },
      { label: "Trip length", value: "15 – 18 days" },
      { label: "Experience", value: "Strong hillwalker; skills taught on trip" },
      { label: "Technical grade", value: "PD+ · fixed ropes" },
      { label: "Skills day", value: "Full glacier session before summit push" },
    ],
    peaks: [
      { name: "Island Peak", altitude: "6,189 m", note: "The classic first alpine summit" },
      { name: "Lobuche East", altitude: "6,119 m", note: "Mixed snow & rock to an airy top" },
      { name: "Mera Peak", altitude: "6,476 m", note: "Altitude & endurance over technicality" },
      { name: "Ama Dablam", altitude: "6,812 m", note: "The Matterhorn of the Himalaya — genuinely technical, for experienced climbers" },
    ],
  },
  {
    key: "inter-7000",
    label: "7,000 m · Intermediate",
    headline: "The full expedition experience",
    blurb:
      "Full expedition set-up — multiple high camps, load carries, fixed-rope teams and weeks on the mountain. The friendliest 7,000ers are where serious mountaineers earn their altitude and their expedition craft.",
    spec: [
      { label: "Altitude", value: "7,000 – 7,250 m" },
      { label: "Trip length", value: "27 – 30 days" },
      { label: "Experience", value: "Prior 6,000 m climb strongly advised" },
      { label: "Technical grade", value: "PD+ – AD" },
      { label: "Support", value: "High-altitude sherpas & fixed lines" },
    ],
    peaks: [
      { name: "Himlung Himal", altitude: "7,126 m", note: "One of the most achievable first 7,000ers" },
      { name: "Putha Hiunchuli", altitude: "7,246 m", note: "Quiet, scenic peak on the edge of Dolpo" },
      { name: "Baruntse", altitude: "7,162 m", note: "A committing expedition ringed by 8,000ers" },
      { name: "Pumori", altitude: "7,161 m", note: "Everest's elegant neighbour, straight above Base Camp" },
      { name: "Tilicho Peak", altitude: "7,134 m", note: "A remote Annapurna 7,000er above the famous lake" },
    ],
  },
];

function PeakSelector() {
  const [active, setActive] = useState(peakTiers[0].key);
  const tier = peakTiers.find((t) => t.key === active)!;
  return (
    <div className="mt-8 grid gap-6 lg:grid-cols-[300px_1fr] lg:gap-8">
      {/* tab rail */}
      <div className="flex flex-col gap-2">
        {peakTiers.map((t) => {
          const on = t.key === active;
          return (
            <button
              key={t.key}
              type="button"
              onClick={() => setActive(t.key)}
              aria-pressed={on}
              className={`group flex items-center justify-between gap-3 rounded-xl border px-5 py-4 text-left transition-colors ${
                on
                  ? "border-coral bg-coral/10 text-ink"
                  : "border-line bg-cream text-ink-soft hover:border-coral/50 hover:text-ink"
              }`}
            >
              <span className="flex items-center gap-3">
                <PeakIcon className={`h-5 w-5 shrink-0 ${on ? "text-[#c5621a]" : "text-muted"}`} />
                <span className="text-sm font-semibold">{t.label}</span>
              </span>
              <ArrowIcon
                className={`h-4 w-4 shrink-0 transition-transform ${
                  on ? "translate-x-0 text-[#c5621a]" : "-translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                }`}
              />
            </button>
          );
        })}
      </div>

      {/* detail panel */}
      <div className="rounded-2xl border border-line bg-cream p-6 sm:p-8">
        <p className="eyebrow text-[#c5621a]">{tier.label}</p>
        <h3 className="display mt-2 text-2xl text-ink sm:text-3xl">{tier.headline}</h3>
        <p className="mt-3 max-w-2xl leading-relaxed text-ink-soft">{tier.blurb}</p>

        <div className="mt-6 grid gap-x-8 gap-y-3 border-t border-line pt-6 sm:grid-cols-2">
          {tier.spec.map((s) => (
            <div key={s.label} className="flex items-baseline justify-between gap-4 border-b border-line/60 pb-2">
              <span className="text-[0.72rem] font-semibold uppercase tracking-[0.1em] text-muted">{s.label}</span>
              <span className="text-right text-sm font-medium text-ink">{s.value}</span>
            </div>
          ))}
        </div>

        <p className="mt-7 text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-muted">Peaks in this band</p>
        <ul className="mt-3 space-y-2">
          {tier.peaks.map((p) => (
            <li key={p.name} className="flex flex-wrap items-center gap-x-4 gap-y-0.5 rounded-lg bg-cream-deep px-4 py-3">
              <span className="display w-36 shrink-0 text-base text-ink">{p.name}</span>
              <span className="w-20 shrink-0 text-sm font-semibold text-[#c5621a]">{p.altitude}</span>
              <span className="min-w-0 flex-1 text-sm leading-snug text-ink-soft">{p.note}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ *
 *  2 · 12-month planning timeline — expandable cards
 * ------------------------------------------------------------------ */

type Milestone = {
  window: string;
  title: string;
  summary: string;
  points: string[];
};

const timeline: Milestone[] = [
  {
    window: "12 – 10 months out",
    title: "Goal setting & research",
    summary: "Choose the objective honestly and build the plan around it.",
    points: [
      "Match the peak to your real experience, not the most famous name",
      "Research seasons, permit rules and success rates for your objective",
      "Talk it through with us — we'll tell you if it's the right rung",
      "Lock the trip dates so the whole plan has a fixed target",
    ],
  },
  {
    window: "10 – 8 months out",
    title: "Booking & permits",
    summary: "Secure your place and start the paperwork that takes time.",
    points: [
      "Confirm the expedition and pay the deposit to reserve your spot",
      "We begin climbing permits, park fees and restricted-area paperwork",
      "Arrange high-altitude insurance covering helicopter evacuation",
      "Book international flights while fares are still reasonable",
    ],
  },
  {
    window: "8 – 4 months out",
    title: "Physical preparation",
    summary: "The longest phase — build the aerobic engine that carries you up.",
    points: [
      "Long back-to-back hill days with a loaded pack, every week",
      "Structured strength work for legs, core and shoulders",
      "Weekend overnights to test kit and time on your feet",
      "Book any altitude or hypoxic training you plan to do",
    ],
  },
  {
    window: "4 – 2 months out",
    title: "Gear & logistics",
    summary: "Dial in the kit list so nothing is a surprise on the mountain.",
    points: [
      "Buy or plan to hire boots, crampons, axe, harness and down layers",
      "Break in your mountaineering boots on real hill days",
      "Confirm the objective-specific kit list with us line by line",
      "Arrange any Kathmandu hire — we'll help and check the fit",
    ],
  },
  {
    window: "2 – 1 months out",
    title: "Final preparation",
    summary: "Sharpen, don't strain — the work is done, protect it now.",
    points: [
      "Taper training volume while keeping intensity ticking over",
      "Full medical and dental check-up, top up any medication",
      "Pack and weigh your duffel against the airline and porter limits",
      "Rest, sleep well and arrive at the airport genuinely fresh",
    ],
  },
  {
    window: "Arrival week",
    title: "Kathmandu & briefing",
    summary: "The last checks before the mountain takes over the schedule.",
    points: [
      "Full team briefing, route plan and emergency procedures",
      "Final gear check and any last hire fittings in the city",
      "Meet your guides and the wider expedition crew",
      "Fly or drive to the trailhead — the climb begins",
    ],
  },
];

function Timeline() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="mt-10 space-y-3">
      {timeline.map((m, i) => {
        const isOpen = open === i;
        return (
          <Reveal key={m.title} variant="up" delay={(i % 3) * 0.05}>
            <div
              className={`overflow-hidden rounded-2xl border transition-colors ${
                isOpen ? "border-coral bg-cream" : "border-line bg-cream hover:border-coral/50"
              }`}
            >
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                className="flex w-full items-center gap-5 px-6 py-5 text-left"
              >
                <span
                  className={`grid h-11 w-11 shrink-0 place-items-center rounded-full text-sm font-bold transition-colors ${
                    isOpen ? "bg-coral text-ink" : "bg-ink/5 text-ink-soft"
                  }`}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-[#c5621a]">
                    {m.window}
                  </span>
                  <span className="display block text-lg text-ink sm:text-xl">{m.title}</span>
                  {!isOpen && <span className="mt-0.5 block text-sm text-ink-soft">{m.summary}</span>}
                </span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-muted transition-transform duration-300 ${isOpen ? "rotate-180 text-[#c5621a]" : ""}`}
                />
              </button>
              <div
                className={`grid transition-all duration-300 ease-out ${
                  isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <ul className="grid gap-3 px-6 pb-6 pl-[4.75rem] sm:grid-cols-2">
                    {m.points.map((p) => (
                      <li key={p} className="flex items-start gap-3 text-sm leading-snug text-ink">
                        <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#c5621a]" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------------ *
 *  3 · Physical preparation — clickable training phases
 * ------------------------------------------------------------------ */

type Phase = {
  key: string;
  label: string;
  weeks: string;
  focus: string;
  detail: string[];
};

const phases: Phase[] = [
  {
    key: "foundation",
    label: "Foundation",
    weeks: "Weeks 1 – 8",
    focus: "Build the aerobic base",
    detail: [
      "Long, easy-paced hill walks — time on feet over speed",
      "Three to four sessions a week, keep the effort conversational",
      "Introduce a light pack and build the load gradually",
      "Establish the habit — consistency now pays off later",
    ],
  },
  {
    key: "build",
    label: "Build",
    weeks: "Weeks 9 – 16",
    focus: "Add load and vertical",
    detail: [
      "Back-to-back hill days so legs learn to recover overnight",
      "Progressive pack weight toward your expedition load",
      "Add leg and core strength work twice a week",
      "Start weekend overnights to test kit and endurance",
    ],
  },
  {
    key: "peak",
    label: "Peak",
    weeks: "Weeks 17 – 22",
    focus: "Your hardest, most specific work",
    detail: [
      "Your biggest days — long ascents with a full pack",
      "Any altitude or hypoxic training happens here",
      "Practise with the actual boots and kit you'll climb in",
      "Simulate summit-day starts — early, cold, in the dark",
    ],
  },
  {
    key: "taper",
    label: "Taper",
    weeks: "Final 2 – 3 weeks",
    focus: "Recover and arrive fresh",
    detail: [
      "Cut training volume sharply, keep a little intensity",
      "Prioritise sleep, nutrition and full recovery",
      "Light movement only — no new stimulus, nothing risky",
      "Arrive at the mountain rested, not run down",
    ],
  },
];

function TrainingPhases() {
  const [active, setActive] = useState(phases[0].key);
  const phase = phases.find((p) => p.key === active)!;
  return (
    <div className="mt-8">
      <div className="flex flex-wrap gap-2">
        {phases.map((p) => {
          const on = p.key === active;
          return (
            <button
              key={p.key}
              type="button"
              onClick={() => setActive(p.key)}
              aria-pressed={on}
              className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition-colors ${
                on
                  ? "border-ink bg-ink text-cream"
                  : "border-line bg-cream text-ink-soft hover:border-ink/40 hover:text-ink"
              }`}
            >
              {p.label}
            </button>
          );
        })}
      </div>
      <div className="mt-6 rounded-2xl border border-line bg-cream p-6 sm:p-8">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="display text-2xl text-ink">{phase.focus}</h3>
          <span className="text-sm font-semibold text-[#c5621a]">{phase.weeks}</span>
        </div>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          {phase.detail.map((d) => (
            <li key={d} className="flex items-start gap-3 text-sm leading-snug text-ink">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-coral" />
              {d}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ *
 *  Static card grids (Training principles · Acclimatisation)
 * ------------------------------------------------------------------ */

const principles = [
  { title: "Aerobic priority", body: "Long, low-intensity endurance is the single biggest lever for high-altitude days. Build the engine first." },
  { title: "Specificity", body: "Train the way you'll climb: loaded packs, real hills, long durations — not just gym cardio." },
  { title: "Consistency over intensity", body: "Steady, repeatable weeks beat occasional heroic sessions that leave you injured or exhausted." },
  { title: "Altitude simulation", body: "Where you can, spend time high or use hypoxic training to blunt the shock of thin air." },
  { title: "Strength foundation", body: "Strong legs, core and shoulders protect you under load and on long descents." },
  { title: "Mental conditioning", body: "Comfort with discomfort. Long days rehearse the patience a summit push demands." },
];

const acclimatisation = [
  { title: "The 3,000 m rule", body: "Above 3,000 m, gain no more than 300–500 m of sleeping altitude per day, and never push through worsening symptoms." },
  { title: "Climb high, sleep low", body: "Carry loads or day-walk to a higher point, then drop back down to sleep — the classic way to trigger adaptation safely." },
  { title: "Rest-day protocol", body: "Built-in rest days aren't wasted time; they're when your blood and breathing actually catch up with the altitude." },
  { title: "AMS recognition", body: "Headache, nausea, poor sleep and appetite loss are early acute mountain sickness. We watch for them and act early, not late." },
  { title: "Hydration", body: "Thin, dry air strips water fast. Four to five litres a day keeps blood thinner and altitude symptoms lower." },
  { title: "Medication", body: "Acetazolamide can help some climbers acclimatise; we brief you on its use and carry a full altitude-medicine kit." },
];

/* ------------------------------------------------------------------ *
 *  What we handle — 4 cards
 * ------------------------------------------------------------------ */

const handled = [
  {
    icon: ShieldIcon,
    title: "Permits & compliance",
    points: ["Climbing & peak permits", "National-park and restricted-area fees", "Liaison officer & garbage deposit", "TIMS and local government paperwork"],
  },
  {
    icon: MapPinIcon,
    title: "Logistics & transport",
    points: ["Airport pick-up & Kathmandu stay", "Domestic flights & road transfers", "Porters, yaks and crew to base camp", "All base-camp catering & camps"],
  },
  {
    icon: CompassIcon,
    title: "Technical operations",
    points: ["Route-fixing & fixed-rope teams", "High-altitude climbing sherpas", "Group climbing hardware", "High-camp stocking & load carries"],
  },
  {
    icon: HeartIcon,
    title: "Safety & medical",
    points: ["Wilderness first-aid trained guides", "Pulse oximeter & medical kit", "Emergency oxygen where appropriate", "Rehearsed evacuation & rescue plan"],
  },
];

/* ------------------------------------------------------------------ *
 *  FAQ accordion
 * ------------------------------------------------------------------ */

const guideFaqs = [
  {
    q: "Do I need previous mountaineering experience to climb with you?",
    a: "No. Our 6,000 m trekking peaks are designed as genuine first summits — we teach crampon work, rope skills and self-arrest on the approach and run a hands-on glacier session before your summit push. What you do need is a solid aerobic base and the willingness to train for it.",
  },
  {
    q: "What insurance do I need for a Himalayan expedition?",
    a: "High-altitude travel and rescue insurance that explicitly covers helicopter evacuation at your objective's maximum altitude is mandatory. We'll tell you the exact altitude to insure to and can point you to providers other climbers have used.",
  },
  {
    q: "How long does it take to get a climbing permit?",
    a: "Trekking-peak permits are quick — days to a couple of weeks. Expedition-peak and restricted-area permits take longer and are why we start the paperwork months ahead. Once you've booked and paid your deposit, the permit process is entirely on us.",
  },
  {
    q: "Can I rent equipment in Kathmandu?",
    a: "Yes. Quality boots, crampons, ice axes and down suits can all be hired in Kathmandu, and we'll help you arrange it and check the fit before you leave the city — sensible if you don't want to buy specialist kit for a one-off climb.",
  },
  {
    q: "How fit do I need to be for a climbing expedition?",
    a: "Fit enough to enjoy long, back-to-back hill days with a loaded pack. Arriving genuinely fit means you can absorb the climbing skills rather than just grit through the day — so we send a tailored, week-by-week training plan the moment you book.",
  },
  {
    q: "What is the refund / cancellation policy?",
    a: "Deposits secure your place and cover permit and logistics work that begins immediately. Full terms are on our Booking & Cancellation page; talk to us about your specific dates and we'll walk you through it before you commit.",
  },
  {
    q: "Does Paradise Adventure provide pre-expedition briefings?",
    a: "Always. There's a full team briefing in Kathmandu covering the route, the daily plan, weather strategy and emergency procedures, plus a final gear check and time to meet your guides and the wider crew before you head to the trailhead.",
  },
];

function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="mt-8 divide-y divide-line overflow-hidden rounded-2xl border border-line bg-cream">
      {guideFaqs.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={f.q}>
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              className="flex w-full items-center gap-4 px-6 py-5 text-left"
            >
              <span className="min-w-0 flex-1 text-[0.98rem] font-semibold text-ink">{f.q}</span>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-muted transition-transform duration-300 ${isOpen ? "rotate-180 text-[#c5621a]" : ""}`}
              />
            </button>
            <div
              className={`grid transition-all duration-300 ease-out ${
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p className="px-6 pb-5 text-[0.95rem] leading-relaxed text-ink-soft">{f.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------------ *
 *  Section header helper
 * ------------------------------------------------------------------ */

function SectionHead({
  eyebrow,
  title,
  lead,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
}) {
  return (
    <Reveal variant="up">
      <p className="eyebrow mb-4 inline-flex items-center gap-2">
        <MountainIcon className="h-4 w-4 text-[#c5621a]" /> {eyebrow}
      </p>
      <h2 className="display text-3xl text-ink sm:text-4xl">{title}</h2>
      {lead && <p className="mt-3 max-w-2xl leading-relaxed text-ink-soft">{lead}</p>}
    </Reveal>
  );
}

/* ------------------------------------------------------------------ *
 *  Exported body
 * ------------------------------------------------------------------ */

export default function MountaineeringGuide() {
  return (
    <>
      {/* 1 · Choosing the right peak */}
      <section className="paper py-16 sm:py-24">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <SectionHead
            eyebrow="Choose your objective"
            title="Choosing the right peak"
            lead="The single most important decision you'll make. Pick the band that matches where you are now — tap through to see the peaks, the specs and what each one asks of you."
          />
          <PeakSelector />
        </div>
      </section>

      {/* 2 · 12-month planning timeline */}
      <section className="bg-cream-deep py-16 sm:py-24">
        <div className="mx-auto max-w-[1000px] px-5 sm:px-8">
          <SectionHead
            eyebrow="Countdown to the mountain"
            title="12-month planning timeline"
            lead="A Himalayan expedition rewards patience. Tap any stage to see exactly what happens — and what we handle for you — from first idea to trailhead."
          />
          <Timeline />
        </div>
      </section>

      {/* 3 · Physical preparation */}
      <section className="paper py-16 sm:py-24">
        <div className="mx-auto max-w-[1100px] px-5 sm:px-8">
          <SectionHead
            eyebrow="Get ready to climb"
            title="Physical preparation"
            lead="High-altitude climbing is won in the months before you fly. Tap a training phase to see the focus — then read the principles that hold it all together."
          />
          <TrainingPhases />

          <div className="mt-12">
            <h3 className="display text-2xl text-ink">Core training principles for high altitude</h3>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {principles.map((p, i) => (
                <Reveal key={p.title} variant="up" delay={(i % 3) * 0.05}>
                  <div className="flex h-full flex-col rounded-2xl border border-line bg-cream p-6">
                    <span className="text-[0.72rem] font-bold uppercase tracking-[0.14em] text-[#c5621a]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <p className="display mt-2 text-lg text-ink">{p.title}</p>
                    <p className="mt-2 text-sm leading-relaxed text-ink-soft">{p.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4 · Acclimatisation science */}
      <section className="bg-ink py-16 text-cream sm:py-24">
        <div className="mx-auto max-w-[1100px] px-5 sm:px-8">
          <Reveal variant="up">
            <p className="eyebrow mb-4 inline-flex items-center gap-2 text-cream/70">
              <GaugeIcon className="h-4 w-4 text-[#c5621a]" /> The science of going high
            </p>
            <h2 className="display text-3xl sm:text-4xl">Acclimatisation science</h2>
            <p className="mt-3 max-w-2xl leading-relaxed text-cream/75">
              Understanding what happens to your body above 3,000 m is what keeps a
              summit push safe — and it's why our itineraries look the way they do.
            </p>
          </Reveal>

          {/* what happens panel */}
          <Reveal variant="up" delay={0.05}>
            <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.04] p-6 sm:p-8">
              <p className="display text-xl text-cream sm:text-2xl">What happens to your body above 3,000 m</p>
              <div className="mt-5 grid gap-x-8 gap-y-4 sm:grid-cols-2">
                {[
                  ["Less oxygen per breath", "Air pressure drops, so every breath delivers less oxygen to your blood and muscles."],
                  ["Faster breathing & heart rate", "Your body works harder at rest just to move the same oxygen around."],
                  ["More red blood cells", "Given time, your body makes more oxygen-carrying cells — the core of acclimatisation."],
                  ["Disrupted sleep & appetite", "Broken sleep and a lost appetite are normal high-altitude signs to manage, not ignore."],
                ].map(([t, b]) => (
                  <div key={t} className="flex gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-coral" />
                    <div>
                      <p className="text-sm font-semibold text-cream">{t}</p>
                      <p className="mt-1 text-sm leading-relaxed text-cream/70">{b}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* rule cards */}
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {acclimatisation.map((a, i) => (
              <Reveal key={a.title} variant="up" delay={(i % 3) * 0.05}>
                <div className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.04] p-6">
                  <span className="text-[0.72rem] font-bold uppercase tracking-[0.14em] text-[#a8cc35]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="display mt-2 text-lg text-cream">{a.title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-cream/70">{a.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5 · What we handle */}
      <section className="paper py-16 sm:py-24">
        <div className="mx-auto max-w-[1100px] px-5 sm:px-8">
          <SectionHead
            eyebrow="Leave the logistics to us"
            title="What Paradise Adventure handles"
            lead="Everything below runs in the background so you can spend your energy on the climb, not the paperwork behind it."
          />
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {handled.map((h, i) => {
              const Icon = h.icon;
              return (
                <Reveal key={h.title} variant="up" delay={(i % 2) * 0.06}>
                  <div className="flex h-full flex-col rounded-2xl border border-line bg-cream p-6 sm:p-7">
                    <div className="flex items-center gap-3">
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-coral/12 text-[#c5621a]">
                        <Icon className="h-5 w-5" />
                      </span>
                      <h3 className="display text-xl text-ink">{h.title}</h3>
                    </div>
                    <ul className="mt-5 grid gap-2.5 border-t border-line pt-5">
                      {h.points.map((p) => (
                        <li key={p} className="flex items-start gap-3 text-sm leading-snug text-ink">
                          <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#c5621a]" />
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6 · FAQ */}
      <section className="bg-cream-deep py-16 sm:py-24">
        <div className="mx-auto max-w-[900px] px-5 sm:px-8">
          <SectionHead eyebrow="Before you ask" title="Frequently asked questions" />
          <Faq />
        </div>
      </section>

      {/* CTA */}
      <section className="bg-ink py-20 text-cream sm:py-24">
        <div className="mx-auto flex max-w-[1100px] flex-col items-start justify-between gap-6 px-5 sm:px-8 lg:flex-row lg:items-center">
          <div>
            <p className="display text-3xl sm:text-4xl">Start planning your expedition</p>
            <p className="mt-2 max-w-md text-cream/70">
              Tell us your objective and experience — we&apos;ll build the climb
              and the support around you.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/mountaineering"
              className="group inline-flex items-center gap-3 rounded-full border border-white/25 px-8 py-4 text-sm font-semibold uppercase tracking-[0.16em] text-cream transition-colors hover:bg-white/10"
            >
              Browse the peaks
              <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/#contact"
              className="group inline-flex items-center gap-3 rounded-full bg-coral px-8 py-4 text-sm font-semibold uppercase tracking-[0.16em] text-ink transition-colors hover:bg-coral-dark"
            >
              Talk to us
              <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
