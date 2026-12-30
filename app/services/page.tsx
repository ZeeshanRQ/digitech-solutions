import { buildMetadata } from "@/lib/metadata";
import { engineeringServices, marketingServices } from "@/lib/services";
import { SectionHeading } from "@/components/section-heading";
import { ServicesPageHero } from "@/components/services-page-hero";
import { ServicesIndexCard } from "@/components/services-index-card";
import { HomeProcessSteps } from "@/components/home-process-steps";
import { servicesPageFaqs } from "@/lib/services-page-content";
import { Reveal } from "@/components/motion/reveal";
import { FaqSection } from "@/components/faq-section";
import { JsonLd } from "@/components/json-ld";
import { absoluteUrl } from "@/lib/site-url";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/json-ld";

export const metadata = buildMetadata({
  title: "Web, AI and Marketing Services",
  description:
    "Browse Digitech Solutions services: websites, Next.js, AI agents, lead outreach, n8n automation, SEO, paid ads and WhatsApp tools for global clients.",
  path: "/services",
});

export default function ServicesIndexPage() {
  return (
    <>
      <JsonLd data={[faqJsonLd(servicesPageFaqs), breadcrumbJsonLd([
            { name: "Home", url: absoluteUrl("/") },
            { name: "Services", url: absoluteUrl("/services") },
          ])]} />
      <ServicesPageHero />

      <section className="section-pad mx-auto max-w-6xl space-y-14">
        <div>
          <Reveal>
            <SectionHeading
              title="Software & engineering"
              description="Build, test, and integrate — the layer behind reliable sites and products."
            />
          </Reveal>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {engineeringServices.map((s, i) => (
              <Reveal as="li" key={s.slug} delay={i * 0.03} className="h-full">
                
                  <ServicesIndexCard service={s} />
                
              </Reveal>
            ))}
          </ul>
        </div>

        <div>
          <Reveal>
            <SectionHeading title="Digital marketing" description="Campaigns, content, and visibility — scoped to your market." />
          </Reveal>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {marketingServices.map((s, i) => (
              <Reveal as="li" key={s.slug} delay={i * 0.03} className="h-full">
                
                  <ServicesIndexCard service={s} />
                
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <div className="border-t border-brand-100 bg-brand-50/40">
        <HomeProcessSteps compact />
      </div>

      <div className="border-t border-brand-100 bg-white">
        <FaqSection id="services-faq" subject="our services" items={servicesPageFaqs} />
      </div>
    </>
  );
}