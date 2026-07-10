import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { activities } from "@/lib/paradise";

/**
 * Activities we offer — five signature ways to travel, as tall photo tiles
 * with a hover-revealed caption (mirrors the reference's activity row).
 */
export default function Activities() {
  return (
    <section id="activities" className="bg-cream-deep py-24 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
        <Reveal variant="up" className="mx-auto mb-12 max-w-2xl text-center">
          <p className="eyebrow eyebrow-lined justify-center text-coral-dark flex">
            How You Travel
          </p>
          <h2 className="display mt-4 text-4xl text-ink sm:text-5xl">
            Activities we <span className="display-accent">offer.</span>
          </h2>
          <p className="mt-4 text-[0.95rem] leading-relaxed text-ink-soft">
            From high-altitude expeditions to unhurried cultural journeys —
            choose the way you want to meet the mountains.
          </p>
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {activities.map((a, i) => (
            <Reveal
              key={a.name}
              variant="up"
              delay={Math.min(i * 0.06, 0.3)}
              className={i === 0 ? "sm:col-span-2 lg:col-span-1" : ""}
            >
              <Link
                href={a.href}
                className="group relative block h-72 overflow-hidden rounded-2xl bg-dark-3 lg:h-96"
              >
                <Image
                  src={a.image}
                  alt={a.name}
                  fill
                  sizes="(min-width:1024px) 20vw, (min-width:640px) 45vw, 90vw"
                  className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.09]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/92 via-dark/35 to-transparent" />
                {a.badge && (
                  <span className="absolute left-3 top-3 rounded-full bg-coral px-3 py-1 text-[0.58rem] font-extrabold uppercase tracking-[0.14em] text-white shadow">
                    {a.badge}
                  </span>
                )}
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <h3 className="display text-xl leading-tight text-cream">
                    {a.name}
                  </h3>
                  <p className="mt-1 text-[0.78rem] text-cream/65">{a.note}</p>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-[0.66rem] font-extrabold uppercase tracking-[0.16em] text-coral-bright opacity-0 transition-all duration-400 group-hover:opacity-100">
                    Discover
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
