import Link from "next/link";
import type { ServiceDetail } from "@/lib/types";
import type { ServiceExtendedContent } from "@/lib/service-content/types";
import { siteConfig } from "@/lib/site-config";
import { BreadcrumbsNav } from "@/components/breadcrumbs-nav";
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from "@/lib/json-ld";
import { absoluteUrl } from "@/lib/site-url";
import { serviceIconBySlug } from "@/lib/service-icons";
import { getServiceContent } from "@/lib/service-content";
import { Layers } from "lucide-react";
import { JsonLd } from "./json-ld";
import { CtaButton } from "./cta-button";
import { HeroMesh } from "./decor/hero-mesh";
import { FlowLines } from "./decor/flow-lines";
import { SiteImage } from "./ui/site-image";
import { serviceHubImages } from "@/lib/media";
import { ServiceLongForm } from "./service-long-form";
import { notFound } from "next/navigation";

type ServicePageLayoutProps = {
  service: ServiceDetail;
};

export function ServicePageLayout({ service }: ServicePageLayoutProps) {
  const content = getServiceContent(service.slug);
  if (!content) notFound();

  const url = absoluteUrl(`/services/${service.slug}`);
  const Icon = serviceIconBySlug[service.slug] ?? Layers;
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
      <section className="relative overflow-hidden text-white">
        <div className="absolute inset-0 bg-brand-950" />
        <HeroMesh />
        <FlowLines className="right-8 top-16 w-72 opacity-40" />
        <ServiceHeroGrid service={service} content={content} Icon={Icon} headerImage={headerImage} />
      </section>

      <ServiceLongForm content={content} serviceName={service.title} serviceSlug={service.slug} />

      <section className="relative overflow-hidden text-white">
        <div className="absolute inset-0 bg-brand-950" />
        <HeroMesh />
        <div className="relative mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 py-14 sm:flex-row sm:items-center sm:px-6">
          <div>
            <h2 className="font-display text-2xl font-bold sm:text-3xl">Ready for {service.title.toLowerCase()}?</h2>
            <p className="mt-2 text-brand-200">Get a free quote — usually same-day on WhatsApp.</p>
          </div>
          <CtaButton variant="whatsapp" className="shadow-glow-accent" />
        </div>
      </section>
    </>
  );
}

function ServiceHeroGrid({
  service,
  content,
  Icon,
  headerImage,
}: {
  service: ServiceDetail;
  content: ServiceExtendedContent;
  Icon: typeof Layers;
  headerImage?: (typeof serviceHubImages)[string];
}) {
  return (
    <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-2">
      <div className="flex max-w-xl flex-col items-start">
        <div className="mb-5 w-full">
          <BreadcrumbsNav
            items={[
              { label: "Home", href: "/" },
              { label: "Services", href: "/services" },
              { label: content.seoTitle },
            ]}
          />
        </div>
        <div
          className="mb-5 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-accent-500/20 text-accent-300 ring-1 ring-accent-400/40"
          aria-hidden
        >
          <Icon className="h-7 w-7" strokeWidth={2} />
        </div>
        <p className="text-xs font-bold uppercase tracking-widest text-accent-400">
          {service.category === "marketing" ? "Marketing" : "Engineering"}
        </p>
        <h1 className="font-display mt-2 max-w-3xl text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
          {content.seoTitle}
        </h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-brand-100">{service.shortDescription}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <CtaButton className="shadow-glow-accent" />
          <CtaButton
            variant="secondary"
            href="/contact"
            className="!border-white/20 !bg-white/10 !text-white hover:!bg-white/15"
          >
            Contact form
          </CtaButton>
        </div>
      </div>
      {headerImage ? <ServiceHeroImage headerImage={headerImage} /> : null}
    </div>
  );
}

function ServiceHeroImage({ headerImage }: { headerImage: (typeof serviceHubImages)[string] }) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/15 shadow-2xl ring-1 ring-accent-400/20">
      <div className="relative aspect-[4/3] w-full">
        <SiteImage image={headerImage} priority fill sizes="(max-width: 1024px) 100vw, 480px" />
      </div>
    </div>
  );
}