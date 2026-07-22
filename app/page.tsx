import Navbar from "@/components/layout/Navbar";
import HeroSlider from "@/components/paradise/HeroSlider";
import BestSellers from "@/components/paradise/BestSellers";
import AboutIntro from "@/components/paradise/AboutIntro";
import Reviews from "@/components/paradise/Reviews";
import WhyParadise from "@/components/paradise/WhyParadise";
import CertificatesMarquee from "@/components/paradise/CertificatesMarquee";
import Activities from "@/components/paradise/Activities";
import EBCOptions from "@/components/paradise/EBCOptions";
import TeamSection from "@/components/paradise/TeamSection";
import CountryShowcase from "@/components/paradise/CountryShowcase";
import GallerySection from "@/components/paradise/GallerySection";
import FAQSection from "@/components/paradise/FAQSection";
import ExpertCta from "@/components/paradise/ExpertCta";
import BlogTeaser from "@/components/paradise/BlogTeaser";
import Footer from "@/components/layout/Footer";
import { bhutanTrips, tibetTrips } from "@/lib/paradise";

// DB-driven, admin-editable content — always read the live database, never
// cache. Prevents any stale snapshot (e.g. an empty list from before seeding).
export const revalidate = 0;

/**
 * Paradise Adventure — luxury Himalayan trekking home page.
 *
 * hero (video) · best-seller tabs · trusted partner · reviews · why-us cards ·
 * region mosaic · activities carousel · Everest options · best of Bhutan ·
 * best of Tibet · FAQ · gallery · speak-to-an-expert CTA · journal ·
 * newsletter · partners · footer.
 */
export default function Home() {
  return (
    <>
      <Navbar overDark />
      <main>
        <HeroSlider />
        <BestSellers />
        <AboutIntro />
        <Reviews />
        <WhyParadise />
        <CertificatesMarquee />
        <Activities />
        <EBCOptions />
        <TeamSection />
        <CountryShowcase
          id="best-of-bhutan"
          title="Best of"
          accent="Bhutan."
          lead="Uncover extraordinary voyages with Bhutan's incredible adventures."
          trips={bhutanTrips}
          tone="cream"
        />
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
      <Footer showNewsletter />
    </>
  );
}
