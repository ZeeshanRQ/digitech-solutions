"use client";

import Link from "next/link";
import { AlertTriangle, ArrowRight, CheckCircle2 } from "lucide-react";
import type { ServiceExtendedContent } from "@/lib/service-content/types";
import { getServiceBySlug } from "@/lib/services";
import { serviceDetailSecondaryImages } from "@/lib/media";
import { serviceIconBySlug } from "@/lib/service-icons";
import { deliverableIconAt } from "@/lib/service-deliverable-icons";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/section-heading";
import { FaqSection } from "@/components/faq-section";
import { ServiceProcessTimeline } from "@/components/service-process-timeline";
import { SiteImage } from "@/components/ui/site-image";
import { Layers } from "lucide-react";

type ServiceLongFormProps = {
  content: ServiceExtendedContent;
  serviceName: string;
  serviceSlug: string;
};

export function ServiceLongForm({ content, serviceName, serviceSlug }: ServiceLongFormProps) {
  const related = content.relatedSlugs
    .map((slug) => getServiceBySlug(slug))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  const secondaryImage = serviceDetailSecondaryImages[serviceSlug];
  const whyPoints = content.benefits.slice(0, 4);

  return (
    <>
      <section className="border-b border-brand-100 bg-gradient-to-b from-white to-brand-50/80">
        <div className="section-pad mx-auto max-w-6xl">
          <Reveal>
            <p className="text-xs font-bold uppercase tracking-widest text-accent-600">Overview</p>
          </Reveal>
          <Reveal className="mt-4 max-w-3xl space-y-4 text-base leading-relaxed text-brand-700 sm:text-lg">
            {content.overviewParagraphs.map((para) => (
              <p key={para.slice(0, 48)}>{para}</p>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="section-pad mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading
            title="What's included"
            description="Deliverables you receive, documented and handed over clearly."
          />
        </Reveal>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {content.deliverables.map((item, i) => {
            const Icon = deliverableIconAt(i);
            return (
              <Reveal key={item.title} delay={i * 0.04}>
                <li>
                  <article className="group flex h-full flex-col rounded-2xl border border-brand-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-accent-200/80 hover:shadow-lg hover:shadow-accent-500/10">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-accent-400/25 to-cyan-500/15 text-accent-700 ring-1 ring-accent-300/30 transition group-hover:scale-105">
                      <Icon className="h-5 w-5" aria-hidden strokeWidth={2} />
                    </span>
                    <h3 className="font-display mt-4 text-base font-bold text-brand-900">{item.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-brand-600">{item.description}</p>
                  </article>
                </li>
              </Reveal>
            );
          })}
        </ul>
      </section>

      <section className="border-y border-brand-100 bg-white">
        <div className="section-pad mx-auto max-w-6xl">
          <Reveal>
            <SectionHeading
              title="Who it's for & problems we solve"
              description="If these situations sound familiar, this service is built for you."
            />
          </Reveal>
          <div className="mt-10 grid gap-10 lg:grid-cols-2 lg:items-start">
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-1">
              <div>
                <h3 className="font-display text-lg font-bold text-brand-900">Who it&apos;s for</h3>
                <ul className="mt-4 space-y-3">
                  {content.whoItsFor.map((card, i) => (
                    <Reveal key={card.title} delay={i * 0.03}>
                      <li className="rounded-2xl border border-brand-100 bg-brand-50/60 p-4">
                        <h4 className="font-display text-sm font-bold text-brand-900">{card.title}</h4>
                        <p className="mt-1.5 text-sm leading-relaxed text-brand-600">{card.description}</p>
                      </li>
                    </Reveal>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-brand-900">Problems we solve</h3>
                <ul className="mt-4 space-y-3">
                  {content.mistakes.map((item, i) => (
                    <Reveal key={item.title} delay={i * 0.03}>
                      <li className="flex gap-3 rounded-2xl border border-amber-100/80 bg-amber-50/40 p-4">
                        <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" aria-hidden />
                        <div>
                          <h4 className="font-display text-sm font-bold text-brand-900">{item.title}</h4>
                          <p className="mt-1 text-sm leading-relaxed text-brand-600">{item.description}</p>
                        </div>
                      </li>
                    </Reveal>
                  ))}
                </ul>
              </div>
            </div>
            {secondaryImage ? (
              <Reveal delay={0.06}>
                <div className="relative overflow-hidden rounded-2xl border border-brand-100 shadow-xl shadow-brand-900/10 ring-1 ring-brand-100 lg:sticky lg:top-24">
                  <div className="relative aspect-[4/3] w-full lg:aspect-[3/4]">
                    <SiteImage
                      image={secondaryImage}
                      fill
                      sizes="(max-width: 1024px) 100vw, 420px"
                      className="object-cover"
                    />
                  </div>
                </div>
              </Reveal>
            ) : null}
          </div>
        </div>
      </section>

      <section className="border-y border-brand-100 bg-gradient-to-b from-brand-50 to-white">
        <div className="section-pad mx-auto max-w-6xl">
          <Reveal>
            <SectionHeading
              title="Our process"
              description="How we run the engagement from first call to handover."
              align="center"
            />
          </Reveal>
          <ServiceProcessTimeline steps={content.process} />
        </div>
      </section>

      <section className="relative overflow-hidden bg-brand-950 py-16 text-white sm:py-20">
        <div
          className="pointer-events-none absolute inset-0 opacity-25"
          aria-hidden
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.12) 1px, transparent 0)",
            backgroundSize: "24px 24px",
          }}
        />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal>
            <p className="text-xs font-bold uppercase tracking-widest text-accent-300">Why Digitech</p>
            <h2 className="font-display mt-2 text-2xl font-bold sm:text-3xl">
              Outcomes you can expect — without inflated promises
            </h2>
          </Reveal>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2">
            {whyPoints.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.04}>
                <li className="flex gap-3 rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent-300" aria-hidden />
                  <div>
                    <h3 className="font-display text-base font-bold text-white">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-brand-200">{item.description}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-pad mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading
            title={content.stackLayers?.length ? "Technical scope & tools" : "Tools & technology"}
            description={
              content.stackLayers?.length
                ? "Stack layers we own plus platforms we configure for your engagement."
                : "Logo-free list — we configure what fits your stack."
            }
            align="center"
          />
        </Reveal>
        {content.stackLayers?.length ? (
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {content.stackLayers.map((layer, i) => (
              <Reveal key={layer.title} delay={i * 0.05}>
                <article className="rounded-2xl border border-brand-100 bg-white p-6 shadow-sm">
                  <h3 className="font-display text-lg font-bold text-brand-900">{layer.title}</h3>
                  <p className="mt-2 text-sm text-brand-600">{layer.intro}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {layer.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-brand-200 bg-brand-50 px-3 py-1.5 text-xs font-semibold text-brand-800"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        ) : null}
        <ul className={`flex flex-wrap justify-center gap-2 ${content.stackLayers?.length ? "mt-8" : "mt-8"}`}>
          {content.tools.map((tool) => (
            <li
              key={tool}
              className="rounded-full border border-brand-200 bg-white px-4 py-2 text-sm font-semibold text-brand-800 shadow-sm transition hover:border-accent-300 hover:text-accent-800"
            >
              {tool}
            </li>
          ))}
        </ul>
      </section>

      <section className="border-y border-brand-100 bg-gradient-to-b from-brand-50 to-white">
        <div className="section-pad mx-auto max-w-6xl">
          <Reveal>
            <SectionHeading
              title="Related services"
              description="Other ways we can support your marketing and product."
            />
          </Reveal>
          <ul className="mt-8 grid gap-5 sm:grid-cols-3">
            {related.slice(0, 3).map((s, i) => {
              const Icon = serviceIconBySlug[s.slug] ?? Layers;
              return (
                <Reveal key={s.slug} delay={i * 0.04}>
                  <li>
                    <Link
                      href={`/services/${s.slug}/`}
                      className="group flex h-full flex-col rounded-2xl border border-brand-100 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-accent-200 hover:shadow-lg"
                    >
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent-500/15 text-accent-700">
                        <Icon className="h-5 w-5" aria-hidden />
                      </span>
                      <span className="font-display mt-3 font-bold text-brand-900 group-hover:text-accent-800">
                        {s.title}
                      </span>
                      <span className="mt-2 flex-1 text-xs leading-relaxed text-brand-500 line-clamp-3">
                        {s.shortDescription}
                      </span>
                      <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-accent-600">
                        Explore
                        <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" aria-hidden />
                      </span>
                    </Link>
                  </li>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="border-t border-brand-100 bg-white">
        <FaqSection id={`service-${serviceSlug}-faq`} subject={serviceName.toLowerCase()} items={content.faqs} />
      </section>
    </>
  );
}