import Image from "next/image";
import Reveal from "@/components/ui/Reveal";
import { team } from "@/lib/data";

/**
 * Our Team — a simple, static, card-less layout: a rounded photo with the
 * name, role and a short bio beneath. Clean and calm — no cards, no
 * interactivity, no extra stats.
 */
export default function TeamSection() {
  return (
    <section id="our-team" className="scroll-mt-24 bg-cream py-24 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
        <Reveal variant="up" className="mx-auto mb-16 max-w-2xl text-center">
          <p className="eyebrow text-coral-dark">The people behind it</p>
          <h2 className="display mt-3 text-4xl text-ink sm:text-5xl">
            Meet your <span className="display-accent">team.</span>
          </h2>
          <p className="mt-4 text-[0.95rem] leading-relaxed text-ink-soft">
            A small, dedicated crew who plan, guide and look after every journey —
            the reason your trip runs flawlessly from the first email to the last
            summit.
          </p>
        </Reveal>

        <div className="mx-auto grid max-w-4xl gap-8 sm:grid-cols-2">
          {team.map((m, i) => (
            <Reveal key={m.name} variant="up" delay={i * 0.08}>
              <div className="group h-full overflow-hidden rounded-3xl border border-line bg-white shadow-[0_24px_60px_-45px_rgba(20,20,20,0.5)] transition-all duration-300 hover:-translate-y-1 hover:border-coral/40 hover:shadow-[0_30px_60px_-40px_rgba(20,20,20,0.5)]">
                <div className="relative aspect-[5/4] w-full overflow-hidden">
                  <Image
                    src={m.img}
                    alt={m.name}
                    fill
                    sizes="(min-width:640px) 22rem, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/30 via-transparent to-transparent" />
                  <span className="absolute left-4 top-4 rounded-full bg-coral px-3 py-1 text-[0.6rem] font-extrabold uppercase tracking-[0.16em] text-white shadow">
                    {m.tag}
                  </span>
                </div>
                <div className="p-6 sm:p-7">
                  <h3 className="display text-2xl text-ink">{m.name}</h3>
                  <p className="mt-1 text-[0.72rem] font-extrabold uppercase tracking-[0.16em] text-coral-dark">
                    {m.role}
                  </p>
                  <p className="mt-4 text-[0.92rem] leading-relaxed text-ink-soft">{m.note}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
