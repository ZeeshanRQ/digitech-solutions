import Link from "next/link";
import { siteConfig, whatsappUrl } from "@/lib/site-config";
import { Logo } from "./logo";
import { services } from "@/lib/services";
import { CtaButton } from "./cta-button";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-auto overflow-hidden bg-brand-950 text-brand-100">
      <div
        className="pointer-events-none absolute -top-32 left-1/2 h-64 w-[120%] -translate-x-1/2 rounded-full bg-accent-500/10 blur-3xl"
        aria-hidden
      />
      <div className="relative border-b border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 py-12 sm:flex-row sm:items-center sm:px-6">
          <div>
            <h2 className="font-display text-2xl font-bold text-white">Ready for a free quote?</h2>
            <p className="mt-2 max-w-md text-sm text-brand-300">
              Marketing, websites or software, for clients in Pakistan and worldwide. We&apos;ll reply on WhatsApp with
              clear next steps.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <CtaButton variant="whatsapp" />
            <CtaButton variant="secondary" href="/contact" className="!border-white/20 !bg-white/10 !text-white">
              Let&apos;s talk
            </CtaButton>
          </div>
        </div>
      </div>
      <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div className="sm:col-span-2 lg:col-span-1">
          <Logo className="[&_span]:text-white [&_.fill-brand-900]:fill-brand-800" />
          <p className="mt-4 text-sm text-brand-300 leading-relaxed max-w-xs">
            {siteConfig.tagline}. Marketing plus engineering — based in {siteConfig.contact.address.full}.
          </p>
        </div>
        <div>
          <h3 className="text-xs font-bold uppercase tracking-widest text-accent-400 mb-4">Company</h3>
          <ul className="space-y-2.5 text-sm">
            {[
              { href: "/about", label: "About" },
              { href: "/portfolio", label: "Case studies" },
              { href: "/pricing", label: "How we work" },
              { href: "/blog", label: "Blog" },
              { href: "/contact", label: "Contact" },
            ].map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-brand-200 hover:text-white transition-colors">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-xs font-bold uppercase tracking-widest text-accent-400 mb-4">Services</h3>
          <ul className="space-y-2.5 text-sm">
            {services.slice(0, 6).map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="text-brand-200 hover:text-white transition-colors line-clamp-1">
                  {s.title}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/services" className="text-accent-300 font-semibold hover:underline">
                View all →
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="text-xs font-bold uppercase tracking-widest text-accent-400 mb-4">Contact</h3>
          <ul className="space-y-2.5 text-sm text-brand-200">
            <li>
              <a href={siteConfig.contact.phoneHref} className="hover:text-white">
                {siteConfig.contact.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${siteConfig.contact.email}`} className="hover:text-white">
                {siteConfig.contact.email}
              </a>
            </li>
            <li>{siteConfig.contact.address.full}</li>
            <li>
              <a href={whatsappUrl()} className="text-[#25D366] font-semibold hover:underline">
                WhatsApp us
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="relative border-t border-white/10 py-5 text-center text-xs text-brand-400">
        © {year} {siteConfig.name}. All rights reserved. · {siteConfig.domain} (domain placeholder)
      </div>
    </footer>
  );
}