import Navbar from "@/components/layout/Navbar";
import HeroSlider from "@/components/paradise/HeroSlider";
import FeaturedTreks from "@/components/paradise/FeaturedTreks";
import AboutIntro from "@/components/paradise/AboutIntro";
import WhyParadise from "@/components/paradise/WhyParadise";
import Certificates from "@/components/paradise/Certificates";
import Testimonials from "@/components/paradise/Testimonials";
import GallerySection from "@/components/paradise/GallerySection";
import FAQSection from "@/components/paradise/FAQSection";
import BlogTeaser from "@/components/paradise/BlogTeaser";
import ContactSection from "@/components/paradise/ContactSection";
import Footer from "@/components/layout/Footer";

// DB-driven, admin-editable content — always read the live database, never
// cache. Prevents any stale snapshot (e.g. an empty list from before seeding).
export const revalidate = 0;

/**
 * Paradise Adventure — luxury Himalayan trekking.
 * Hero slider + search · featured treks · about · why us · certificates ·
 * testimonials · gallery · FAQ · journal · newsletter · contact + footer.
 */
export default function Home() {
  return (
    <>
      <Navbar overDark />
      <main>
        <HeroSlider />
        <FeaturedTreks />
        <AboutIntro />
        <WhyParadise />
        <Certificates />
        <Testimonials />
        <GallerySection />
        <FAQSection />
        <BlogTeaser />
        <ContactSection />
      </main>
      <Footer showNewsletter />
    </>
  );
}
