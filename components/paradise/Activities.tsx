import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import CardGlow from "@/components/modern/CardGlow";
import ManualCarousel from "./ManualCarousel";
import { activities } from "@/lib/paradise";

/**
 * Activities we offer — the Nepal nav categories as photo cards in the shared
 * looping edge-carousel (side-end arrows + edge fade).
 */
export default function Activities() {
  return (
    <section id="activities" className="bg-white py-24 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
        <Reveal variant="up" className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="display text-4xl text-ink sm:text-5xl">
            Activities we <span className="display-accent">offer.</span>
          </h2>
          <p className="mt-4 text-[0.95rem] leading-relaxed text-ink-soft">
            Explore the wide array of experiences provided by our team, designed
            to cater to your diverse interests and needs.
          </p>
        </Reveal>

        <ManualCarousel
          ariaLabel="activities"
          itemClass="w-[78vw] sm:w-[20rem]"
          fade="white"
          fullWidth
        >
          {activities.map((a, i) => (
            <CardGlow key={a.name} radius={16} glow="255 154 69" sheenDelay={(i % 4) * 1.1}>
              <Link
                href={a.href}
                className="group relative block h-[26rem] overflow-hidden rounded-2xl bg-dark-3"
              >
                <Image
                  src={a.image}
                  alt={a.name}
                  fill
                  sizes="(min-width:640px) 20rem, 78vw"
                  className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.09]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/92 via-dark/25 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <h3 className="display text-xl leading-tight text-cream">{a.name}</h3>
                  <p className="mt-1 text-[0.8rem] text-cream/70">{a.note}</p>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-[0.66rem] font-extrabold uppercase tracking-[0.16em] text-coral-bright opacity-0 transition-all duration-400 group-hover:opacity-100">
                    Explore
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            </CardGlow>
          ))}
        </ManualCarousel>
      </div>
    </section>
  );
}
