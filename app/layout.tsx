import type { Metadata } from "next";
import { Lora, Inter } from "next/font/google";
import "./globals.css";
import AuthProvider from "@/components/providers/AuthProvider";
import SmoothScroll from "@/components/providers/SmoothScroll";
import FloatingWhatsApp from "@/components/ui/FloatingWhatsApp";

// Classic, professional serif for headings (replaces the more decorative
// Cormorant Garamond) — the CSS var name is kept for compatibility.
const cormorant = Lora({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

// Neutral, professional sans for body/UI text.
const outfit = Inter({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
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
      className={`${cormorant.variable} ${outfit.variable} h-full antialiased`}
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
