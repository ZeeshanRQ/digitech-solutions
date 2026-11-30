import Link from "next/link";
import type { ServiceDetail } from "@/lib/types";
import { siteConfig } from "@/lib/site-config";
import { serviceJsonLd, faqJsonLd } from "@/lib/json-ld";
import { serviceIconBySlug } from "@/lib/service-icons";
import { Layers } from "lucide-react";
import { JsonLd } from "./json-ld";
import { SectionHeading } from "./section-heading";
import { FaqList } from "./faq-list";
import { CtaButton } from "./cta-button";
import { HeroMesh } from "./decor/hero-mesh";
import { FlowLines } from "./decor/flow-lines";
import { GlassCard } from "./glass-card";
import { SiteImage } from "./ui/site-image";
import { serviceHubImages } from "@/lib/media";

type ServicePageLayoutProps = {
  service: ServiceDetail;
};

export function ServicePageLayout({ service }: ServicePageLayoutProps) {
  const url = `${siteConfig.url}/services/${service.slug}`;
  const Icon = serviceIconBySlug[service.slug] ?? Layers;
  const headerImage = serviceHubImages[service.slug];

  return (
    <>
      <JsonLd data={[serviceJsonLd(service.title, service.metaDescription, url), faqJsonLd(service.faqs)]} />
      <section className="relative overflow-hidden text-white">
        <div className="absolute inset-0 bg-brand-950" />
        <HeroMesh />
        <FlowLines className="right-8 top-16 w-72 opacity-40" />
        <ServiceHeroGrid service={service} Icon={Icon} headerImage={headerImage} />
      </section>

      <section className="section-pad mx-auto max-w-6xl">
        <div className="grid gap-10 lg:grid-cols-2">
          <OverviewBlock service={service} />
          <GlassCard className="p-7 !bg-white/90">
            <SectionHeading title="What's included" />
            <ul className="space-y-3 -mt-4">
              {service.includes.map((item) => (
                <li key={item} className="flex gap-3 text-brand-700">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-500" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </GlassCard>
        </div>
      </section>

      <section className="border-y border-brand-100 bg-gradient-to-b from-brand-50 to-white">
        <ProcessBlock service={service} />
      </section>

      <section className="section-pad mx-auto max-w-3xl">
        <SectionHeading title="FAQs" align="center" />
        <FaqList items={service.faqs} />
      </section>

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
  Icon,
  headerImage,
}: {
  service: ServiceDetail;
  Icon: typeof Layers;
  headerImage?: (typeof serviceHubImages)[string];
}) {
  return (
    <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-2">
      <div className="flex max-w-xl flex-col items-start">
        <Link
          href="/services"
          className="mb-5 block w-full text-sm font-semibold text-accent-300 hover:text-accent-200"
        >
          ← All services
        </Link>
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
          {service.title}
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
      {headerImage && (
        <ServiceHeroImage headerImage={headerImage} />
      )}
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

function OverviewBlock({ service }: { service: ServiceDetail }) {
  return (
    <div>
      <SectionHeading title="Overview" />
      <p className="-mt-6 text-lg leading-relaxed text-brand-700">{service.overview}</p>
    </div>
  );
}

function ProcessBlock({ service }: { service: ServiceDetail }) {
  return (
    <div className="section-pad mx-auto max-w-6xl">
      <SectionHeading
        title="Our process"
        description="The same disciplined flow for marketing and engineering engagements."
        align="center"
      />
      <ol className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {service.process.map((step) => (
          <li key={step.step}>
            <GlassCard className="h-full p-5 !bg-white/90">
              <span className="font-mono text-sm font-bold text-accent-600">{step.step}</span>
              <h3 className="font-display mt-2 font-bold text-brand-900">{step.title}</h3>
              <p className="mt-2 text-sm text-brand-600">{step.description}</p>
            </GlassCard>
          </li>
        ))}
      </ol>
    </div>
  );
}