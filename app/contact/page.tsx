import type { Metadata } from "next";
import Image from "next/image";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ContactSection from "@/components/paradise/ContactSection";
import { photos } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact — Paradise Adventure",
  description:
    "Plan your Himalayan journey with Paradise Adventure. Tell us your dates and dreams and our travel designers reply personally, usually within a day.",
};

export default function ContactPage() {
  return (
    <>
      <Navbar overDark />
      <main>
        {/* Hero */}
        <section className="relative isolate flex min-h-[46vh] items-end overflow-hidden bg-dark pt-20 text-cream">
          <Image
            src={photos.nepal}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/55 to-dark/40" />
          <div className="relative mx-auto w-full max-w-[1440px] px-4 pb-12 sm:px-6 sm:pb-16">
            <p className="eyebrow eyebrow-lined text-coral-bright">Get In Touch</p>
            <h1 className="display mt-5 text-6xl text-cream sm:text-7xl">
              Plan your <span className="display-accent">journey.</span>
            </h1>
          </div>
        </section>

        {/* Enquiry (reuses the home concierge band) */}
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
