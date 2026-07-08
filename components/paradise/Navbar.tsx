"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Mail, Menu, Phone, X } from "lucide-react";
import Logo from "@/components/ui/Logo";
import {
  FacebookIcon,
  InstagramIcon,
  TripadvisorIcon,
  YoutubeIcon,
} from "@/components/ui/icons";
import AccountMenu from "@/components/layout/AccountMenu";
import MobileAuth from "@/components/layout/MobileAuth";
import { paradise, paradiseNav } from "@/lib/paradise";

const socials = [
  { label: "Facebook", href: paradise.social.facebook, Icon: FacebookIcon, glow: "hover:text-facebook" },
  { label: "Instagram", href: paradise.social.instagram, Icon: InstagramIcon, glow: "hover:text-instagram" },
  { label: "YouTube", href: paradise.social.youtube, Icon: YoutubeIcon, glow: "hover:text-youtube" },
  { label: "Tripadvisor", href: paradise.social.tripadvisor, Icon: TripadvisorIcon, glow: "hover:text-tripadvisor" },
];

/**
 * Paradise Adventure header:
 *  1. Top strip — socials · VAT/PAN · phone + email (collapses on scroll)
 *  2. Main bar — logo · centered nav with hover dropdowns · CTA + account
 *  3. Mobile slide-down panel
 * Floats transparent over the hero (`overDark`) and turns to dark glass on
 * scroll; on light pages it is dark glass from the start.
 */
export default function Navbar({ overDark = false }: { overDark?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [openSub, setOpenSub] = useState<string | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile panel on navigation.
  useEffect(() => {
    setOpen(false);
    setOpenSub(null);
  }, [pathname]);

  const glass = scrolled || !overDark || open;

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* ---- Top strip ---- */}
      <div
        className={`overflow-hidden bg-dark text-cream/80 transition-[max-height,opacity] duration-500 ${
          scrolled ? "max-h-0 opacity-0" : "max-h-12 opacity-100"
        }`}
      >
        <div className="mx-auto flex h-9 max-w-[1440px] items-center justify-between gap-4 px-4 text-[0.72rem] sm:px-6">
          <div className="flex items-center gap-1">
            {socials.map(({ label, href, Icon, glow }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className={`grid h-7 w-7 place-items-center rounded-full transition-colors ${glow}`}
              >
                <Icon className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>
          <p className="hidden font-semibold tracking-[0.18em] text-cream/60 sm:block">
            VAT/PAN: {paradise.vatPan}
          </p>
          <div className="flex items-center gap-4">
            <a
              href={paradise.phoneHref}
              className="inline-flex items-center gap-1.5 font-semibold transition-colors hover:text-coral-bright"
            >
              <Phone className="h-3 w-3" />
              <span className="hidden md:inline">{paradise.phone}</span>
            </a>
            <a
              href={`mailto:${paradise.email}`}
              className="inline-flex items-center gap-1.5 font-semibold transition-colors hover:text-coral-bright"
            >
              <Mail className="h-3 w-3" />
              <span className="hidden lg:inline">{paradise.email}</span>
            </a>
          </div>
        </div>
      </div>

      {/* ---- Main bar ---- */}
      <div
        className={`transition-colors duration-500 ${
          glass
            ? "border-b border-white/10 bg-dark/85 backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-[4.5rem] max-w-[1440px] items-center justify-between gap-6 px-4 sm:px-6">
          <Link href="/" aria-label="Paradise Adventure — home" className="shrink-0">
            <Logo className="text-[1.35rem]" invert />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden items-center lg:flex" aria-label="Primary">
            {paradiseNav.map((item) => (
              <div key={item.label} className="group relative">
                <Link
                  href={item.href}
                  className="inline-flex items-center gap-1 px-3.5 py-2 text-[0.8rem] font-bold uppercase tracking-[0.14em] text-cream/85 transition-colors hover:text-coral-bright"
                >
                  {item.label}
                  {item.children && (
                    <ChevronDown className="h-3.5 w-3.5 opacity-60 transition-transform duration-300 group-hover:rotate-180" />
                  )}
                </Link>
                {item.children && (
                  <div className="invisible absolute left-1/2 top-full w-[19rem] -translate-x-1/2 translate-y-2 pt-3 opacity-0 transition-all duration-300 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                    <div className="overflow-hidden rounded-xl border border-white/10 bg-dark-2/95 p-2 shadow-[0_24px_60px_rgba(0,0,0,0.5)] backdrop-blur-md">
                      {item.children.map((child) => (
                        <Link
                          key={child.label}
                          href={child.href}
                          className="block rounded-lg px-4 py-2.5 transition-colors hover:bg-white/[0.06]"
                        >
                          <span className="block text-[0.82rem] font-bold text-cream/90">
                            {child.label}
                          </span>
                          {child.note && (
                            <span className="mt-0.5 block text-[0.7rem] text-cream/45">
                              {child.note}
                            </span>
                          )}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/treks"
              className="hidden rounded-full bg-coral px-5 py-2.5 text-[0.72rem] font-extrabold uppercase tracking-[0.16em] text-white shadow-[0_8px_24px_var(--orange-glow)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-coral-dark md:inline-block"
            >
              Plan Your Trip
            </Link>
            <AccountMenu onDark />
            {/* Hamburger */}
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-cream transition-colors hover:border-coral lg:hidden"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* ---- Mobile panel ---- */}
        <div
          className={`overflow-hidden border-t border-white/10 transition-[max-height] duration-500 lg:hidden ${
            open ? "max-h-[calc(100vh-4.5rem)]" : "max-h-0 border-t-0"
          }`}
        >
          <div className="max-h-[calc(100vh-5.5rem)] overflow-y-auto bg-dark/95 px-5 pb-8 pt-4 backdrop-blur-md">
            {paradiseNav.map((item) => (
              <div key={item.label} className="border-b border-white/[0.07]">
                <div className="flex items-center justify-between">
                  <Link
                    href={item.href}
                    className="display block py-3.5 text-xl text-cream"
                  >
                    {item.label}
                  </Link>
                  {item.children && (
                    <button
                      type="button"
                      aria-label={`Toggle ${item.label} submenu`}
                      onClick={() =>
                        setOpenSub((v) => (v === item.label ? null : item.label))
                      }
                      className="p-2 text-cream/60"
                    >
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-300 ${
                          openSub === item.label ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  )}
                </div>
                {item.children && (
                  <div
                    className={`overflow-hidden transition-[max-height] duration-400 ${
                      openSub === item.label ? "max-h-96" : "max-h-0"
                    }`}
                  >
                    <div className="pb-3 pl-3">
                      {item.children.map((child) => (
                        <Link
                          key={child.label}
                          href={child.href}
                          className="block py-2 text-sm font-semibold text-cream/65 transition-colors hover:text-coral-bright"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
            <div className="mt-6">
              <MobileAuth onNavigate={() => setOpen(false)} />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
