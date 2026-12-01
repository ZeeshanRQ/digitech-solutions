import type { ServiceDetail } from "@/lib/types";
import { siteConfig } from "@/lib/site-config";
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from "@/lib/json-ld";
import { absoluteUrl } from "@/lib/site-url";
import { getServiceContent } from "@/lib/service-content";
import { serviceHubImages } from "@/lib/media";
import { JsonLd } from "./json-ld";
import { CtaButton } from "./cta-button";
import { ServiceLongForm } from "./service-long-form";
import { ServiceHeroSection } from "./service-hero-section";
import { notFound } from "next/navigation";

type ServicePageLayoutProps = {
  service: ServiceDetail;
};

export function ServicePageLayout({ service }: ServicePageLayoutProps) {
  const content = getServiceContent(service.slug);
  if (!content) notFound();

  const url = absoluteUrl(`/services/${service.slug}`);
  const headerImage = serviceHubImages[service.slug];
  const description = content.metaDescription;

  return (
    <>
      <JsonLd
        data={[
          serviceJsonLd(service.title, description, url),
          faqJsonLd(content.faqs),
          breadcrumbJsonLd([
            { name: "Home", url: absoluteUrl("/") },
            { name: "Services", url: absoluteUrl("/services") },
            { name: content.seoTitle, url },
          ]),
        ]}
      />

      <ServiceHeroSection service={service} content={content} headerImage={headerImage} />

      <ServiceLongForm content={content} serviceName={service.title} serviceSlug={service.slug} />

      <section className="relative overflow-hidden text-white">
        <div
          className="absolute inset-0 bg-gradient-to-r from-brand-950 via-cyan-900 to-accent-700"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          aria-hidden
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.2) 1px, transparent 0)",
            backgroundSize: "20px 20px",
          }}
        />
        <div className="relative mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-4 py-16 sm:flex-row sm:items-center sm:px-6 sm:py-20">
          <div className="max-w-xl">
            <p className="text-xs font-bold uppercase tracking-widest text-accent-200">Next step</p>
            <h2 className="font-display mt-2 text-2xl font-bold sm:text-3xl lg:text-4xl">
              Ready for {service.title.toLowerCase()}?
            </h2>
            <p className="mt-3 text-base leading-relaxed text-brand-100">
              Message us on WhatsApp for a free quote — we usually reply the same day. Based in{" "}
              {siteConfig.contact.address.full}, working with clients in Pakistan and abroad.
            </p>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <CtaButton className="shadow-glow-accent w-full sm:w-auto" />
            <CtaButton variant="whatsapp" className="w-full sm:w-auto">
              WhatsApp us
            </CtaButton>
          </div>
        </div>
      </section>
    </>
  );
}