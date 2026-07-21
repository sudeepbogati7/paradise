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
    <section id="team" className="bg-cream py-24 sm:py-28">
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

        <div className="mx-auto grid max-w-3xl gap-x-12 gap-y-14 sm:grid-cols-2">
          {team.map((m, i) => (
            <Reveal key={m.name} variant="up" delay={i * 0.08} className="text-center">
              <div className="relative mx-auto aspect-square w-40 overflow-hidden rounded-full sm:w-48">
                <Image
                  src={m.img}
                  alt={m.name}
                  fill
                  sizes="12rem"
                  className="object-cover"
                />
              </div>
              <h3 className="display mt-6 text-2xl text-ink">{m.name}</h3>
              <p className="mt-1 text-[0.72rem] font-extrabold uppercase tracking-[0.16em] text-coral-dark">
                {m.role}
              </p>
              <p className="mx-auto mt-4 max-w-sm text-[0.92rem] leading-relaxed text-ink-soft">
                {m.note}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
