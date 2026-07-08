import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { getPublishedPosts } from "@/lib/blog";

/**
 * Journal teaser — one featured story beside a stacked list of three,
 * on the warm cream surface.
 */
export default async function BlogTeaser() {
  const posts = await getPublishedPosts();
  if (posts.length === 0) return null;
  const [featured, ...rest] = posts;
  const list = rest.slice(0, 3);

  return (
    <section id="journal" className="bg-cream-deep py-24 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <Reveal variant="up">
            <p className="eyebrow eyebrow-lined text-coral-dark">The Journal</p>
            <h2 className="display mt-4 max-w-xl text-4xl text-ink sm:text-5xl">
              Stories from the <span className="display-accent">mountains.</span>
            </h2>
          </Reveal>
          <Reveal variant="up" delay={0.1}>
            <Link
              href="/blog"
              className="group inline-flex items-center gap-2.5 rounded-full border border-ink/15 px-6 py-3 text-[0.72rem] font-extrabold uppercase tracking-[0.18em] text-ink transition-all duration-300 hover:border-coral hover:bg-coral hover:text-white"
            >
              All stories
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr]">
          {/* Featured story */}
          <Reveal variant="up">
            <Link
              href={`/blog/${featured.slug}`}
              className="group relative block h-[26rem] overflow-hidden rounded-2xl lg:h-full lg:min-h-[30rem]"
            >
              <Image
                src={featured.image}
                alt={featured.title}
                fill
                sizes="(min-width: 1024px) 55vw, 100vw"
                className="object-cover transition-transform duration-[1.3s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark/95 via-dark/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-7 sm:p-9">
                <span className="rounded-full bg-coral px-3.5 py-1 text-[0.62rem] font-extrabold uppercase tracking-[0.18em] text-white">
                  {featured.category}
                </span>
                <h3 className="display mt-4 max-w-xl text-2xl leading-snug text-cream sm:text-3xl">
                  {featured.title}
                </h3>
                <p className="mt-3 line-clamp-2 max-w-xl text-sm leading-relaxed text-cream/65">
                  {featured.excerpt}
                </p>
                <p className="mt-4 text-[0.7rem] font-bold uppercase tracking-[0.16em] text-cream/45">
                  {featured.date} · {featured.readTime}
                </p>
              </div>
            </Link>
          </Reveal>

          {/* Stacked list */}
          <div className="flex flex-col gap-6">
            {list.map((p, i) => (
              <Reveal key={p.slug} variant="up" delay={0.08 + i * 0.08}>
                <Link
                  href={`/blog/${p.slug}`}
                  className="group flex gap-5 rounded-2xl border border-line bg-white p-4 transition-all duration-400 hover:-translate-y-1 hover:border-coral/40 hover:shadow-[0_18px_44px_rgba(10,10,10,0.08)]"
                >
                  <span className="relative h-28 w-32 shrink-0 overflow-hidden rounded-xl">
                    <Image
                      src={p.image}
                      alt={p.title}
                      fill
                      sizes="8rem"
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </span>
                  <span className="flex min-w-0 flex-col justify-center">
                    <span className="text-[0.62rem] font-extrabold uppercase tracking-[0.18em] text-coral-dark">
                      {p.category}
                    </span>
                    <span className="display mt-1.5 line-clamp-2 text-lg leading-snug text-ink transition-colors duration-300 group-hover:text-coral-dark">
                      {p.title}
                    </span>
                    <span className="mt-2 flex items-center gap-2 text-[0.68rem] font-bold uppercase tracking-[0.14em] text-muted">
                      {p.date} · {p.readTime}
                      <ArrowUpRight className="h-3.5 w-3.5 text-coral opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-100" />
                    </span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
