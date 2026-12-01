"use client";

import { Layers } from "lucide-react";
import type { ServiceDetail } from "@/lib/types";
import type { ServiceExtendedContent } from "@/lib/service-content/types";
import type { SiteImage } from "@/lib/media";
import { serviceIconBySlug } from "@/lib/service-icons";
import { BreadcrumbsNav } from "@/components/breadcrumbs-nav";
import { CtaButton } from "@/components/cta-button";
import { HeroCheckList } from "@/components/hero-check-list";
import { Reveal } from "@/components/motion/reveal";
import { SiteImage as SiteImageComponent } from "@/components/ui/site-image";
import { serviceHeroTrustTicks } from "@/lib/service-trust-ticks";

type ServiceHeroSectionProps = {
  service: ServiceDetail;
  content: ServiceExtendedContent;
  headerImage?: SiteImage;
};

export function ServiceHeroSection({ service, content, headerImage }: ServiceHeroSectionProps) {
  const Icon = serviceIconBySlug[service.slug] ?? Layers;
  const categoryLabel = service.category === "marketing" ? "Marketing" : "Engineering";

  return (
    <section className="relative overflow-hidden text-white">
      <div
        className="absolute inset-0 bg-gradient-to-br from-brand-950 via-[#0f3d52] to-cyan-800"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        aria-hidden
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.14) 1px, transparent 0)",
          backgroundSize: "22px 22px",
        }}
      />
      <div
        className="pointer-events-none absolute -right-24 -top-32 h-80 w-80 rounded-full bg-cyan-400/20 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -bottom-20 left-0 h-64 w-64 rounded-full bg-accent-500/15 blur-3xl"
        aria-hidden
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 sm:py-16 lg:grid-cols-2 lg:gap-12 lg:py-20">
        <div className="flex max-w-xl flex-col items-start">
          <Reveal>
            <div className="mb-5 w-full">
              <BreadcrumbsNav
                items={[
                  { label: "Home", href: "/" },
                  { label: "Services", href: "/services" },
                  { label: content.seoTitle },
                ]}
                className="[&_a]:!text-accent-200 [&_a:hover]:!text-white [&_ol]:!text-brand-200 [&_span]:!text-white"
              />
            </div>
            <div
              className="mb-5 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-accent-200 ring-1 ring-white/20 backdrop-blur-sm"
              aria-hidden
            >
              <Icon className="h-7 w-7" strokeWidth={2} />
            </div>
            <p className="text-xs font-bold uppercase tracking-widest text-accent-300">{categoryLabel}</p>
            <h1 className="font-display mt-2 text-3xl font-bold tracking-tight sm:text-4xl lg:text-[2.65rem] lg:leading-tight">
              {content.seoTitle}
            </h1>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-brand-100">{service.shortDescription}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <CtaButton className="shadow-glow-accent" />
              <CtaButton variant="whatsapp">WhatsApp us</CtaButton>
            </div>
            <HeroCheckList items={[...serviceHeroTrustTicks]} variant="dark" />
          </Reveal>
        </div>

        {headerImage ? (
          <Reveal delay={0.08} className="relative lg:justify-self-end">
            <div className="relative overflow-hidden rounded-2xl border border-white/20 bg-brand-950/40 p-1.5 shadow-2xl shadow-black/30 ring-1 ring-accent-400/25 backdrop-blur-sm">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl">
                <SiteImageComponent
                  image={headerImage}
                  priority
                  fill
                  sizes="(max-width: 1024px) 100vw, 480px"
                  className="object-cover"
                />
              </div>
              <span className="absolute -bottom-3 right-4 z-10 rounded-full border border-white/30 bg-gradient-to-r from-brand-950/95 to-brand-900/95 px-4 py-2 text-xs font-semibold text-white shadow-xl backdrop-blur-md sm:right-6">
                {categoryLabel} · Lahore
              </span>
              <span className="absolute left-4 top-4 z-10 rounded-full bg-accent-400/95 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wide text-brand-950 shadow-lg">
                Free quote
              </span>
            </div>
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}