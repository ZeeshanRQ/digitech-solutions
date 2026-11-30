import Link from "next/link";
import { CtaButton } from "@/components/cta-button";
import { SectionHeading } from "@/components/section-heading";
import { FaqList } from "@/components/faq-list";
import { PricingGrid } from "@/components/pricing-grid";
import { JsonLd } from "@/components/json-ld";
import { faqJsonLd } from "@/lib/json-ld";
import { homeFaqs } from "@/lib/home-content";
import { formatTestimonialAttribution, homeTestimonials } from "@/lib/testimonials";
import { marketingPackages } from "@/lib/pricing";
import { caseStudies } from "@/lib/case-studies";
import { caseCovers } from "@/lib/media";
import { SiteImage } from "@/components/ui/site-image";
import { HomeHero } from "@/components/home-hero";
import { HomeTealBand } from "@/components/home-teal-band";
import { StatsBand } from "@/components/stats-band";
import { LogoStrip } from "@/components/logo-strip";
import { ServiceCardLink } from "@/components/service-card-link";
import { engineeringServices, marketingServices } from "@/lib/services";
import { Reveal } from "@/components/motion/reveal";
import { GlassCard } from "@/components/glass-card";
import { siteConfig } from "@/lib/site-config";
import { sectionPhotos } from "@/lib/media";
import { PhotoBand } from "@/components/photo-band";

