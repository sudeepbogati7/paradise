import Navbar from "@/components/layout/Navbar";
import HeroSlider from "@/components/paradise/HeroSlider";
import BestSellers from "@/components/paradise/BestSellers";
import AboutIntro from "@/components/paradise/AboutIntro";
import Testimonials from "@/components/paradise/Testimonials";
import WhyParadise from "@/components/paradise/WhyParadise";
import EBCOptions from "@/components/paradise/EBCOptions";
import CountryShowcase from "@/components/paradise/CountryShowcase";
import GallerySection from "@/components/paradise/GallerySection";
import FAQSection from "@/components/paradise/FAQSection";
import ExpertCta from "@/components/paradise/ExpertCta";
import BlogTeaser from "@/components/paradise/BlogTeaser";
import Footer from "@/components/layout/Footer";
import { tibetTrips } from "@/lib/paradise";

// DB-driven, admin-editable content — always read the live database, never
// cache. Prevents any stale snapshot (e.g. an empty list from before seeding).
export const revalidate = 0;

/**
 * Paradise Adventure — luxury Himalayan trekking home page.
 *
 * hero (video) · best-seller tabs · about · testimonials · why-us cards ·
 * featured treks · best of Tibet · FAQ · gallery · speak-to-an-expert CTA ·
 * journal · footer.
 */
export default function Home() {
  return (
    <>
      <Navbar overDark />
      <main>
        <HeroSlider />
        <BestSellers />
        <AboutIntro />
        <Testimonials />
        <WhyParadise />
        <EBCOptions />
        <CountryShowcase
          id="best-of-tibet"
          title="Best of"
          accent="Tibet."
          lead="Step into a world of high-altitude wonders and sacred landscapes in Tibet."
          trips={tibetTrips}
          tone="white"
        />
        <FAQSection />
        <GallerySection />
        <ExpertCta />
        <BlogTeaser />
      </main>
      <Footer />
    </>
  );
}
