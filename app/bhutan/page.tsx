import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CountryHub from "@/components/paradise/CountryHub";
import { getCountry } from "@/lib/countries";

const country = getCountry("bhutan")!;

export const metadata: Metadata = {
  title: `${country.name} — Paradise Adventure`,
  description: country.lead,
};

export default function BhutanPage() {
  return (
    <>
      <Navbar overDark />
      <CountryHub country={country} />
      <Footer />
    </>
  );
}
