import Link from "next/link";
import { siteConfig, whatsappUrl } from "@/lib/site-config";
import { Logo } from "./logo";
import { services } from "@/lib/services";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto bg-brand-950 text-brand-100">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div className="sm:col-span-2 lg:col-span-1">
          <Logo className="[&_span]:text-white [&_.fill-brand-900]:fill-brand-800" />
          <p className="mt-4 text-sm text-brand-300 leading-relaxed max-w-xs">
            {siteConfig.tagline}. Marketing plus engineering — based in {siteConfig.contact.address.full}.
          </p>
        </div>
        <div>
          <h3 className="font-semibold text-white mb-3">Company</h3>
          <ul className="space-y-2 text-sm">
            {[
              { href: "/about", label: "About" },
              { href: "/portfolio", label: "Case studies" },
              { href: "/pricing", label: "Pricing" },
              { href: "/blog", label: "Blog" },
              { href: "/contact", label: "Contact" },
            ].map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-accent-400 transition-colors">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-semibold text-white mb-3">Services</h3>
          <ul className="space-y-2 text-sm">
            {services.slice(0, 6).map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="hover:text-accent-400 transition-colors line-clamp-1">
                  {s.title}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/services" className="text-accent-400 font-medium hover:underline">
                View all →
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="font-semibold text-white mb-3">Contact</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <a href={siteConfig.contact.phoneHref} className="hover:text-accent-400">
                {siteConfig.contact.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${siteConfig.contact.email}`} className="hover:text-accent-400">
                {siteConfig.contact.email}
              </a>
            </li>
            <li>{siteConfig.contact.address.full}</li>
            <li>
              <a href={whatsappUrl()} className="text-[#25D366] font-medium hover:underline">
                WhatsApp us
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-brand-800 py-4 text-center text-xs text-brand-400">
        © {year} {siteConfig.name}. All rights reserved. · {siteConfig.domain} (domain placeholder)
      </div>
    </footer>
  );
}