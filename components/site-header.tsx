"use client";

import Link from "next/link";
import { useState } from "react";
import { Logo } from "./logo";
import { CtaButton } from "./cta-button";
import { siteConfig, whatsappUrl } from "@/lib/site-config";

const navLinks = [
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40">
      <div className="hidden border-b border-brand-800/50 bg-brand-950 text-xs text-brand-200 sm:block">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2 sm:px-6">
          <p className="truncate">{siteConfig.contact.address.full}</p>
          <div className="flex items-center gap-4">
            <a href={siteConfig.contact.phoneHref} className="hover:text-accent-300 transition-colors">
              {siteConfig.contact.phone}
            </a>
            <a href={`mailto:${siteConfig.contact.email}`} className="hover:text-accent-300 transition-colors">
              {siteConfig.contact.email}
            </a>
            <a href={whatsappUrl()} className="font-semibold text-[#25D366] hover:underline">
              WhatsApp
            </a>
          </div>
        </div>
      </div>
      <div className="border-b border-white/10 bg-white/75 shadow-sm shadow-brand-900/5 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Logo />
          <nav className="hidden lg:flex items-center gap-1 text-sm font-semibold text-brand-700" aria-label="Main">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-lg px-3 py-2 hover:bg-brand-50 hover:text-brand-900 transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="hidden lg:block">
            <CtaButton className="shadow-glow-accent" />
          </div>
          <button
            type="button"
            className="lg:hidden rounded-xl border border-brand-100 p-2.5 text-brand-800 hover:bg-brand-50"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen(!open)}
          >
            <span className="sr-only">Menu</span>
            {open ? "✕" : "☰"}
          </button>
        </div>
        {open && (
          <nav
            id="mobile-nav"
            className="lg:hidden border-t border-brand-100 bg-white/95 px-4 py-4 flex flex-col gap-1 backdrop-blur-xl"
            aria-label="Mobile"
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-lg text-brand-800 font-semibold py-2.5 px-2 hover:bg-brand-50"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <CtaButton className="w-full mt-2" />
          </nav>
        )}
      </div>
    </header>
  );
}