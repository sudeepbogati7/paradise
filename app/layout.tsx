import type { Metadata } from "next";
import { Playfair_Display, Manrope } from "next/font/google";
import "./globals.css";
import AuthProvider from "@/components/providers/AuthProvider";
import SmoothScroll from "@/components/providers/SmoothScroll";
import FloatingWhatsApp from "@/components/ui/FloatingWhatsApp";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Paradise Adventure — Luxury Himalayan Trekking in Nepal",
  description:
    "Paradise Adventure crafts luxury treks, mountaineering expeditions and private journeys across Nepal, Tibet and Bhutan — hand-selected lodges, expert local guides and five-star care from Kathmandu to the high passes.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${playfair.variable} ${manrope.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-cream text-ink">
        <AuthProvider>
          <SmoothScroll>{children}</SmoothScroll>
          <FloatingWhatsApp />
        </AuthProvider>
      </body>
    </html>
  );
}
