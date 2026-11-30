"use client";

import Link from "next/link";
import { useState } from "react";
import { Logo } from "./logo";
import { CtaButton } from "./cta-button";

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
    <header className="sticky top-0 z-40 border-b border-brand-100/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Logo />
        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-brand-700" aria-label="Main">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-brand-900 transition-colors">
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="hidden lg:block">
          <CtaButton />
        </div>
        <button
          type="button"
          className="lg:hidden p-2 rounded-lg text-brand-800 hover:bg-brand-50"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen(!open)}
        >
          <span className="sr-only">Menu</span>
          {open ? "✕" : "☰"}
        </button>
      </div>
      {open && (
        <nav id="mobile-nav" className="lg:hidden border-t border-brand-100 px-4 py-4 flex flex-col gap-3 bg-white" aria-label="Mobile">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-brand-800 font-medium py-2"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <CtaButton className="w-full mt-2" />
        </nav>
      )}
    </header>
  );
}