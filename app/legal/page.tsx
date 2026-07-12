import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, FileText } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Reveal from "@/components/ui/Reveal";
import { legalDocs } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Legal Documents — Paradise Adventure",
  description:
    "Terms & conditions, privacy, booking & cancellation, refund and cookie policies for Paradise Adventure.",
};

export default function LegalIndexPage() {
  return (
    <>
      <Navbar overDark />
      <main className="min-h-screen bg-cream pt-[8.5rem]">
        <section className="mx-auto max-w-[1000px] px-4 py-16 sm:px-6 sm:py-20">
          <Reveal variant="up">
            <p className="eyebrow eyebrow-lined text-coral-dark">The Fine Print</p>
            <h1 className="display mt-4 text-4xl text-ink sm:text-6xl">
              Legal <span className="display-accent">documents.</span>
            </h1>
            <p className="mt-5 max-w-xl text-[0.98rem] leading-relaxed text-ink-soft">
              Everything that governs your booking with Paradise Adventure — in
              plain language, always up to date.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            {legalDocs.map((d, i) => (
              <Reveal key={d.slug} variant="up" delay={Math.min(i * 0.06, 0.3)}>
                <Link
                  href={`/legal/${d.slug}`}
                  className="group flex h-full items-start gap-4 rounded-2xl border border-line bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-coral/40 hover:shadow-[0_20px_46px_rgba(10,10,10,0.08)]"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-coral/10 text-coral-dark">
                    <FileText className="h-5 w-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="display block text-xl text-ink transition-colors group-hover:text-coral-dark">
                      {d.title}
                    </span>
                    <span className="mt-1 block text-[0.88rem] leading-relaxed text-ink-soft">
                      {d.summary}
                    </span>
                    <span className="mt-3 inline-flex items-center gap-1.5 text-[0.68rem] font-extrabold uppercase tracking-[0.16em] text-coral-dark">
                      Read <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                    </span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
