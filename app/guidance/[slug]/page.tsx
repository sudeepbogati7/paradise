import type { Metadata } from "next";
import type { ComponentType } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Info, Tent, Shirt, FileText, Footprints, HeartPulse, Zap } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Reveal from "@/components/ui/Reveal";
import {
  ShieldIcon,
  GaugeIcon,
  UsersIcon,
  MapPinIcon,
  FlagIcon,
  CompassIcon,
  HeartIcon,
} from "@/components/ui/icons";
import { guidance, gearList } from "@/lib/data";

type IconType = ComponentType<{ className?: string }>;

const topicIcons: Record<string, IconType> = {
  shield: ShieldIcon,
  gauge: GaugeIcon,
  users: UsersIcon,
  mappin: MapPinIcon,
  flag: FlagIcon,
  compass: CompassIcon,
  heart: HeartIcon,
};

const gearIcons: Record<string, IconType> = {
  shield: Shirt,
  route: Footprints,
  tent: Tent,
  flag: FileText,
  heart: HeartPulse,
  gauge: Zap,
};

const priorityStyle: Record<string, string> = {
  "Must Have": "bg-danger/10 text-danger ring-danger/20",
  Recommended: "bg-saffron/15 text-saffron ring-saffron/25",
  Optional: "bg-ink/5 text-ink-soft ring-line",
};

export function generateStaticParams() {
  return guidance.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const topic = guidance.find((t) => t.slug === slug);
  if (!topic) return { title: "Guidance — Paradise Adventure" };
  return {
    title: `${topic.title} — Trip Guidance | Paradise Adventure`,
    description: topic.lead,
  };
}

export default async function GuidanceTopicPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const topic = guidance.find((t) => t.slug === slug);
  if (!topic) notFound();

  const Icon = topicIcons[topic.icon] ?? CompassIcon;
  const isGearList = topic.slug === "gear-list";
  const idx = guidance.findIndex((t) => t.slug === slug);
  const next = guidance[(idx + 1) % guidance.length];

  return (
    <>
      <Navbar overDark />
      <main>
        {/* Hero banner */}
        <section className="relative isolate flex min-h-[52vh] items-end overflow-hidden bg-dark pt-20 text-cream">
          <Image
            src={topic.image}
            alt={topic.imageAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/55 to-dark/40" />
          <div className="relative mx-auto w-full max-w-[1000px] px-4 pb-12 sm:px-6 sm:pb-16">
            <Link
              href="/guidance"
              className="inline-flex items-center gap-2 text-[0.72rem] font-extrabold uppercase tracking-[0.18em] text-cream/70 transition-colors hover:text-coral-bright"
            >
              <ArrowLeft className="h-4 w-4" /> All guidance
            </Link>
            <div className="mt-5 flex items-center gap-4">
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-coral text-white">
                <Icon className="h-6 w-6" />
              </span>
              <h1 className="display text-4xl text-cream sm:text-6xl">{topic.title}</h1>
            </div>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-cream/80">
              {topic.lead}
            </p>
          </div>
        </section>

        {/* Body */}
        <section className="bg-cream py-16 sm:py-20">
          <div className="mx-auto max-w-[820px] px-4 sm:px-6">
            <div className="space-y-5">
              {topic.intro.map((p) => (
                <Reveal key={p.slice(0, 40)} variant="up" y={26}>
                  <p className="text-[1rem] leading-[1.85] text-ink-soft">{p}</p>
                </Reveal>
              ))}
            </div>

            {topic.points && (
              <Reveal variant="up">
                <ul className="mt-9 grid gap-3 rounded-2xl border border-line bg-white p-6 sm:grid-cols-2 sm:p-7">
                  {topic.points.map((p) => (
                    <li key={p} className="flex items-start gap-3 text-ink">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-coral" />
                      <span className="text-[0.92rem] leading-snug">{p}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            )}

            {topic.tip && (
              <Reveal variant="up">
                <div className="mt-6 flex gap-3 rounded-2xl border border-coral/25 bg-coral/[0.06] p-5">
                  <Info className="mt-0.5 h-5 w-5 shrink-0 text-coral-dark" />
                  <div>
                    <p className="text-sm font-bold text-ink">{topic.tip.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-ink-soft">{topic.tip.body}</p>
                  </div>
                </div>
              </Reveal>
            )}

            {/* Gear checklist (gear-list topic only) */}
            {isGearList && (
              <Reveal variant="up">
                <div className="mt-12">
                  <h2 className="display text-2xl text-ink sm:text-3xl">The packing checklist</h2>
                  <p className="mt-2 leading-relaxed text-ink-soft">
                    The full kit list, sorted into categories. Treat{" "}
                    <span className="font-semibold text-danger">Must Have</span> as
                    non-negotiable,{" "}
                    <span className="font-semibold text-saffron">Recommended</span> as
                    things you&apos;ll be glad you brought, and{" "}
                    <span className="font-semibold text-ink">Optional</span> as nice-to-haves.
                  </p>
                  <div className="mt-8 grid gap-6 md:grid-cols-2">
                    {gearList.map((cat) => {
                      const GearIcon = gearIcons[cat.icon] ?? Tent;
                      return (
                        <div key={cat.key} className="flex h-full flex-col rounded-2xl border border-line bg-white p-6">
                          <div className="flex items-center gap-3">
                            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-coral/12 text-coral">
                              <GearIcon className="h-5 w-5" />
                            </span>
                            <h3 className="display text-xl text-ink">{cat.title}</h3>
                          </div>
                          <ul className="mt-5 space-y-3 border-t border-line pt-5">
                            {cat.items.map((item) => (
                              <li key={item.name} className="flex items-start justify-between gap-3">
                                <span className="min-w-0">
                                  <span className="block text-[0.92rem] font-medium leading-snug text-ink">
                                    {item.name}
                                  </span>
                                  {item.note && (
                                    <span className="mt-0.5 flex items-start gap-1.5 text-[0.8rem] leading-snug text-muted">
                                      <Info className="mt-0.5 h-3 w-3 shrink-0" />
                                      {item.note}
                                    </span>
                                  )}
                                </span>
                                <span
                                  className={`shrink-0 whitespace-nowrap rounded-full px-2.5 py-0.5 text-[0.62rem] font-semibold uppercase tracking-[0.06em] ring-1 ${priorityStyle[item.tier]}`}
                                >
                                  {item.tier}
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </Reveal>
            )}

            {/* Next topic + CTA */}
            <div className="mt-14 flex flex-col gap-4 border-t border-line pt-10 sm:flex-row sm:items-center sm:justify-between">
              <Link
                href={`/guidance/${next.slug}`}
                className="group inline-flex items-center gap-2 text-[0.78rem] font-extrabold uppercase tracking-[0.16em] text-ink transition-colors hover:text-coral-dark"
              >
                Next: {next.title}
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-coral px-7 py-3.5 text-[0.72rem] font-extrabold uppercase tracking-[0.16em] text-white transition-colors hover:bg-coral-dark"
              >
                Ask us anything
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
