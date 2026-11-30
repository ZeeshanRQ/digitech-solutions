import { CtaButton } from "@/components/cta-button";
import { SectionHeading } from "@/components/section-heading";
import { FaqList } from "@/components/faq-list";
import { EngagementModelsSection } from "@/components/engagement-models-section";
import { JsonLd } from "@/components/json-ld";
import { faqJsonLd } from "@/lib/json-ld";
import { homeFaqs } from "@/lib/home-content";
import { HomeInsightsSection } from "@/components/home-insights-section";
import { HomeTestimonials } from "@/components/home-testimonials";
import { caseStudies } from "@/lib/case-studies";
import { HomeHero } from "@/components/home-hero";
import { HomeTealBand } from "@/components/home-teal-band";
import { StatsBand } from "@/components/stats-band";
import { LogoStrip } from "@/components/logo-strip";
import { HomeServicesSection } from "@/components/home-services-section";
import { HomeWhyChoose } from "@/components/home-why-choose";
import { Reveal } from "@/components/motion/reveal";
import { HomeProcessSteps } from "@/components/home-process-steps";
import { HomeFeaturedCaseStudy } from "@/components/home-featured-case-study";

export default function HomePage() {
  const featuredCase = caseStudies.find((c) => !c.isPlaceholder);

  return (
    <>
      <JsonLd data={faqJsonLd(homeFaqs)} />

      <HomeHero />
      <LogoStrip />
      <HomeTealBand />

      <HomeServicesSection />

      <HomeWhyChoose />

      <HomeTestimonials />

      <HomeInsightsSection />

      <StatsBand />

      <HomeProcessSteps />

      {featuredCase && <HomeFeaturedCaseStudy study={featuredCase} />}

      <EngagementModelsSection compact />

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