export default function HomePage() {
  const featuredCase = caseStudies.find((c) => !c.isPlaceholder);

  return (
    <>
      <JsonLd data={faqJsonLd(homeFaqs)} />

      <HomeHero />
      <HomeTealBand />

      <section
        id="home-services-section"
        className="relative border-b border-accent-200/20 bg-gradient-to-b from-[#eaf8fa] via-[#f3fbfc] to-white"
      >
        <div className="section-pad mx-auto max-w-6xl">
          <Reveal>
            <SectionHeading
              eyebrow="Services"
              title="Marketing plus engineering — one team in Lahore"
              description="Everything a typical digital agency offers, plus the software skills most don't."
            />
          </Reveal>
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <h3 className="font-display mb-5 text-lg font-bold text-brand-800">Marketing</h3>
              <ul className="grid gap-4 sm:grid-cols-2">
                {marketingServices.map((s, i) => (
                  <Reveal key={s.slug} delay={i * 0.04}>
                    <li className="h-full">
                      <ServiceCardLink service={s} variant="light" index={i} />
                    </li>
                  </Reveal>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-display mb-5 text-lg font-bold text-accent-600">Engineering edge</h3>
              <ul className="grid gap-4 sm:grid-cols-2">
                {engineeringServices.map((s, i) => (
                  <Reveal key={s.slug} delay={i * 0.04}>
                    <li className="h-full">
                      <ServiceCardLink service={s} variant="dark" index={i} />
                    </li>
                  </Reveal>
                ))}
              </ul>
            </div>
          </div>
          <Reveal className="mt-10 text-center">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 font-semibold text-accent-600 hover:gap-3 transition-all"
            >
              View all services <span aria-hidden>→</span>
            </Link>
          </Reveal>
        </div>
      </section>

      <StatsBand />
      <LogoStrip />

      <section className="relative overflow-hidden border-y border-brand-100">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-50 via-white to-brand-50" aria-hidden />
        <div className="section-pad relative mx-auto max-w-6xl">
          <Reveal>
            <SectionHeading
              eyebrow="Why Digitech"
              title="More than a WordPress brochure site"
              description="Typical Lahore agencies stop at posts and plugins. We build funnels, fast pages, and reliable automations."
              align="center"
            />
          </Reveal>
          <Reveal delay={0.05} className="mb-10">
            <PhotoBand image={sectionPhotos.whyUs} overlay="light" />
          </Reveal>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              { title: "Engineer-founded", body: siteConfig.founder.bio },
              {
                title: "Performance-first web",
                body: "Static and Next.js builds targeting Lighthouse 90+ — faster loads, better SEO, higher conversion.",
              },
              {
                title: "Transparent scope",
                body: "Written deliverables in PKR. Starting prices on the site; final scopes after a discovery call.",
              },
            ].map((card, i) => (
              <Reveal key={card.title} delay={i * 0.08}>
                <GlassCard className="h-full p-7 !bg-white/90">
                  <h3 className="font-display text-lg font-bold text-brand-900">{card.title}</h3>
                  <p className="mt-3 text-sm text-brand-600 leading-relaxed">{card.body}</p>
                </GlassCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading title="How we work" description="Simple steps — from WhatsApp hello to measurable results." />
        </Reveal>
        <Reveal delay={0.05} className="mb-10">
          <PhotoBand image={sectionPhotos.process} overlay="light" />
        </Reveal>
        <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { n: "1", t: "Free quote", d: "Tell us your goal on WhatsApp or the contact form." },
            { n: "2", t: "Scope", d: "We send deliverables, timeline, and PKR pricing." },
            { n: "3", t: "Build & run", d: "Design, code, campaigns — with regular check-ins." },
            { n: "4", t: "Improve", d: "Reports you can read, then optimize what works." },
          ].map((step, i) => (
            <Reveal key={step.n} delay={i * 0.06}>
              <li>
                <GlassCard className="relative h-full p-6 pl-14 !bg-white/85">
                  <span className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-accent-400 to-accent-600 text-sm font-bold text-brand-950 shadow-glow-accent">
                    {step.n}
                  </span>
                  <h3 className="font-display font-bold text-brand-900">{step.t}</h3>
                  <p className="mt-2 text-sm text-brand-600">{step.d}</p>
                </GlassCard>
              </li>
            </Reveal>
          ))}
        </ol>
      </section>

      {featuredCase && (
        <section className="relative overflow-hidden text-white">
          <div className="absolute inset-0 bg-brand-950" />
          <MeshBg />
          <div className="section-pad relative mx-auto max-w-6xl">
            <p className="text-xs font-bold uppercase tracking-widest text-accent-400">Case study</p>
            <div className="grid items-center gap-10 lg:grid-cols-2">
              <Reveal>
                <div>
                  <h2 className="font-display mt-2 text-3xl font-bold sm:text-4xl">{featuredCase.title}</h2>
                  <p className="mt-4 text-brand-200 leading-relaxed">{featuredCase.summary}</p>
                  <p className="mt-3 text-sm text-brand-300">
                    Client site:{" "}
                    <a
                      href={featuredCase.url}
                      className="text-accent-300 underline hover:text-accent-200"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {featuredCase.url}
                    </a>
                  </p>
                  <Link
                    href={`/portfolio/${featuredCase.slug}`}
                    className="mt-6 inline-flex font-semibold text-accent-400 hover:underline"
                  >
                    Read the case study →
                  </Link>
                </div>
              </Reveal>
              <Reveal delay={0.1} className="space-y-4">
                {caseCovers[featuredCase.slug] && (
                  <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/15 shadow-xl">
                    <SiteImage image={caseCovers[featuredCase.slug]} fill sizes="(max-width: 1024px) 100vw, 480px" />
                  </div>
                )}
                <GlassCard dark className="p-7 !bg-white/10">
                  <p className="text-xs font-bold uppercase tracking-widest text-brand-300">Outcomes</p>
                  <ul className="mt-4 space-y-3">
                    {featuredCase.results.map((r) => (
                      <li key={r} className="flex gap-3 text-sm text-brand-100">
                        <span className="text-accent-400" aria-hidden>
                          →
                        </span>
                        {r}
                      </li>
                    ))}
                  </ul>
                </GlassCard>
              </Reveal>
            </div>
          </div>
        </section>
      )}

      <section className="section-pad mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading
            eyebrow="Pricing"
            title="Marketing packages (starting prices)"
            description="Starting PKR packages on the pricing page — final quotes follow discovery."
          />
        </Reveal>
        <Reveal delay={0.05}>
          <PricingGrid tiers={marketingPackages} />
        </Reveal>
        <p className="mt-8 text-center">
          <Link href="/pricing" className="font-semibold text-accent-600 hover:underline">
            See website packages too →
          </Link>
        </p>
      </section>

      <section className="border-y border-brand-100 bg-brand-50/80">
        <div className="section-pad mx-auto max-w-6xl">
          <Reveal>
            <SectionHeading
              title="What clients say"
              description="Verified TAAQ Solutions feedback; additional reviews added as clients approve them."
              align="center"
            />
          </Reveal>
          <div className="grid gap-6 md:grid-cols-3">
            {homeTestimonials.map((t, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <GlassCard
                  hover={false}
                  className={`h-full !bg-white/90 p-6 text-sm ${
                    t.isPlaceholder ? "border-dashed border-amber-300/70" : "border border-accent-200/60 ring-1 ring-accent-400/10"
                  }`}
                >
                  <p className="text-brand-700 italic leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
                  <footer className="mt-4 font-medium text-brand-500">{formatTestimonialAttribution(t)}</footer>
                </GlassCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad mx-auto max-w-3xl">
        <Reveal>
          <SectionHeading title="Frequently asked questions" align="center" />
        </Reveal>
        <Reveal delay={0.05}>
          <FaqList items={homeFaqs} />
        </Reveal>
      </section>

      <section className="relative overflow-hidden text-white">
        <FinalCta />
      </section>
    </>
  );
}

function MeshBg() {
  return (
    <div
      className="pointer-events-none absolute inset-0 opacity-60"
      aria-hidden
      style={{
        background:
          "radial-gradient(circle at 30% 40%, rgba(34,211,238,0.15), transparent 50%), radial-gradient(circle at 80% 60%, rgba(6,182,212,0.12), transparent 45%)",
      }}
    />
  );
}

function FinalCta() {
  return (
    <>
      <div className="absolute inset-0 bg-gradient-to-br from-brand-900 via-brand-950 to-brand-900" />
      <div className="section-pad relative mx-auto max-w-6xl text-center">
        <Reveal>
          <h2 className="font-display text-3xl font-bold sm:text-4xl">Get a free quote today</h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-brand-200">
            Tell us what you&apos;re building in Lahore — we&apos;ll reply on WhatsApp with next steps.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <CtaButton variant="whatsapp" />
            <CtaButton variant="secondary" href="/contact" className="!border-white/20 !bg-white/10 !text-white">
              Use contact form
            </CtaButton>
          </div>
        </Reveal>
      </div>
    </>
  );
}