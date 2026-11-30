import Link from "next/link";
import { CtaButton } from "@/components/cta-button";
import { SectionHeading } from "@/components/section-heading";
import { FaqList } from "@/components/faq-list";
import { PricingGrid } from "@/components/pricing-grid";
import { JsonLd } from "@/components/json-ld";
import { faqJsonLd } from "@/lib/json-ld";
import { homeFaqs, testimonials } from "@/lib/home-content";
import { engineeringServices, marketingServices } from "@/lib/services";
import { marketingPackages } from "@/lib/pricing";
import { caseStudies } from "@/lib/case-studies";
import { siteConfig } from "@/lib/site-config";

export default function HomePage() {
  const featuredCase = caseStudies.find((c) => !c.isPlaceholder);

  return (
    <>
      <JsonLd data={faqJsonLd(homeFaqs)} />

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-950 via-brand-900 to-brand-800 text-white">
        <div
          className="absolute inset-0 opacity-30"
          aria-hidden
          style={{
            backgroundImage: `radial-gradient(circle at 20% 50%, #22d3ee 0%, transparent 40%), radial-gradient(circle at 80% 20%, #06b6d4 0%, transparent 35%)`,
          }}
        />
        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:py-28">
          <p className="text-accent-300 text-sm font-semibold tracking-wide uppercase">
            Lahore · Digital marketing & software house
          </p>
          <h1 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight max-w-3xl text-balance">
            Grow faster with marketing that ships — and engineering that holds up
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-brand-100 max-w-2xl leading-relaxed">
            Digitech Solutions combines campaigns, SEO, and design with QA automation, APIs, and WhatsApp
            automation. Built by a software engineer — not a generic agency template.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <CtaButton variant="primary" />
            <CtaButton variant="secondary" href="/services">
              Explore services
            </CtaButton>
          </div>
          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-brand-200">
            <li>✓ SEO & paid ads</li>
            <li>✓ Fast websites</li>
            <li>✓ Custom apps & QA</li>
            <li>✓ {siteConfig.contact.address.full}</li>
          </ul>
        </div>
      </section>

      {/* Services grid */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <SectionHeading
          eyebrow="Services"
          title="Marketing plus engineering — one team in Lahore"
          description="Everything a typical digital agency offers, plus the software skills most don’t."
        />
        <div className="grid lg:grid-cols-2 gap-10">
          <div>
            <h3 className="font-bold text-brand-800 mb-4">Marketing</h3>
            <ul className="grid sm:grid-cols-2 gap-3">
              {marketingServices.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="block h-full rounded-xl border border-brand-100 bg-white p-4 hover:border-accent-400 hover:shadow-md transition-shadow"
                  >
                    <span className="font-semibold text-brand-900 text-sm">{s.title}</span>
                    <p className="text-xs text-brand-600 mt-1 line-clamp-2">{s.shortDescription}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-accent-600 mb-4">Engineering edge</h3>
            <ul className="grid sm:grid-cols-2 gap-3">
              {engineeringServices.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="block h-full rounded-xl border border-brand-800/20 bg-brand-900 text-white p-4 hover:border-accent-400 transition-shadow"
                  >
                    <span className="font-semibold text-sm">{s.title}</span>
                    <p className="text-xs text-brand-200 mt-1 line-clamp-2">{s.shortDescription}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-8 text-center">
          <Link href="/services" className="text-accent-600 font-semibold hover:underline">
            View all services →
          </Link>
        </div>
      </section>

      {/* Why us */}
      <section className="bg-brand-50 border-y border-brand-100">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <SectionHeading
            eyebrow="Why Digitech"
            title="More than a WordPress brochure site"
            description="Typical Lahore agencies stop at posts and plugins. We build funnels, fast pages, and reliable automations."
            align="center"
          />
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: "Engineer-founded",
                body: siteConfig.founder.bio,
              },
              {
                title: "Performance-first web",
                body: "Static and Next.js builds targeting Lighthouse 90+ — faster loads, better SEO, higher conversion.",
              },
              {
                title: "Transparent scope",
                body: "Written deliverables in PKR. Placeholder package prices are labelled until you finalize rates.",
              },
            ].map((card) => (
              <article key={card.title} className="bg-white rounded-2xl p-6 border border-brand-100">
                <h3 className="font-bold text-brand-900">{card.title}</h3>
                <p className="mt-2 text-sm text-brand-600 leading-relaxed">{card.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <SectionHeading title="How we work" description="Simple steps — from WhatsApp hello to measurable results." />
        <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            { n: "1", t: "Free quote", d: "Tell us your goal on WhatsApp or the contact form." },
            { n: "2", t: "Scope", d: "We send deliverables, timeline, and PKR pricing." },
            { n: "3", t: "Build & run", d: "Design, code, campaigns — with regular check-ins." },
            { n: "4", t: "Improve", d: "Reports you can read, then optimize what works." },
          ].map((step) => (
            <li key={step.n} className="relative pl-12">
              <span className="absolute left-0 top-0 flex h-9 w-9 items-center justify-center rounded-full bg-accent-500 text-brand-950 font-bold text-sm">
                {step.n}
              </span>
              <h3 className="font-semibold text-brand-900">{step.t}</h3>
              <p className="text-sm text-brand-600 mt-1">{step.d}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Case study teaser */}
      {featuredCase && (
        <section className="bg-brand-900 text-white">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <p className="text-accent-400 text-sm font-semibold uppercase tracking-wider">Case study</p>
              <h2 className="mt-2 text-2xl sm:text-3xl font-bold">{featuredCase.title}</h2>
              <p className="mt-3 text-brand-200">{featuredCase.summary}</p>
              <p className="mt-2 text-sm text-brand-300">
                Client site:{" "}
                <a href={featuredCase.url} className="text-accent-300 underline" target="_blank" rel="noopener noreferrer">
                  {featuredCase.url}
                </a>
              </p>
              <Link href={`/portfolio/${featuredCase.slug}`} className="inline-block mt-6 text-accent-400 font-semibold hover:underline">
                Read the case study →
              </Link>
            </div>
            <div className="rounded-2xl border border-brand-700 bg-brand-800/50 p-6">
              <p className="text-sm text-brand-300 uppercase tracking-wide">Outcomes</p>
              <ul className="mt-3 space-y-2 text-brand-100">
                {featuredCase.results.map((r) => (
                  <li key={r} className="flex gap-2 text-sm">
                    <span className="text-accent-400">→</span> {r}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* Packages teaser */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <SectionHeading
          eyebrow="Pricing"
          title="Marketing packages (starting prices)"
          description="Placeholder PKR rates — edit in lib/pricing.ts before launch."
        />
        <PricingGrid tiers={marketingPackages} />
        <p className="mt-6 text-center">
          <Link href="/pricing" className="text-accent-600 font-semibold hover:underline">
            See website packages too →
          </Link>
        </p>
      </section>

      {/* Testimonials */}
      <section className="bg-brand-50 border-y border-brand-100">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <SectionHeading
            title="What clients say"
            description="PLACEHOLDER testimonials — replace with approved quotes only."
            align="center"
          />
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <blockquote
                key={i}
                className="bg-white rounded-xl border border-dashed border-amber-300 p-6 text-sm"
              >
                <p className="text-brand-700 italic">&ldquo;{t.quote}&rdquo;</p>
                <footer className="mt-4 text-brand-500 font-medium">
                  — {t.name}, {t.role}
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <SectionHeading title="Frequently asked questions" align="center" />
        <FaqList items={homeFaqs} />
      </section>

      {/* CTA */}
      <section className="border-t border-brand-100 bg-gradient-to-r from-brand-900 to-brand-800 text-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold">Get a free quote today</h2>
          <p className="mt-3 text-brand-200 max-w-xl mx-auto">
            Tell us what you&apos;re building in Lahore — we&apos;ll reply on WhatsApp with next steps.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <CtaButton variant="whatsapp" />
            <CtaButton variant="secondary" href="/contact">
              Use contact form
            </CtaButton>
          </div>
        </div>
      </section>
    </>
  );
}