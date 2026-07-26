import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ContactSection from "@/components/paradise/ContactSection";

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
        {/* Map hero — clean, no text overlay */}
        <section className="relative isolate overflow-hidden bg-dark pt-20" style={{ height: "62vh" }}>
          <iframe
            title="Paradise Adventure office in Kathmandu"
            src="https://www.openstreetmap.org/export/embed.html?bbox=85.314%2C27.712%2C85.334%2C27.724&layer=mapnik&marker=27.7172%2C85.3240"
            className="absolute inset-0 h-full w-full border-0"
            loading="eager"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </section>

        {/* Enquiry (reuses the home concierge band) */}
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
