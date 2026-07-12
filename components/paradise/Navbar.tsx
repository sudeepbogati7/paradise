"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown, ChevronRight, Menu, X } from "lucide-react";
import Logo from "@/components/ui/Logo";
import {
  FacebookIcon,
  InstagramIcon,
  TripadvisorIcon,
  YoutubeIcon,
} from "@/components/ui/icons";
import AccountMenu from "@/components/layout/AccountMenu";
import MobileAuth from "@/components/layout/MobileAuth";
import { paradise, paradiseNav, type PNavItem } from "@/lib/paradise";

const socials = [
  { label: "Facebook", href: paradise.social.facebook, Icon: FacebookIcon, glow: "hover:text-facebook" },
  { label: "Instagram", href: paradise.social.instagram, Icon: InstagramIcon, glow: "hover:text-instagram" },
  { label: "YouTube", href: paradise.social.youtube, Icon: YoutubeIcon, glow: "hover:text-youtube" },
  { label: "Tripadvisor", href: paradise.social.tripadvisor, Icon: TripadvisorIcon, glow: "hover:text-tripadvisor" },
];

/* ------------------------------------------------------------------ */
/*  Desktop mega-menu (category rail on the left, link list on right)  */
/* ------------------------------------------------------------------ */
function MegaMenu({ item, open }: { item: PNavItem; open: boolean }) {
  const [cat, setCat] = useState(0);
  const categories = item.mega ?? [];
  const active = categories[cat];

  return (
    <div
      className={`absolute left-1/2 top-full w-[60rem] max-w-[92vw] -translate-x-1/2 pt-3 transition-opacity duration-200 ${
        open ? "visible opacity-100" : "pointer-events-none invisible opacity-0"
      }`}
    >
      <div className="relative grid grid-cols-[15rem_1fr] gap-x-8 rounded-2xl bg-white px-3 py-6 text-ink shadow-[0_24px_60px_-24px_rgba(10,10,10,0.35)] ring-1 ring-line">
        {/* thin coral accent line */}
        <span className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-coral/60 to-transparent" />

        {/* Category rail */}
        <div className="flex flex-col border-r border-line pr-2">
          {categories.map((c, i) => {
            const on = i === cat;
            return (
              <Link
                key={c.label}
                href={c.href}
                onMouseEnter={() => setCat(i)}
                className="group/cat relative flex items-center justify-between gap-3 py-2.5 pl-4 pr-2 text-[0.86rem] transition-colors duration-200"
              >
                {/* animated coral marker */}
                <span
                  className={`absolute left-0 top-1/2 h-4 w-0.5 -translate-y-1/2 rounded-full bg-coral transition-all duration-300 ${
                    on ? "opacity-100" : "opacity-0"
                  }`}
                />
                <span
                  className={`font-semibold transition-colors duration-200 ${
                    on ? "text-coral-dark" : "text-ink-soft group-hover/cat:text-ink"
                  }`}
                >
                  {c.label}
                </span>
                <ChevronRight
                  className={`h-4 w-4 shrink-0 transition-all duration-300 ${
                    on ? "translate-x-0 text-coral opacity-100" : "-translate-x-1 text-muted opacity-0"
                  }`}
                />
              </Link>
            );
          })}
        </div>

        {/* Links for the active category */}
        <div className="min-w-0 pr-3">
          <p className="mb-3 text-[0.66rem] font-extrabold uppercase tracking-[0.24em] text-coral-dark">
            {active?.label}
          </p>
          <div key={cat} className="grid grid-cols-2 gap-x-8 gap-y-0.5">
            {active?.links.map((l) => (
              <Link
                key={l.label}
                href={l.href}
                className="group/link inline-flex items-center gap-2 py-2 text-[0.88rem] text-ink-soft transition-colors duration-200 hover:text-coral-dark"
              >
                <span className="h-1 w-1 shrink-0 rounded-full bg-coral/0 transition-colors duration-200 group-hover/link:bg-coral" />
                <span className="relative">
                  {l.label}
                  <span className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-coral transition-transform duration-300 ease-out group-hover/link:scale-x-100" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Desktop simple dropdown (Company / Guidance)                       */
/* ------------------------------------------------------------------ */
function Dropdown({ item, open }: { item: PNavItem; open: boolean }) {
  return (
    <div
      className={`absolute left-1/2 top-full w-[17rem] -translate-x-1/2 pt-3 transition-opacity duration-200 ${
        open ? "visible opacity-100" : "pointer-events-none invisible opacity-0"
      }`}
    >
      <div className="relative rounded-2xl bg-white p-3 text-ink shadow-[0_24px_60px_-24px_rgba(10,10,10,0.35)] ring-1 ring-line">
        <span className="absolute inset-x-5 top-0 h-px bg-gradient-to-r from-transparent via-coral/60 to-transparent" />
        {item.children?.map((child) => (
          <Link
            key={child.label}
            href={child.href}
            className="group/link flex items-center gap-2.5 py-2.5 pl-2 text-[0.88rem] font-medium text-ink-soft transition-colors duration-200 hover:text-coral-dark"
          >
            <span className="h-1 w-1 shrink-0 rounded-full bg-coral/0 transition-colors duration-200 group-hover/link:bg-coral" />
            <span className="relative">
              {child.label}
              <span className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-coral transition-transform duration-300 ease-out group-hover/link:scale-x-100" />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Desktop nav item — opens its panel on hover, closes after a short  */
/*  delay so moving the cursor across the gap into the panel is safe.  */
/* ------------------------------------------------------------------ */
function NavItem({ item, solid }: { item: PNavItem; solid: boolean }) {
  const [open, setOpen] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hasPanel = Boolean(item.mega || item.children);

  const openNow = () => {
    if (timer.current) clearTimeout(timer.current);
    if (hasPanel) setOpen(true);
  };
  // small close delay bridges the visual gap between trigger and panel
  const closeSoon = () => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(false), 140);
  };

  return (
    <div
      className="static flex h-full items-center"
      onMouseEnter={openNow}
      onMouseLeave={closeSoon}
    >
      <Link
        href={item.href}
        onClick={() => setOpen(false)}
        className={`inline-flex items-center gap-1 px-3.5 py-2 text-[0.8rem] font-bold uppercase tracking-[0.13em] transition-colors ${
          solid ? "text-ink-soft hover:text-coral-dark" : "text-cream/90 hover:text-coral-bright"
        }`}
      >
        {item.label}
        {hasPanel && (
          <ChevronDown
            className={`h-3.5 w-3.5 opacity-50 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
          />
        )}
      </Link>
      {item.mega && <MegaMenu item={item} open={open} />}
      {item.children && <Dropdown item={item} open={open} />}
    </div>
  );
}

/**
 * Paradise Adventure header (light theme):
 *  1. Top strip — social icons · centered PAN · Plan Your Trip
 *  2. Main bar — logo · mega-menu nav · Login (solid cream, soft shadow on scroll)
 *  3. Mobile slide-down panel
 * `overDark` is accepted for backwards compatibility with older call sites but
 * the header is now a solid light surface everywhere.
 */
export default function Navbar({}: { overDark?: boolean } = {}) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [openSub, setOpenSub] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile panel on navigation. We close it from the link click
  // handlers (below) rather than a pathname effect, which avoids a
  // setState-in-effect cascade.
  const closeMenu = () => {
    setOpen(false);
    setOpenSub(null);
  };

  // Transparent over the hero; solid cream on scroll. The top strip always
  // keeps its own dark background.
  const solid = scrolled || open;

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* ---- Top strip (coral primary; always keeps its background) ---- */}
      <div
        className={`overflow-hidden bg-coral text-white transition-[max-height,opacity] duration-500 ${
          scrolled ? "max-h-0 opacity-0" : "max-h-16 opacity-100"
        }`}
      >
        <div className="mx-auto grid h-12 max-w-[1440px] grid-cols-3 items-center gap-4 px-4 text-[0.82rem] sm:px-6">
          {/* Socials */}
          <div className="flex items-center gap-1">
            {socials.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="grid h-9 w-9 place-items-center rounded-full text-white/85 transition-colors hover:bg-white/15 hover:text-white"
              >
                <Icon className="h-[1.35rem] w-[1.35rem]" />
              </a>
            ))}
          </div>
          {/* Centered PAN */}
          <p className="text-center font-semibold tracking-[0.18em] text-white/85">
            <span className="hidden sm:inline">VAT/PAN: </span>
            {paradise.vatPan}
          </p>
          {/* Plan Your Trip — plain text link, white underline on hover */}
          <div className="flex justify-end">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-1.5 text-[0.76rem] font-bold uppercase tracking-[0.16em] text-white transition-colors duration-300"
            >
              <span className="relative">
                Plan Your Trip
                <span className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-white transition-transform duration-300 ease-out group-hover:scale-x-100" />
              </span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* ---- Main bar ---- */}
      <div
        className={`transition-colors duration-500 ${
          solid
            ? "bg-cream/95 shadow-[0_10px_30px_-18px_rgba(10,10,10,0.35)] backdrop-blur-md"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-[4.5rem] max-w-[1440px] items-center justify-between gap-6 px-4 sm:px-6">
          <Link href="/" aria-label="Paradise Adventure — home" className="shrink-0">
            <Logo className="text-[1.35rem]" invert={!solid} />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden items-center self-stretch lg:flex" aria-label="Primary">
            {paradiseNav.map((item) => (
              <NavItem key={item.label} item={item} solid={solid} />
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden md:block">
              <AccountMenu onDark={!solid} />
            </div>
            {/* Hamburger */}
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className={`grid h-10 w-10 place-items-center rounded-full border transition-colors hover:border-coral lg:hidden ${
                solid ? "border-ink/15 text-ink" : "border-white/25 text-cream"
              }`}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* ---- Mobile panel ---- */}
        <div
          className={`overflow-hidden border-t border-line transition-[max-height] duration-500 lg:hidden ${
            open ? "max-h-[calc(100vh-4.5rem)]" : "max-h-0 border-t-0"
          }`}
        >
          <div className="max-h-[calc(100vh-5.5rem)] overflow-y-auto bg-cream px-5 pb-8 pt-4">
            {paradiseNav.map((item) => {
              const sub = item.mega
                ? item.mega.map((c) => ({ label: c.label, href: c.href }))
                : item.children;
              return (
                <div key={item.label} className="border-b border-line">
                  <div className="flex items-center justify-between">
                    <Link
                      href={item.href}
                      onClick={closeMenu}
                      className="display block py-3.5 text-xl text-ink"
                    >
                      {item.label}
                    </Link>
                    {sub && (
                      <button
                        type="button"
                        aria-label={`Toggle ${item.label} submenu`}
                        onClick={() => setOpenSub((v) => (v === item.label ? null : item.label))}
                        className="p-2 text-muted"
                      >
                        <ChevronDown
                          className={`h-4 w-4 transition-transform duration-300 ${
                            openSub === item.label ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                    )}
                  </div>
                  {sub && (
                    <div
                      className={`overflow-hidden transition-[max-height] duration-400 ${
                        openSub === item.label ? "max-h-[32rem]" : "max-h-0"
                      }`}
                    >
                      <div className="pb-3 pl-3">
                        {sub.map((child) => (
                          <Link
                            key={child.label}
                            href={child.href}
                            onClick={closeMenu}
                            className="block py-2 text-sm font-semibold text-ink-soft transition-colors hover:text-coral-dark"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
            <div className="mt-6">
              <MobileAuth onNavigate={() => setOpen(false)} />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
