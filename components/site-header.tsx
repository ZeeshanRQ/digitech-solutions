"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { Logo } from "./logo";
import { CtaButton } from "./cta-button";
import { WhatsAppIcon } from "./whatsapp-icon";
import { whatsappUrl } from "@/lib/site-config";
import { services } from "@/lib/services";
import { serviceIconBySlug } from "@/lib/service-icons";

const marketingServices = services.filter((s) => s.category === "marketing");
const engineeringServices = services.filter((s) => s.category === "engineering");

/** Mouse click must not show focus ring; keyboard users get a subtle cyan ring. */
const navFocusClass =
  "outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-500/45 focus-visible:ring-offset-2 focus-visible:ring-offset-white";

const primaryNav = [
  { href: "/", label: "Home", match: (path: string) => path === "/" },
  { href: "/portfolio", label: "Portfolio", match: (path: string) => path.startsWith("/portfolio") },
  {
    href: "/how-we-work",
    label: "How we work",
    match: (path: string) => path.startsWith("/how-we-work") || path.startsWith("/pricing"),
  },
  { href: "/about", label: "About", match: (path: string) => path.startsWith("/about") },
  {
    href: "/partnerships",
    label: "Partnerships",
    match: (path: string) => path.startsWith("/partnerships"),
  },
  { href: "/blog", label: "Blog", match: (path: string) => path.startsWith("/blog") },
  { href: "/contact", label: "Contact", match: (path: string) => path.startsWith("/contact") },
];

function NavItem({
  href,
  label,
  active,
  onClick,
}: {
  href: string;
  label: string;
  active: boolean;
  onClick?: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={`group relative rounded-lg px-2.5 py-2 text-sm font-semibold transition-colors ${navFocusClass} ${
        active ? "text-accent-600" : "text-brand-700 hover:text-brand-900"
      }`}
    >
      <span className="relative">
        {label}
        <span
          className={`absolute -bottom-0.5 left-0 h-px rounded-full bg-accent-500 transition-all duration-300 ${
            active ? "w-full" : "w-0 group-hover:w-full"
          }`}
          aria-hidden
        />
      </span>
    </Link>
  );
}

const mobileRowBase =
  "flex min-h-12 w-full items-center justify-between rounded-xl px-4 text-left text-base font-semibold transition-colors";

function mobileRowClass(active: boolean) {
  return `${mobileRowBase} ${navFocusClass} ${
    active
      ? "bg-accent-500/10 text-accent-600 shadow-[inset_3px_0_0_var(--color-accent-500)]"
      : "text-brand-800 hover:bg-brand-50"
  }`;
}

function MobileNavLink({
  href,
  label,
  active,
  onClick,
}: {
  href: string;
  label: string;
  active: boolean;
  onClick?: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={mobileRowClass(active)}
      aria-current={active ? "page" : undefined}
    >
      {label}
    </Link>
  );
}

