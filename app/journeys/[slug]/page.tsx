import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Clock } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Reveal from "@/components/ui/Reveal";
import CompareProvider from "@/components/compare/CompareProvider";
import CompareButton from "@/components/compare/CompareButton";
import { getAllTreks } from "@/lib/expeditions";
import { tours } from "@/lib/tours";
import { journeyCategories, getJourneyCategory } from "@/lib/paradise";
import { trekToCompareItem, type CompareItem } from "@/lib/compare";

type Card = {
  name: string;
  meta: string;
  href: string;
  image: string;
  blurb: string;
  compare: CompareItem;
};

export function generateStaticParams() {
  return journeyCategories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cat = getJourneyCategory(slug);
  if (!cat) return { title: "Journeys — Paradise Adventure" };
  return { title: `${cat.title} — Paradise Adventure`, description: cat.intro };
}

export default async function JourneyCategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cat = getJourneyCategory(slug);
  if (!cat) notFound();

  // Build the trip cards from the category's declared source.
  let cards: Card[] = [];
  if (cat.source.kind === "treks") {
    const treks = await getAllTreks();
    cards = treks.map((t) => ({
      name: t.name,
      meta: `${t.days} · ${t.altitude}`,
      href: `/treks/${t.slug}`,
      image: t.image,
      blurb: t.tagline,
      compare: trekToCompareItem(t),
    }));
  } else if (cat.source.kind === "tours") {
    const slugs = cat.source.slugs;
    cards = tours
      .filter((t) => slugs.includes(t.slug))
      .map((t) => ({
        name: t.name,
        meta: t.meta.duration,
        href: `/tours/${t.slug}`,
        image: t.gallery?.[0]?.src ?? cat.image,
        blurb: t.lead,
        compare: {
          id: `tour:${t.slug}`,
          name: t.name,
          href: `/tours/${t.slug}`,
          image: t.gallery?.[0]?.src ?? cat.image,
          category: cat.title,
          duration: t.meta.duration,
          difficulty: t.meta.style,
          bestSeason: t.meta.bestTime,
          summary: t.lead,
          features: t.highlights.map((highlight) => highlight.text).slice(0, 8),
        },
      }));
  } else {
    cards = cat.source.items.map((item) => ({
      ...item,
      compare: {
        id: `${cat.slug}:${item.name}`,
        name: item.name,
        href: item.href,
        image: item.image,
        category: cat.title,
        duration: item.meta,
        summary: item.blurb,
        features: [
          "Private guide and flexible daily pacing",
          "All local logistics arranged",
          "Tailor-made extensions available",
        ],
      },
    }));
  }

  return (
    <>
      <Navbar overDark />
      <main>
        {/* Hero */}
        <section className="relative isolate flex min-h-[52vh] items-end overflow-hidden bg-dark pt-20 text-cream">
          <Image
            src={cat.image}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/55 to-dark/40" />
          <div className="relative mx-auto w-full max-w-[1440px] px-4 pb-14 sm:px-6 sm:pb-20">
            <p className="eyebrow eyebrow-lined text-coral-bright">Journeys</p>
            <h1 className="display mt-5 text-5xl text-cream sm:text-7xl">{cat.title}</h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-cream/80">{cat.intro}</p>
          </div>
        </section>

        {/* Trip grid */}
        <CompareProvider label="journeys">
        <section className="bg-cream py-16 sm:py-24">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
            <Reveal variant="up">
              <p className="text-[0.82rem] font-semibold text-muted">
                <span className="font-extrabold text-ink">{cards.length}</span>{" "}
                {cards.length === 1 ? "journey" : "journeys"} in this collection
              </p>
            </Reveal>

            {cards.length ? (
              <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {cards.map((c, i) => (
                  <Reveal key={`${c.name}-${i}`} variant="up" delay={Math.min(i * 0.05, 0.3)}>
                    <div className="relative h-full">
                    <Link
                      href={c.href}
                      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white transition-all duration-400 hover:-translate-y-1.5 hover:border-coral/40 hover:shadow-[0_24px_54px_rgba(10,10,10,0.1)]"
                    >
                      <div className="relative h-56 overflow-hidden">
                        <Image
                          src={c.image}
                          alt={c.name}
                          fill
                          sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 90vw"
                          className="object-cover transition-transform duration-[1.1s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.08]"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-dark/55 to-transparent" />
                        <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-cream/95 px-3 py-1 text-[0.62rem] font-extrabold uppercase tracking-[0.14em] text-ink shadow">
                          <Clock className="h-3 w-3 text-coral" /> {c.meta}
                        </span>
                      </div>
                      <div className="flex flex-1 flex-col p-5">
                        <h2 className="display text-xl leading-snug text-ink transition-colors duration-300 group-hover:text-coral-dark">
                          {c.name}
                        </h2>
                        <p className="mt-2 line-clamp-2 flex-1 text-[0.86rem] italic leading-relaxed text-ink-soft">
                          {c.blurb}
                        </p>
                        <span className="mt-4 inline-flex items-center gap-1.5 border-t border-line pt-4 text-[0.7rem] font-extrabold uppercase tracking-[0.16em] text-coral-dark">
                          View journey
                          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                      </div>
                    </Link>
                    <CompareButton item={c.compare} className="absolute right-3 top-3 z-10" />
                    </div>
                  </Reveal>
                ))}
              </div>
            ) : (
              <p className="mt-8 rounded-2xl border border-line bg-white p-12 text-center text-ink-soft">
                Journeys in this collection are being finalised — {" "}
                <Link href="/contact" className="font-semibold text-coral-dark underline">
                  talk to us
                </Link>{" "}
                to plan one now.
              </p>
            )}
          </div>
        </section>
        </CompareProvider>
      </main>
      <Footer />
    </>
  );
}
