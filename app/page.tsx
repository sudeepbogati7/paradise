import Navbar from "@/components/layout/Navbar";
import HeroSlider from "@/components/paradise/HeroSlider";
import HeroFeatures from "@/components/paradise/HeroFeatures";
import BestSellers from "@/components/paradise/BestSellers";
import AboutIntro from "@/components/paradise/AboutIntro";
import TravellerStrip from "@/components/paradise/TravellerStrip";
import Reviews from "@/components/paradise/Reviews";
import WhyParadise from "@/components/paradise/WhyParadise";
import RegionCards from "@/components/paradise/RegionCards";
import Activities from "@/components/paradise/Activities";
import EBCOptions from "@/components/paradise/EBCOptions";
import FeaturedTreks from "@/components/paradise/FeaturedTreks";
import GallerySection from "@/components/paradise/GallerySection";
import FAQSection from "@/components/paradise/FAQSection";
import ContactSection from "@/components/paradise/ContactSection";
import BlogTeaser from "@/components/paradise/BlogTeaser";
import Partners from "@/components/paradise/Partners";
import Footer from "@/components/layout/Footer";

// DB-driven, admin-editable content — always read the live database, never
// cache. Prevents any stale snapshot (e.g. an empty list from before seeding).
export const revalidate = 0;

/**
 * Paradise Adventure — luxury Himalayan trekking.
 *
 * Home layout follows the reference agency structure, styled throughout in the
 * Paradise brand (serif display, warm cream, signature orange):
 *   hero + search + trust strip · best-seller tabs · about (trusted partner) ·
 *   traveller strip · reviews · why-us grid · region mosaic · activities ·
 *   Everest Base Camp options · signature trek slider · gallery · FAQ ·
 *   speak-to-an-expert + map · journal · partners · newsletter + footer.
 */
export default function Home() {
  return (
    <>
      <Navbar overDark />
      <main>
        <HeroSlider />
        <HeroFeatures />
        <BestSellers />
        <AboutIntro />
        <TravellerStrip />
        <Reviews />
        <WhyParadise />
        <RegionCards />
        <Activities />
        <EBCOptions />
        <FeaturedTreks />
        <GallerySection />
        <FAQSection />
        <ContactSection />
        <BlogTeaser />
        <Partners />
      </main>
      <Footer showNewsletter />
    </>
  );
}
