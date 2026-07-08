import type { Metadata } from "next";
import type { ComponentType } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Tent,
  Shirt,
  FileText,
  Footprints,
  HeartPulse,
  Zap,
  Info,
} from "lucide-react";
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
  ArrowIcon,
} from "@/components/ui/icons";
import { guidance, gearList, photos } from "@/lib/data";

export const metadata: Metadata = {
  title: "Trip Guidance — Paradise Adventure",
  description:
    "Everything you need before a luxury Himalayan trek — a categorised gear list, altitude and acclimatisation, visas, permits, seasons and insurance, explained in detail.",
};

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

// gearList category icon keys → lucide icons for the packing checklist.
const gearIcons: Record<string, IconType> = {
  shield: Shirt, // Clothing & layers
  route: Footprints, // Footwear
  tent: Tent, // Camping & sleeping
  flag: FileText, // Documents & money
  heart: HeartPulse, // Health & safety
  gauge: Zap, // Electronics & extras
};

const priorityStyle: Record<string, string> = {
  "Must Have": "bg-danger/10 text-danger ring-danger/20",
  Recommended: "bg-saffron/15 text-saffron ring-saffron/25",
  Optional: "bg-ink/5 text-ink-soft ring-line",
};

export default function GuidancePage() {
  return (
    <>
      <Navbar overDark />
      <main>
        {/* hero */}
        <section className="relative flex min-h-[62vh] items-end overflow-hidden bg-dark text-cream">
          <Image src={photos.khumbu} alt="The Khumbu valley in the Nepal Himalaya" fill priority sizes="100vw" className="kenburns object-cover opacity-60" />
          <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/50 to-dark/30" />
          <div className="relative mx-auto w-full max-w-[1440px] px-4 pb-14 sm:px-6 sm:pb-20">
            <Reveal variant="up">
              <p className="eyebrow eyebrow-lined text-coral-bright">
                Trip Guidance
              </p>
              <h1 className="display mt-5 max-w-3xl text-5xl text-cream sm:text-7xl">
                Arrive <span className="display-accent">prepared.</span>
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-cream/80">
                The practical side of a Paradise journey — a full gear list,
                altitude, visas, permits, seasons and insurance — explained
                properly, so you spend your energy on the mountains, not the
                admin.
              </p>
            </Reveal>
          </div>
        </section>

        {/* index + content */}
        <section className="paper py-20 sm:py-28">
          <div className="mx-auto grid max-w-[1400px] gap-12 px-5 sm:px-8 lg:grid-cols-[240px_1fr] lg:gap-16">
            {/* sticky index */}
            <aside className="hidden lg:block">
              <nav className="sticky top-28 border-l border-line">
                {guidance.map((t) => (
                  <a
                    key={t.slug}
                    href={`#${t.slug}`}
                    className="-ml-px block border-l-2 border-transparent py-2 pl-5 text-sm font-medium text-ink-soft transition-colors hover:border-coral hover:text-[#c5621a]"
                  >
                    {t.title}
                  </a>
                ))}
              </nav>
            </aside>

            {/* topics — full-width banner on top, single readable column below */}
            <div className="min-w-0">
              {guidance.map((t) => {
                const Icon = topicIcons[t.icon] ?? CompassIcon;
                const isGearList = t.slug === "gear-list";
                return (
                  <section
                    key={t.slug}
                    id={t.slug}
                    className="scroll-mt-28 border-t border-line py-14 first:border-t-0 first:pt-0"
                  >
                    <Reveal variant="up">
                      {/* full-width banner */}
                      <div className="relative aspect-[21/8] w-full overflow-hidden rounded-2xl bg-cream-deep shadow-[0_30px_60px_-40px_rgba(20,20,20,0.5)]">
                        <Image
                          src={t.image}
                          alt={t.imageAlt}
                          fill
                          sizes="(max-width: 1024px) 100vw, 1120px"
                          className="object-cover"
                        />
                        <div className="absolute inset-0 bg-linear-to-t from-ink/60 via-ink/10 to-transparent" />
                      </div>

                      {/* icon + heading on one line */}
                      <div className="mt-7 flex items-center gap-4">
                        <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-ink text-cream">
                          <Icon className="h-5 w-5" />
                        </span>
                        <h2 className="display text-3xl text-ink sm:text-4xl">{t.title}</h2>
                      </div>

                      <p className="mt-4 text-[0.95rem] font-medium text-[#c5621a]">{t.lead}</p>
                      <div className="mt-4 max-w-3xl space-y-4">
                        {t.intro.map((p) => (
                          <p key={p.slice(0, 40)} className="leading-relaxed text-ink-soft">
                            {p}
                          </p>
                        ))}
                      </div>

                      {t.points && (
                        <ul className="mt-6 grid max-w-3xl gap-3 sm:grid-cols-2">
                          {t.points.map((p) => (
                            <li key={p} className="flex items-start gap-3 text-ink">
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-coral" />
                              <span className="leading-snug">{p}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {t.tip && (
                        <div className="mt-7 flex max-w-3xl gap-3 rounded-2xl border border-line bg-cream-deep p-5">
                          <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#c5621a]" />
                          <div>
                            <p className="text-sm font-semibold text-ink">{t.tip.title}</p>
                            <p className="mt-1 text-sm leading-relaxed text-ink-soft">{t.tip.body}</p>
                          </div>
                        </div>
                      )}
                    </Reveal>

                    {/* the packing checklist lives inside the gear-list topic */}
                    {isGearList && (
                      <Reveal variant="up" delay={0.05}>
                        <div className="mt-10">
                          <h3 className="display text-2xl text-ink">The packing checklist</h3>
                          <p className="mt-2 max-w-3xl leading-relaxed text-ink-soft">
                            The full kit list, sorted into categories. Treat{" "}
                            <span className="font-semibold text-danger">Must Have</span> items as
                            non-negotiable,{" "}
                            <span className="font-semibold text-saffron">Recommended</span> as things
                            you&apos;ll be glad you brought, and{" "}
                            <span className="font-semibold text-ink">Optional</span> as nice-to-haves.
                            You can tick it off interactively on every trek&apos;s page.
                          </p>

                          <div className="mt-8 grid gap-6 md:grid-cols-2">
                            {gearList.map((cat, i) => {
                              const GearIcon = gearIcons[cat.icon] ?? Tent;
                              return (
                                <Reveal key={cat.key} variant="up" delay={(i % 2) * 0.06}>
                                  <div className="flex h-full flex-col rounded-2xl border border-line bg-cream p-6 sm:p-7">
                                    <div className="flex items-center gap-3">
                                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-coral/12 text-coral">
                                        <GearIcon className="h-5 w-5" />
                                      </span>
                                      <h4 className="display text-xl text-ink">{cat.title}</h4>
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
                                            className={`shrink-0 whitespace-nowrap rounded-full px-2.5 py-0.5 text-[0.62rem] font-semibold uppercase tracking-[0.06em] ring-1 ${
                                              priorityStyle[item.tier]
                                            }`}
                                          >
                                            {item.tier}
                                          </span>
                                        </li>
                                      ))}
                                    </ul>
                                  </div>
                                </Reveal>
                              );
                            })}
                          </div>
                        </div>
                      </Reveal>
                    )}
                  </section>
                );
              })}

              {/* guided by experts → dedicated mountaineering guide page */}
              <section className="border-t border-line py-14">
                <Reveal variant="fade">
                  <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-line bg-ink p-8 text-cream sm:flex-row sm:items-center sm:p-10">
                    <div className="flex items-start gap-5">
                      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white/10 text-cream">
                        <UsersIcon className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="display text-2xl text-cream sm:text-3xl">Climbing, not just trekking?</p>
                        <p className="mt-2 max-w-md text-cream/70">
                          Skills, training, ratios and how a guided expedition
                          actually works — it all lives on our dedicated
                          mountaineering guide.
                        </p>
                      </div>
                    </div>
                    <Link
                      href="/mountaineering/guide"
                      className="group inline-flex shrink-0 items-center gap-3 rounded-full bg-coral px-8 py-4 text-sm font-semibold uppercase tracking-[0.16em] text-ink transition-colors hover:bg-coral-dark"
                    >
                      Mountaineering guide
                      <ArrowIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                  </div>
                </Reveal>
              </section>

              {/* CTA */}
              <div className="mt-4 flex flex-col items-start justify-between gap-6 rounded-2xl border border-line bg-cream-deep p-8 sm:flex-row sm:items-center sm:p-10">
                <div>
                  <p className="display text-2xl text-ink sm:text-3xl">Still have questions?</p>
                  <p className="mt-2 max-w-md text-ink-soft">
                    We&apos;ll talk you through gear, fitness, permits and
                    altitude before you commit to anything.
                  </p>
                </div>
                <Link
                  href="/#contact"
                  className="inline-flex shrink-0 items-center gap-3 rounded-full bg-coral px-8 py-4 text-sm font-semibold uppercase tracking-[0.16em] text-ink transition-colors hover:bg-coral-dark"
                >
                  Get in touch
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
