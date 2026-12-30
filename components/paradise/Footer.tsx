import Image from "next/image";
import Link from "next/link";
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
import {
  footerActivities,
  footerBlurb,
  footerCompany,
  footerDestinations,
  footerUseful,
  headOffice,
  paradise,
} from "@/lib/paradise";
import { certifications } from "@/lib/data";

const socialLinks = [
  { label: "Facebook", href: paradise.social.facebook, Icon: FacebookIcon },
  { label: "Instagram", href: paradise.social.instagram, Icon: InstagramIcon },
  { label: "YouTube", href: paradise.social.youtube, Icon: YoutubeIcon },
  { label: "Tripadvisor", href: paradise.social.tripadvisor, Icon: TripadvisorIcon },
  { label: "WhatsApp", href: `https://wa.me/${paradise.whatsapp}`, Icon: WhatsappIcon },
];

const columns = [
  { title: "Destinations", links: footerDestinations },
  { title: "Main Activities", links: footerActivities },
  { title: "Company", links: footerCompany },
  { title: "Useful Links", links: footerUseful },
];

const columnTitle =
  "text-[0.72rem] font-extrabold uppercase tracking-[0.24em] text-cream after:mt-2.5 after:block after:h-0.5 after:w-8 after:bg-coral after:content-['']";

const linkCls =
  "group inline-flex items-center gap-2 text-sm text-cream/60 transition-colors hover:text-coral-bright";

/**
 * Paradise Adventure footer — a brand column (blurb, contact, socials,
 * certificates), four link columns, and the legal bar. Clean and compact.
 */
export default function Footer() {
  return (
    <footer id="footer" className="bg-dark text-cream/70">
      <div className="mx-auto max-w-[1440px] px-4 pb-10 pt-16 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_repeat(4,0.9fr)]">
          {/* Brand + contact + socials */}
          <Reveal variant="up">
            <Link href="/" aria-label="Paradise Adventure — home">
              <Logo className="text-2xl" invert />
            </Link>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-cream/60">{footerBlurb}</p>

            <ul className="mt-6 space-y-3 text-sm">
              <li className="flex items-start gap-2.5 text-cream/70">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-coral" />
                {headOffice.address}
              </li>
              <li>
                <a
                  href={`https://wa.me/${paradise.whatsapp}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2.5 text-cream/70 transition-colors hover:text-coral-bright"
                >
                  <Phone className="h-4 w-4 shrink-0 text-coral" />
                  {paradise.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${paradise.email}`}
                  className="inline-flex items-center gap-2.5 break-all text-cream/70 transition-colors hover:text-coral-bright"
                >
                  <Mail className="h-4 w-4 shrink-0 text-coral" />
                  {paradise.email}
                </a>
              </li>
            </ul>

            <div className="mt-6 flex items-center gap-2.5">
              {socialLinks.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-cream/70 transition-all duration-300 hover:border-coral hover:bg-coral hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>

            {/* Certificates */}
            <h3 className="mt-9 text-[0.72rem] font-extrabold uppercase tracking-[0.24em] text-cream">
              Certified &amp; trusted
            </h3>
            <ul className="mt-4 grid max-w-sm grid-cols-4 gap-2.5">
              {certifications.map((c) => (
                <li key={c.short} title={c.name} className="h-16 rounded-lg bg-white p-2">
                  <span className="relative block h-full">
                    <Image src={c.logo} alt={c.name} fill sizes="80px" className="object-contain" />
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Link columns */}
          {columns.map((col, i) => (
            <Reveal key={col.title} variant="up" delay={0.06 + i * 0.05}>
              <h3 className={columnTitle}>{col.title}</h3>
              <ul className="mt-6 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className={linkCls}>
                      <span className="h-1 w-1 rounded-full bg-coral/60 transition-transform duration-300 group-hover:scale-150" />
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        {/* Legal bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-[0.78rem] text-cream/40 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {paradise.legalName}. All rights reserved. · VAT/PAN:{" "}
            {paradise.vatPan}
          </p>
          <p className="italic">Designed &amp; built with love for the mountains of Nepal.</p>
        </div>
      </div>
      <BackToTop />
    </footer>
  );
}
