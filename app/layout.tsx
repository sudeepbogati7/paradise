import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import AuthProvider from "@/components/providers/AuthProvider";
import SmoothScroll from "@/components/providers/SmoothScroll";
import FloatingWhatsApp from "@/components/ui/FloatingWhatsApp";

// Inter, used globally for both headings and body. The two CSS var names are
// kept (they're referenced across the codebase) but both now map to Inter — so
// display/headings and body share one professional typeface, headings bold.
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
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
      className={`${inter.variable} h-full antialiased`}
      suppressHydrationWarning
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
