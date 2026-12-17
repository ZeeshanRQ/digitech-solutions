import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { Logo } from "./logo";
import { engineeringServices, marketingServices } from "@/lib/services";

const footerHighlightSlugs = new Set(["nextjs-development", "hire-developers"]);
const footerServiceLinks = [
  ...marketingServices.slice(0, 4),
  ...engineeringServices.filter((s) => footerHighlightSlugs.has(s.slug)),
  ...engineeringServices.filter((s) => !footerHighlightSlugs.has(s.slug)).slice(-2),
];
import { CtaButton } from "./cta-button";
import { ExternalSocialLinks } from "./external-social-links";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-auto overflow-hidden bg-brand-950 text-brand-100">
      <div
        className="pointer-events-none absolute -top-32 left-1/2 h-64 w-[120%] -translate-x-1/2 rounded-full bg-accent-500/10 blur-3xl"
        aria-hidden
      />
      <div className="relative mx-auto max-w-6xl px-4 pt-14 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-accent-500 via-cyan-600 to-brand-800 p-8 shadow-2xl shadow-brand-950/40 sm:p-10">
          <div
            className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-white/15 blur-2xl"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute -bottom-20 left-1/4 h-56 w-56 rounded-full bg-cyan-300/20 blur-3xl"
            aria-hidden
          />
          <div className="relative grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:gap-10">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white ring-1 ring-white/25">
                <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden />
                Free quote, no obligation
              </span>
              <h2 className="font-display mt-4 text-2xl font-bold text-white sm:text-3xl">
                Have a project in mind? Let&apos;s build it together.
              </h2>
              <p className="mt-3 max-w-lg text-sm leading-relaxed text-white/90 sm:text-base">
                Marketing, websites or software, for clients around the world. Tell us your goal and we&apos;ll
                reply on WhatsApp with clear next steps.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <CtaButton variant="whatsapp" />
                <CtaButton
                  variant="secondary"
                  href="/contact"
                  className="!border-white/30 !bg-white !text-brand-900 hover:!bg-brand-50"
                >
                  Let&apos;s talk
                </CtaButton>
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              <a
                href={siteConfig.contact.phoneHref}
                className="flex items-center gap-4 rounded-2xl bg-white/10 p-4 ring-1 ring-white/20 transition hover:bg-white/15"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white">
                  <Phone className="h-5 w-5" aria-hidden />
                </span>
                <span>
                  <span className="block text-xs font-semibold uppercase tracking-wider text-white/70">Call or WhatsApp</span>
                  <span className="mt-0.5 block text-sm font-bold text-white">{siteConfig.contact.phone}</span>
                </span>
              </a>
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="flex items-center gap-4 rounded-2xl bg-white/10 p-4 ring-1 ring-white/20 transition hover:bg-white/15"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white">
                  <Mail className="h-5 w-5" aria-hidden />
                </span>
                <span>
                  <span className="block text-xs font-semibold uppercase tracking-wider text-white/70">Email us</span>
                  <span className="mt-0.5 block text-[13px] font-bold text-white [overflow-wrap:anywhere] sm:text-sm">{siteConfig.contact.email}</span>
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        <div className="sm:col-span-2 lg:col-span-1">
          <Logo variant="onDark" />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-brand-300">
            {siteConfig.tagline}. Marketing plus engineering — based in {siteConfig.contact.address.short}.
          </p>
          <ExternalSocialLinks
            className="mt-5 flex gap-2"
            linkClassName="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-brand-200 transition-colors hover:border-accent-400/40 hover:bg-white/5 hover:text-white"
          />
          <p className="mt-4 text-xs leading-relaxed text-brand-400">
            Find us on{" "}
            <a
              href={siteConfig.profiles.clutch}
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-200 underline-offset-2 hover:text-white hover:underline"
            >
              Clutch
            </a>{" "}
            and{" "}
            <a
              href={siteConfig.profiles.goodfirms}
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-200 underline-offset-2 hover:text-white hover:underline"
            >
              GoodFirms
            </a>
            .
          </p>
        </div>
        <div>
          <h3 className="mb-4 text-xs font-bold uppercase tracking-widest text-accent-400">Company</h3>
          <ul className="space-y-2.5 text-sm">
            {[
              { href: "/about", label: "About" },
              { href: "/portfolio", label: "Case studies" },
              { href: "/uk", label: "For UK businesses" },
              { href: "/partnerships", label: "Partnerships" },
              { href: "/how-we-work", label: "How we work" },
              { href: "/blog", label: "Blog" },
              { href: "/news", label: "Industry news" },
              { href: "/contact", label: "Contact" },
            ].map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-brand-200 transition-colors hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="mb-4 text-xs font-bold uppercase tracking-widest text-accent-400">Services</h3>
          <ul className="space-y-2.5 text-sm max-lg:space-y-0.5">
            {footerServiceLinks.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/services/${s.slug}`}
                  className="line-clamp-1 text-brand-200 transition-colors hover:text-white max-lg:py-1"
                >
                  {s.title}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/services" className="font-semibold text-accent-300 hover:underline max-lg:inline-block max-lg:py-1">
                View all →
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="mb-4 text-xs font-bold uppercase tracking-widest text-accent-400">Contact</h3>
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
            <li className="hyphens-none break-words text-pretty">{siteConfig.contact.address.short}</li>
            <li>
              <Link href="/contact" className="font-semibold text-[#25D366] hover:underline">
                WhatsApp us
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="relative border-t border-white/10 py-5 text-center text-xs text-brand-400">
        © {year} {siteConfig.name}. All rights reserved. · digitechsolutionspk.com
      </div>
    </footer>
  );
}