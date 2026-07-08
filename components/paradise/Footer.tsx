import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import Logo from "@/components/ui/Logo";
import Reveal from "@/components/ui/Reveal";
import {
  FacebookIcon,
  InstagramIcon,
  TripadvisorIcon,
  WhatsappIcon,
  YoutubeIcon,
} from "@/components/ui/icons";
import BackToTop from "./BackToTop";
import NewsletterBand from "./NewsletterBand";
import { certifications } from "@/lib/data";
import {
  footerBlurb,
  footerQuickLinks,
  footerServices,
  paradise,
} from "@/lib/paradise";

const socialLinks = [
  { label: "Facebook", href: paradise.social.facebook, Icon: FacebookIcon, glow: "hover:border-facebook hover:text-facebook hover:shadow-[0_0_18px_rgba(24,119,242,0.45)]" },
  { label: "Instagram", href: paradise.social.instagram, Icon: InstagramIcon, glow: "hover:border-instagram hover:text-instagram hover:shadow-[0_0_18px_rgba(225,48,108,0.45)]" },
  { label: "YouTube", href: paradise.social.youtube, Icon: YoutubeIcon, glow: "hover:border-youtube hover:text-youtube hover:shadow-[0_0_18px_rgba(255,0,0,0.4)]" },
  { label: "Tripadvisor", href: paradise.social.tripadvisor, Icon: TripadvisorIcon, glow: "hover:border-tripadvisor hover:text-tripadvisor hover:shadow-[0_0_18px_rgba(52,224,161,0.45)]" },
  { label: "WhatsApp", href: `https://wa.me/${paradise.whatsapp}`, Icon: WhatsappIcon, glow: "hover:border-tripadvisor hover:text-tripadvisor hover:shadow-[0_0_18px_rgba(37,211,102,0.45)]" },
];

const columnTitle =
  "text-[0.72rem] font-extrabold uppercase tracking-[0.24em] text-cream after:mt-2.5 after:block after:h-0.5 after:w-8 after:bg-coral after:content-['']";

/** Paradise Adventure footer — newsletter band, 4-column dark footer,
 *  certification logos and the legal bar. */
export default function Footer({ showNewsletter = false }: { showNewsletter?: boolean }) {
  return (
    <>
      {showNewsletter && <NewsletterBand />}
      <footer id="footer" className="bg-dark text-cream/70">
        <div className="mx-auto max-w-[1440px] px-4 pb-10 pt-16 sm:px-6">
          <div className="grid gap-12 lg:grid-cols-[1.25fr_0.8fr_0.8fr_1.15fr]">
            {/* Brand */}
            <Reveal variant="up">
              <Link href="/" aria-label="Paradise Adventure — home">
                <Logo className="text-2xl" invert />
              </Link>
              <p className="mt-6 max-w-sm text-sm leading-relaxed text-cream/60">
                {footerBlurb}
              </p>
              <div className="mt-6 flex items-center gap-2.5">
                {socialLinks.map(({ label, href, Icon, glow }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    className={`grid h-10 w-10 place-items-center rounded-full border border-white/15 text-cream/70 transition-all duration-300 ${glow}`}
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </Reveal>

            {/* Quick links */}
            <Reveal variant="up" delay={0.08}>
              <h3 className={columnTitle}>Quick Links</h3>
              <ul className="mt-6 space-y-2.5">
                {footerQuickLinks.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="group inline-flex items-center gap-2 text-sm text-cream/60 transition-colors hover:text-coral-bright"
                    >
                      <span className="h-1 w-1 rounded-full bg-coral/60 transition-transform duration-300 group-hover:scale-150" />
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </Reveal>

            {/* Services */}
            <Reveal variant="up" delay={0.14}>
              <h3 className={columnTitle}>Our Services</h3>
              <ul className="mt-6 space-y-2.5">
                {footerServices.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="group inline-flex items-center gap-2 text-sm text-cream/60 transition-colors hover:text-coral-bright"
                    >
                      <span className="h-1 w-1 rounded-full bg-coral/60 transition-transform duration-300 group-hover:scale-150" />
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </Reveal>

            {/* Get in touch */}
            <Reveal variant="up" delay={0.2}>
              <h3 className={columnTitle}>Get In Touch</h3>
              <ul className="mt-6 space-y-3.5 text-sm">
                <li>
                  <a
                    href={paradise.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-start gap-2.5 text-cream/60 transition-colors hover:text-coral-bright"
                  >
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-coral" />
                    {paradise.address}
                  </a>
                </li>
                <li>
                  <a
                    href={paradise.phoneHref}
                    className="inline-flex items-center gap-2.5 text-cream/60 transition-colors hover:text-coral-bright"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-coral" />
                    {paradise.phone}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${paradise.email}`}
                    className="inline-flex items-center gap-2.5 break-all text-cream/60 transition-colors hover:text-coral-bright"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-coral" />
                    {paradise.email}
                  </a>
                </li>
              </ul>
              <div className="mt-5 overflow-hidden rounded-xl border border-white/10">
                <iframe
                  title="Paradise Adventure — Tokha-2, Kathmandu"
                  src={paradise.mapsEmbed}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-36 w-full grayscale-[35%] contrast-[1.05]"
                />
              </div>
            </Reveal>
          </div>

          {/* Certified & trusted by */}
          <div className="mt-14 border-t border-white/10 pt-8">
            <div className="flex flex-wrap items-center gap-x-8 gap-y-5">
              <p className="text-[0.68rem] font-extrabold uppercase tracking-[0.24em] text-cream/45">
                Certified &amp; Trusted By
              </p>
              <div className="flex flex-wrap items-center gap-3">
                {certifications.map((c) => (
                  <span
                    key={c.short}
                    title={c.name}
                    className="grid h-14 w-16 place-items-center rounded-lg bg-white/95 p-2 transition-transform duration-300 hover:-translate-y-1"
                  >
                    <Image
                      src={c.logo}
                      alt={c.name}
                      width={48}
                      height={40}
                      className="max-h-10 w-auto object-contain"
                    />
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Legal bar */}
          <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-[0.78rem] text-cream/40 sm:flex-row sm:items-center">
            <p>
              © {new Date().getFullYear()} {paradise.legalName}. All rights
              reserved. · VAT/PAN: {paradise.vatPan}
            </p>
            <p className="italic">
              Designed &amp; built with love for the mountains of Nepal.
            </p>
          </div>
        </div>
        <BackToTop />
      </footer>
    </>
  );
}
