import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Reveal from "@/components/ui/Reveal";
import { ShieldIcon, ArrowIcon } from "@/components/ui/icons";
import { legalDocs, getLegalDoc } from "@/lib/legal";

export function generateStaticParams() {
  return legalDocs.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const doc = getLegalDoc(slug);
  if (!doc) return { title: "Legal — Paradise Adventure" };
  return { title: `${doc.title} — Paradise Adventure`, description: doc.summary };
}

const dateFmt = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
});

export default async function LegalPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const doc = getLegalDoc(slug);
  if (!doc) notFound();

  return (
    <>
      <Navbar subpage />
      <main className="pt-20">
        {/* header */}
        <section className="paper py-16 sm:py-24">
          <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
            <Reveal variant="up">
              <p className="eyebrow mb-5 inline-flex items-center gap-2">
                <ShieldIcon className="h-4 w-4 text-[#c5621a]" /> {doc.eyebrow}
              </p>
              <h1 className="display text-5xl text-ink sm:text-7xl lg:text-8xl">
                {doc.title}
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">
                {doc.summary}
              </p>
              <p className="mt-4 text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-muted">
                Last updated {dateFmt.format(new Date(doc.updated))}
              </p>
            </Reveal>
          </div>
        </section>

        {/* index + content */}
        <section className="paper pb-24 sm:pb-32">
          <div className="mx-auto grid max-w-[1400px] gap-12 px-5 sm:px-8 lg:grid-cols-[260px_1fr] lg:gap-16">
            {/* sticky index */}
            <aside className="hidden lg:block">
              <nav className="sticky top-28 border-l border-line">
                {doc.sections.map((s) => (
                  <a
                    key={s.id}
                    href={`#${s.id}`}
                    className="-ml-px block border-l-2 border-transparent py-2 pl-5 text-sm font-medium text-ink-soft transition-colors hover:border-coral hover:text-[#c5621a]"
                  >
                    {s.heading}
                  </a>
                ))}
              </nav>
            </aside>

            {/* document body */}
            <article className="max-w-3xl">
              {doc.sections.map((s) => (
                <section
                  key={s.id}
                  id={s.id}
                  className="scroll-mt-28 border-t border-line py-9 first:border-t-0 first:pt-0"
                >
                  <Reveal variant="up">
                    <h2 className="display text-2xl text-ink sm:text-3xl">{s.heading}</h2>
                    <div className="mt-5 space-y-4">
                      {s.blocks.map((b, i) =>
                        b.type === "p" ? (
                          <p key={i} className="leading-relaxed text-ink-soft">
                            {b.text}
                          </p>
                        ) : (
                          <ul key={i} className="space-y-3">
                            {b.items.map((item) => (
                              <li key={item} className="flex items-start gap-3 text-ink-soft">
                                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-coral" />
                                <span className="leading-relaxed">{item}</span>
                              </li>
                            ))}
                          </ul>
                        ),
                      )}
                    </div>
                  </Reveal>
                </section>
              ))}

              {/* cross-links to the other legal docs */}
              <div className="mt-12 border-t border-line pt-10">
                <p className="eyebrow mb-5 text-muted">Related policies</p>
                <div className="flex flex-wrap gap-3">
                  {legalDocs
                    .filter((d) => d.slug !== doc.slug)
                    .map((d) => (
                      <Link
                        key={d.slug}
                        href={`/legal/${d.slug}`}
                        className="inline-flex items-center gap-2 rounded-full border border-line bg-cream px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-coral hover:text-[#c5621a]"
                      >
                        {d.title}
                        <ArrowIcon className="h-3.5 w-3.5" />
                      </Link>
                    ))}
                </div>
              </div>

              {/* back home */}
              <Link
                href="/"
                className="group mt-10 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.14em] text-ink transition-colors hover:text-[#c5621a]"
              >
                <ArrowIcon className="h-4 w-4 rotate-180 transition-transform group-hover:-translate-x-1" />
                Back home
              </Link>
            </article>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
