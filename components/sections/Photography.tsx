import Image from "next/image";
import Reveal from "@/components/ui/Reveal";
import { CameraIcon, CheckIcon } from "@/components/ui/icons";
import { shall } from "@/lib/data";

export default function Photography() {
  return (
    <section id="photography" className="paper py-24 sm:py-32">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        {/* header */}
        <Reveal variant="up" className="max-w-2xl">
          <p className="eyebrow mb-4 inline-flex items-center gap-2">
            <CameraIcon className="h-4 w-4 text-[#c5621a]" /> Photography expeditions · coming soon
          </p>
          <h2 className="display text-5xl text-ink sm:text-6xl">
            Experience the <span className="mark">real Nepal</span>
          </h2>
        </Reveal>

        {/* equal-height two columns */}
        <div className="mt-12 grid items-stretch gap-6 lg:grid-cols-2 lg:gap-8">
          {/* image column */}
          <Reveal variant="mask" className="relative">
            <div className="relative h-full min-h-[420px] w-full overflow-hidden rounded-3xl bg-cream-deep">
              <Image
                src={shall.feature}
                alt="Photograph from a Paradise Adventure photography expedition in the Nepal Himalaya"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-t from-ink/70 via-transparent to-transparent" />
              <span className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full bg-cream/90 px-4 py-2 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-ink backdrop-blur">
                <CameraIcon className="h-4 w-4 text-[#c5621a]" /> Adventure + learning · coming soon
              </span>
              <p className="absolute bottom-6 left-6 right-6 text-sm font-medium text-cream/90">
                Trek the Himalaya and learn to shoot it — a pro walks with you and teaches as you go.
              </p>
            </div>
          </Reveal>

          {/* content column — fills equal height */}
          <Reveal variant="up" delay={0.1} className="flex">
            <div className="flex w-full flex-col rounded-3xl border border-line bg-cream p-8 sm:p-10">
              <p className="text-lg leading-relaxed text-ink">{shall.lead}</p>
              <p className="mt-4 leading-relaxed text-ink-soft">{shall.intro}</p>

              <div className="my-8 h-px w-full bg-line" />

              <p className="eyebrow mb-4 text-muted">What to expect</p>
              <ul className="grid gap-3 sm:grid-cols-2">
                {shall.offers.map((o) => (
                  <li key={o} className="flex items-start gap-3 text-ink">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-coral text-ink">
                      <CheckIcon className="h-3 w-3" />
                    </span>
                    <span className="text-[0.95rem] leading-snug">{o}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-10">
                <span className="inline-flex items-center gap-3 rounded-full border border-line bg-cream-deep px-8 py-4 text-sm font-semibold uppercase tracking-[0.16em] text-ink-soft">
                  <span className="h-2 w-2 rounded-full bg-coral" />
                  Coming soon
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
