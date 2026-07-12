import Link from "next/link";
import Image from "next/image";
import { Clock, Mail, Phone } from "lucide-react";
import Logo from "@/components/ui/Logo";
import Reveal from "@/components/ui/Reveal";
import {
  FacebookIcon,
  GoogleIcon,
  InstagramIcon,
  TripadvisorIcon,
  WhatsappIcon,
  YoutubeIcon,
} from "@/components/ui/icons";
import BackToTop from "./BackToTop";
import NewsletterBand from "./NewsletterBand";
import {
  footerActivities,
  footerBlurb,
  footerCompany,
  footerDestinations,
  footerUseful,
  headOffice,
  paradise,
  representatives,
} from "@/lib/paradise";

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
 * Paradise Adventure footer — newsletter band, four link columns, a
 * "recommended on / follow us" row, a contact + worldwide-representatives panel
 * with an awards badge, and the legal bar.
 */
export default function Footer({ showNewsletter = false }: { showNewsletter?: boolean }) {
  return (
    <>
      {showNewsletter && <NewsletterBand />}
      <footer id="footer" className="bg-dark text-cream/70">
        <div className="mx-auto max-w-[1440px] px-4 pb-10 pt-16 sm:px-6">
          {/* Brand + link columns */}
          <div className="grid gap-12 lg:grid-cols-[1.4fr_repeat(4,0.9fr)]">
            <Reveal variant="up">
              <Link href="/" aria-label="Paradise Adventure — home">
                <Logo className="text-2xl" invert />
              </Link>
              <p className="mt-6 max-w-sm text-sm leading-relaxed text-cream/60">{footerBlurb}</p>
            </Reveal>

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

          {/* Recommended on / Follow us */}
          <div className="mt-14 flex flex-col gap-6 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <p className="text-[0.68rem] font-extrabold uppercase tracking-[0.24em] text-cream/45">
                Recommended On
              </p>
              <span className="inline-flex items-center gap-2 text-cream/80">
                <TripadvisorIcon className="h-5 w-5 text-tripadvisor" />
                <span className="text-sm font-semibold">Tripadvisor</span>
              </span>
              <span className="inline-flex items-center gap-2 text-cream/80">
                <GoogleIcon className="h-5 w-5" />
                <span className="text-sm font-semibold">Google</span>
              </span>
            </div>
            <div className="flex items-center gap-3">
              <p className="text-[0.68rem] font-extrabold uppercase tracking-[0.24em] text-cream/45">
                Follow Us
              </p>
              {socialLinks.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="grid h-9 w-9 place-items-center rounded-full border border-white/15 text-cream/70 transition-all duration-300 hover:border-coral hover:text-coral-bright"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Contact + worldwide representatives + awards */}
          <div className="mt-10 grid gap-10 rounded-2xl border border-white/10 bg-white/[0.02] p-7 sm:p-9 lg:grid-cols-[1fr_1.3fr_0.9fr]">
            {/* Head office */}
            <div>
              <span className="inline-block rounded-md bg-coral px-2.5 py-1 text-[0.6rem] font-extrabold uppercase tracking-[0.16em] text-white">
                {headOffice.label}
              </span>
              <p className="mt-4 text-sm font-bold leading-relaxed text-cream">{headOffice.address}</p>
              <p className="mt-3 inline-flex items-center gap-2.5 text-sm text-cream/65">
                <Phone className="h-4 w-4 shrink-0 text-coral" />
                {headOffice.phones.join(" · ")}
              </p>
              <p className="mt-2 inline-flex items-center gap-2.5 text-sm text-cream/65">
                <Clock className="h-4 w-4 shrink-0 text-coral" />
                Time: {headOffice.hours}
              </p>
              <a
                href={`mailto:${headOffice.email}`}
                className="mt-2 inline-flex items-center gap-2.5 break-all text-sm text-cream/65 transition-colors hover:text-coral-bright"
              >
                <Mail className="h-4 w-4 shrink-0 text-coral" />
                {headOffice.email}
              </a>
              <div className="mt-5 border-t border-white/10 pt-4 text-sm">
                <p className="font-bold text-coral-bright">{headOffice.sosLabel}</p>
                <p className="mt-1 text-cream/65">WhatsApp: <span className="font-semibold text-cream">{headOffice.sosWhatsapp}</span></p>
                <p className="text-cream/65">Mobile: <span className="font-semibold text-cream">{headOffice.sosMobile}</span></p>
              </div>
            </div>

            {/* Worldwide representatives */}
            <div className="border-white/10 lg:border-x lg:px-9">
              <h3 className="text-sm font-bold text-cream">Speak with our worldwide representative</h3>
              <ul className="mt-5 grid gap-x-6 gap-y-5 sm:grid-cols-2">
                {representatives.map((r) => (
                  <li key={r.name} className="flex items-center gap-3">
                    <span className="relative grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-full bg-coral text-[0.7rem] font-extrabold text-white">
                      {r.photo ? (
                        <Image src={r.photo} alt={r.name} fill sizes="44px" className="object-cover" />
                      ) : (
                        r.name.slice(0, 2).toUpperCase()
                      )}
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[0.6rem] font-extrabold uppercase tracking-[0.16em] text-cream/45">
                        {r.country}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <span className="text-sm font-bold text-cream">{r.name}</span>
                        {r.whatsapp && <WhatsappIcon className="h-3.5 w-3.5 text-tripadvisor" />}
                      </span>
                      <a
                        href={`tel:${r.phone.replace(/\s/g, "")}`}
                        className="block text-[0.78rem] text-cream/60 transition-colors hover:text-coral-bright"
                      >
                        {r.phone}
                      </a>
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Awards */}
            <div className="flex flex-col items-center justify-center gap-3 text-center">
              <span className="grid h-16 w-16 place-items-center rounded-full border border-white/15 text-tripadvisor">
                <TripadvisorIcon className="h-8 w-8" />
              </span>
              <p className="text-[0.82rem] font-bold leading-snug text-cream">
                Tripadvisor Travellers&apos; Choice
              </p>
              <p className="text-[0.7rem] uppercase tracking-[0.18em] text-cream/50">
                Best of the Best · 2025
              </p>
            </div>
          </div>

          {/* Legal bar */}
          <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-[0.78rem] text-cream/40 sm:flex-row sm:items-center">
            <p>
              © {new Date().getFullYear()} {paradise.legalName}. All rights reserved. · VAT/PAN:{" "}
              {paradise.vatPan}
            </p>
            <p className="italic">Designed &amp; built with love for the mountains of Nepal.</p>
          </div>
        </div>
        <BackToTop />
      </footer>
    </>
  );
}
