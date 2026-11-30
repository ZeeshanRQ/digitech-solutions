import Link from "next/link";
import type { ServiceDetail } from "@/lib/types";
import { siteConfig } from "@/lib/site-config";
import { serviceJsonLd, faqJsonLd } from "@/lib/json-ld";
import { JsonLd } from "./json-ld";
import { SectionHeading } from "./section-heading";
import { FaqList } from "./faq-list";
import { CtaButton } from "./cta-button";

type ServicePageLayoutProps = {
  service: ServiceDetail;
};

export function ServicePageLayout({ service }: ServicePageLayoutProps) {
  const url = `${siteConfig.url}/services/${service.slug}`;

  return (
  <>
    <JsonLd
      data={[
        serviceJsonLd(service.title, service.metaDescription, url),
        faqJsonLd(service.faqs),
      ]}
    />
    <section className="bg-gradient-to-br from-brand-900 via-brand-800 to-brand-900 text-white">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
        <Link href="/services" className="text-sm text-accent-300 hover:text-accent-200">
          ← All services
        </Link>
        <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-accent-400">
          {service.category === "marketing" ? "Marketing" : "Engineering"}
        </p>
        <h1 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight max-w-3xl">{service.title}</h1>
        <p className="mt-4 text-lg text-brand-100 max-w-2xl leading-relaxed">{service.shortDescription}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <CtaButton />
          <CtaButton variant="secondary" href="/contact">
            Contact form
          </CtaButton>
        </div>
      </div>
    </section>

    <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <div className="grid lg:grid-cols-2 gap-10">
        <div>
          <SectionHeading title="Overview" />
          <p className="text-brand-700 leading-relaxed text-lg">{service.overview}</p>
        </div>
        <div>
          <SectionHeading title="What's included" />
          <ul className="space-y-3">
            {service.includes.map((item) => (
              <li key={item} className="flex gap-3 text-brand-700">
                <span className="mt-1 h-2 w-2 rounded-full bg-accent-500 shrink-0" aria-hidden />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>

    <section className="bg-brand-50 border-y border-brand-100">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <SectionHeading title="Our process" description="The same disciplined flow for marketing and engineering engagements." align="center" />
        <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
          {service.process.map((step) => (
            <li key={step.step} className="bg-white rounded-xl p-5 border border-brand-100">
              <span className="text-accent-600 font-mono text-sm font-bold">{step.step}</span>
              <h3 className="font-semibold text-brand-900 mt-2">{step.title}</h3>
              <p className="text-sm text-brand-600 mt-2">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>

    <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <SectionHeading title="FAQs" align="center" />
      <FaqList items={service.faqs} />
    </section>

    <section className="bg-brand-900 text-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div>
          <h2 className="text-2xl font-bold">Ready for {service.title.toLowerCase()}?</h2>
          <p className="text-brand-200 mt-2">Get a free quote — usually same-day on WhatsApp.</p>
        </div>
        <CtaButton variant="whatsapp" />
      </div>
    </section>
  </>
  );
}