function ServicesMegaMenu({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <div className="grid gap-6 p-6 sm:grid-cols-2 sm:p-8">
      <div>
        <p className="text-xs font-bold uppercase tracking-widest text-accent-600">Digital marketing</p>
        <ul className="mt-3 space-y-1">
          {marketingServices.map((s) => {
            const Icon = serviceIconBySlug[s.slug];
            return (
              <li key={s.slug}>
                <Link
                  href={`/services/${s.slug}`}
                  onClick={onNavigate}
                  className="group flex gap-3 rounded-xl px-2 py-2.5 transition hover:bg-brand-50"
                >
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent-500/10 text-accent-700 ring-1 ring-accent-400/20">
                    {Icon ? <Icon className="h-4 w-4" aria-hidden /> : null}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold text-brand-900 group-hover:text-accent-700">
                      {s.title}
                    </span>
                    <span className="mt-0.5 block text-xs leading-snug text-brand-600">{s.menuTagline}</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
      <div>
        <p className="text-xs font-bold uppercase tracking-widest text-accent-600">Software &amp; engineering</p>
        <ul className="mt-3 space-y-1">
          {engineeringServices.map((s) => {
            const Icon = serviceIconBySlug[s.slug];
            return (
              <li key={s.slug}>
                <Link
                  href={`/services/${s.slug}`}
                  onClick={onNavigate}
                  className="group flex gap-3 rounded-xl px-2 py-2.5 transition hover:bg-brand-50"
                >
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent-500/10 text-accent-700 ring-1 ring-accent-400/20">
                    {Icon ? <Icon className="h-4 w-4" aria-hidden /> : null}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold text-brand-900 group-hover:text-accent-700">
                      {s.title}
                    </span>
                    <span className="mt-0.5 block text-xs leading-snug text-brand-600">{s.menuTagline}</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
      <div className="border-t border-brand-100 pt-4 sm:col-span-2">
        <Link
          href="/services"
          onClick={onNavigate}
          className="-my-2 inline-flex py-2 text-sm font-bold text-accent-600 hover:underline"
        >
          View all services →
        </Link>
      </div>
    </div>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const megaRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const servicesActive = pathname === "/services" || pathname.startsWith("/services/");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      document.body.dataset.menuOpen = "true";
      return () => {
        document.body.style.overflow = prev;
        delete document.body.dataset.menuOpen;
      };
    }
  }, [mobileOpen]);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
    setMegaOpen(false);
  }, [pathname]);

  const openMega = useCallback(() => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setMegaOpen(true);
  }, []);

  const scheduleCloseMega = useCallback(() => {
    closeTimer.current = setTimeout(() => setMegaOpen(false), 120);
  }, []);

  return (
    <header className="sticky top-0 z-50 transition-[box-shadow,background] duration-300">
      <div
        className={`border-b transition-all duration-300 ${
          scrolled
            ? "border-brand-100/80 bg-white/95 shadow-md shadow-brand-900/5 backdrop-blur-xl"
            : "border-transparent bg-white/40 shadow-none backdrop-blur-md"
        }`}
      >
        <div
          className={`mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 transition-[padding] duration-300 ${
            scrolled ? "py-2" : "py-3"
          }`}
        >
          <Logo />

          <nav className="ml-auto hidden items-center gap-0 xl:flex" aria-label="Main">
            <NavItem href="/" label="Home" active={pathname === "/"} />

            <div
              ref={megaRef}
              className="relative"
              onMouseEnter={openMega}
              onMouseLeave={scheduleCloseMega}
            >
              <button
                type="button"
                className={`group relative flex items-center gap-1 rounded-lg px-2.5 py-2 text-sm font-semibold transition-colors ${navFocusClass} ${
                  servicesActive ? "text-accent-600" : "text-brand-700 hover:text-brand-900"
                }`}
                aria-expanded={megaOpen}
                aria-haspopup="true"
                onClick={() => setMegaOpen((v) => !v)}
              >
                <span className="relative">
                  Services
                  <span
                    className={`absolute -bottom-0.5 left-0 h-px rounded-full bg-accent-500 transition-all duration-300 ${
                      servicesActive ? "w-full" : megaOpen ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                    aria-hidden
                  />
                </span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${megaOpen ? "rotate-180" : ""}`}
                  aria-hidden
                />
              </button>

              {megaOpen ? (
                <div
                  className="absolute left-1/2 top-full z-50 mt-2 w-[min(92vw,42rem)] -translate-x-1/2 overflow-hidden rounded-2xl border border-brand-100 bg-white/98 shadow-xl shadow-brand-900/10 backdrop-blur-xl"
                  onMouseEnter={openMega}
                  onMouseLeave={scheduleCloseMega}
                >
                  <ServicesMegaMenu />
                </div>
              ) : null}
            </div>

            {primaryNav
              .filter((l) => l.href !== "/")
              .map((link) => (
                <NavItem key={link.href} href={link.href} label={link.label} active={link.match(pathname)} />
              ))}
          </nav>

          <div className="ml-3 hidden xl:flex">
            <CtaButton size="compact" className="whitespace-nowrap shadow-sm shadow-accent-500/20" />
          </div>

          <button
            type="button"
            className="rounded-xl border border-brand-100 p-2.5 text-brand-800 transition hover:bg-brand-50 xl:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-panel"
            onClick={() => setMobileOpen((v) => !v)}
          >
            <span className="sr-only">{mobileOpen ? "Close menu" : "Open menu"}</span>
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <div className="fixed inset-0 z-[60] xl:hidden" role="dialog" aria-modal="true" id="mobile-nav-panel">
          <button
            type="button"
            className="absolute inset-0 bg-brand-950/40 backdrop-blur-sm"
            aria-label="Close menu"
            onClick={() => setMobileOpen(false)}
          />
          <div className="absolute right-0 top-0 flex h-full w-[min(100%,20rem)] flex-col bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-brand-100 px-4 py-3">
              <span className="text-sm font-bold text-brand-900">Menu</span>
              <button
                type="button"
                className="rounded-lg p-3 text-brand-800 hover:bg-brand-50 -m-1"
                aria-label="Close menu"
                onClick={() => setMobileOpen(false)}
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="flex-1 overflow-y-auto px-3 py-3" aria-label="Mobile">
              <ul className="flex flex-col gap-1">
                <li>
                  <MobileNavLink
                    href="/"
                    label="Home"
                    active={pathname === "/"}
                    onClick={() => setMobileOpen(false)}
                  />
                </li>
                <li>
                  <button
                    type="button"
                    className={mobileRowClass(servicesActive)}
                    aria-expanded={servicesOpen}
                    onClick={() => setServicesOpen((v) => !v)}
                  >
                    Services
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 transition-transform ${servicesOpen ? "rotate-180" : ""}`}
                      aria-hidden
                    />
                  </button>
                  {servicesOpen ? (
                    <div className="mt-1 max-h-[50vh] overflow-y-auto rounded-xl border border-brand-100 bg-brand-50/50">
                      <ServicesMegaMenu onNavigate={() => setMobileOpen(false)} />
                    </div>
                  ) : null}
                </li>
                {primaryNav
                  .filter((l) => l.href !== "/")
                  .map((link) => (
                    <li key={link.href}>
                      <MobileNavLink
                        href={link.href}
                        label={link.label}
                        active={link.match(pathname)}
                        onClick={() => setMobileOpen(false)}
                      />
                    </li>
                  ))}
              </ul>
            </nav>
            <div className="space-y-2 border-t border-brand-100 p-4">
              <CtaButton href="/contact" className="w-full">
                Get a free quote
              </CtaButton>
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-6 py-3 text-sm font-bold tracking-tight text-[#0b3d2e] transition-colors hover:bg-[#1fb855] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
              >
                <WhatsAppIcon className="h-5 w-5" />
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}