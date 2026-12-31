import { buildMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site-config";
import { FaqSection } from "@/components/faq-section";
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
import { HomeProcessSteps } from "@/components/home-process-steps";
import { HomeFeaturedCaseStudy } from "@/components/home-featured-case-study";

export const metadata = buildMetadata({
  title: siteConfig.name,
  description: siteConfig.seo.defaultDescription,
  path: "/",
});

export default function HomePage() {
  const featuredCase = caseStudies.find((c) => c.slug === "taaq-solutions");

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

      <div className="border-t border-brand-100 bg-gradient-to-b from-brand-50/80 to-white">
        <FaqSection
          id="home-faq"
          title="Questions businesses ask us"
          subject="working with Digitech"
          intro="Straight answers on how we quote, deliver, and support marketing and software work. Starting rates are on the How we work page."
          items={homeFaqs}
          showContactCard={false}
        />
      </div>
    </>
  );
}