import type { Metadata } from "next";
import Image from "next/image";
import { PlusCircle } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Reveal from "@/components/ui/Reveal";
import { RidgeDivider } from "@/components/paradise/illustrations";
import { extendAddons } from "@/lib/paradise";
import { photos } from "@/lib/data";
import ExtendGrid from "./ExtendGrid";

export const metadata: Metadata = {
  title: "Extend Your Trip — Paradise Adventure",
  description:
    "Round out your Himalayan journey with a jungle safari, a river day, a heli morning or a lakeside spa — short add-ons booked through one simple process.",
};

const steps = [
  { n: "01", title: "Pick an add-on", text: "Choose the experiences that fit your dates and mood — as many as you like." },
  { n: "02", title: "Send one enquiry", text: "The same simple form as every Paradise booking. Tell us your trip and we slot it in." },
  { n: "03", title: "We handle the rest", text: "Transfers, permits, guides and timing — woven seamlessly into your main journey." },
];

export default function ExtendYourTripPage() {
  return (
    <>
      <Navbar overDark />
      <main>
        {/* Distinct "add-on" hero — split, warm, playful */}
        <section className="relative overflow-hidden bg-dark pt-24 text-cream">
          <Image
            src={photos.nepal}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/70 to-dark/50" />
          <div className="relative mx-auto grid max-w-[1440px] items-center gap-10 px-4 pb-16 pt-16 sm:px-6 lg:grid-cols-[1.1fr_0.9fr]">
            <Reveal variant="up">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-[0.65rem] font-extrabold uppercase tracking-[0.2em] text-cream backdrop-blur-sm">
                <PlusCircle className="h-3.5 w-3.5 text-coral-bright" /> Add-Ons
              </span>
              <h1 className="display mt-6 text-5xl leading-[1.05] text-cream sm:text-6xl lg:text-7xl">
                Extend your <span className="display-accent">journey.</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-cream/80">
                Come off the mountain into the jungle, onto the river, over the
                lake or into the old city. Short, unforgettable add-ons that
                round out a Himalayan trip — booked through the same simple
                process as everything else.
              </p>
              <div className="mt-8 flex flex-wrap gap-6">
                {steps.map((s) => (
                  <div key={s.n} className="flex items-start gap-3">
                    <span className="display-accent text-2xl leading-none">{s.n}</span>
                    <span>
                      <span className="block text-sm font-bold text-cream">{s.title}</span>
                      <span className="mt-0.5 block max-w-[14rem] text-[0.8rem] leading-snug text-cream/60">
                        {s.text}
                      </span>
                    </span>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal variant="fade" delay={0.15}>
              <div className="grid grid-cols-2 gap-3">
                {[photos.nepal, photos.walking, photos.himalayas, photos.khumbu].map((src, i) => (
                  <div
                    key={src + i}
                    className={`relative overflow-hidden rounded-2xl ${i % 2 === 0 ? "aspect-[3/4]" : "aspect-square mt-6"}`}
                  >
                    <Image src={src} alt="" fill sizes="30vw" className="object-cover" />
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
          <RidgeDivider className="relative h-14 w-full text-cream/25" />
        </section>

        {/* Add-on grid + filter (uniform booking) */}
        <section className="bg-cream py-16 sm:py-24">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
            <Reveal variant="up">
              <p className="eyebrow eyebrow-lined text-coral-dark">Choose Your Add-Ons</p>
              <h2 className="display mt-4 max-w-2xl text-3xl text-ink sm:text-4xl">
                A little more <span className="display-accent">magic.</span>
              </h2>
            </Reveal>
            <div className="mt-10">
              <ExtendGrid addons={extendAddons} />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
