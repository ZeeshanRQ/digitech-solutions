"use client";

import Link from "next/link";
import { AlertTriangle, CheckCircle2, Users } from "lucide-react";
import type { ServiceExtendedContent } from "@/lib/service-content/types";
import { getServiceBySlug } from "@/lib/services";
import { getPostBySlug } from "@/lib/blog-posts";
import { relatedBlogPostsByServiceSlug } from "@/lib/service-related-posts";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/section-heading";
import { FaqSection } from "@/components/faq-section";
import { GlassCard } from "@/components/glass-card";
import { ServiceInlineMediaRow } from "@/components/service-inline-media";

type ServiceLongFormProps = {
  content: ServiceExtendedContent;
  serviceName: string;
  serviceSlug: string;
};

export function ServiceLongForm({ content, serviceName, serviceSlug }: ServiceLongFormProps) {
  const related = content.relatedSlugs
    .map((slug) => getServiceBySlug(slug))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  const relatedPosts = (relatedBlogPostsByServiceSlug[serviceSlug] ?? [])
    .map((slug) => getPostBySlug(slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
    .slice(0, 2);

  return (
  <>
    <section className="section-pad mx-auto max-w-6xl">
      <Reveal>
        <h2 className="font-display text-2xl font-bold tracking-tight text-brand-900 sm:text-3xl">
          In-depth overview
        </h2>
      </Reveal>
      <Reveal className="mt-6 max-w-3xl space-y-4 text-base leading-relaxed text-brand-700 sm:text-lg">
        {content.overviewParagraphs.map((para) => (
          <p key={para.slice(0, 48)}>{para}</p>
        ))}
      </Reveal>
      <p className="mt-4 max-w-3xl text-base leading-relaxed text-brand-700">
        Hourly work starts from $25/hr and projects start from $1,000. The final quote follows a call.{" "}
        <Link href="/how-we-work/#typical-engagement" className="font-semibold text-accent-700 hover:underline">
          See typical engagement
        </Link>
        .
      </p>
      {serviceSlug === "hire-developers" ? (
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-brand-700">
          Hiring from the UK?{" "}
          <Link href="/uk/" className="font-semibold text-accent-700 hover:underline">
            How we work with UK businesses
          </Link>{" "}
          covers a morning overlap of about 3–4 hours and quotes in GBP.
        </p>
      ) : null}
      {serviceSlug === "ai-chatbots-whatsapp-automation" ? (
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-brand-700">
          Need LLM features inside your own product?{" "}
          <Link
            href="/services/ai-development-integration/"
            className="font-semibold text-accent-700 hover:underline"
          >
            AI Development & Integration
          </Link>{" "}
          covers RAG, copilots, and agents behind your own app.
        </p>
      ) : null}
      {serviceSlug === "n8n-automation" ? (
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-brand-700">
          Need in-app AI features rather than workflow glue?{" "}
          <Link
            href="/services/ai-development-integration/"
            className="font-semibold text-accent-700 hover:underline"
          >
            AI Development & Integration
          </Link>{" "}
          covers RAG, copilots, and agents behind your own product.
        </p>
      ) : null}
      {serviceSlug === "ai-lead-generation-outreach" ? (
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-brand-700">
          Need the workflow, CRM, or inbound chat on its own?{" "}
          <Link href="/services/n8n-automation/" className="font-semibold text-accent-700 hover:underline">
            n8n & Workflow Automation
          </Link>{" "}
          covers app-to-app glue,{" "}
          <Link href="/services/gohighlevel-crm/" className="font-semibold text-accent-700 hover:underline">
            GoHighLevel CRM & Funnels
          </Link>{" "}
          covers pipeline follow-up, and{" "}
          <Link
            href="/services/ai-chatbots-whatsapp-automation/"
            className="font-semibold text-accent-700 hover:underline"
          >
            AI Chatbots & WhatsApp Automation
          </Link>{" "}
          covers people who already messaged you.
        </p>
      ) : null}
      {serviceSlug === "ai-development-integration" ? (
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-brand-700">
          Customer WhatsApp replies belong on{" "}
          <Link
            href="/services/ai-chatbots-whatsapp-automation/"
            className="font-semibold text-accent-700 hover:underline"
          >
            AI Chatbots & WhatsApp Automation
          </Link>
          . Product builds pair with{" "}
          <Link
            href="/services/full-stack-web-development/"
            className="font-semibold text-accent-700 hover:underline"
          >
            Full-Stack Web Development
          </Link>
          , and app-to-app glue often fits{" "}
          <Link href="/services/n8n-automation/" className="font-semibold text-accent-700 hover:underline">
            n8n & Workflow Automation
          </Link>
          .
        </p>
      ) : null}
    </section>

    <ServiceInlineMediaRow slug={serviceSlug} blockIndex={0} className="!pt-4" align="start" />

    {content.stackLayers?.length ? (
      <section className="border-y border-brand-100 bg-gradient-to-b from-brand-50 to-white">
        <div className="section-pad mx-auto max-w-6xl">
          <Reveal>
            <SectionHeading
              title="How we build full-stack"
              description="One team owns the interface and the server — aligned contracts, shared quality bar, and no handoff gaps."
              align="center"
            />
          </Reveal>
          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            {content.stackLayers.map((layer, i) => (
              <Reveal key={layer.title} delay={i * 0.05}>
                <GlassCard className="h-full p-7 !bg-white/95">
                  <h3 className="font-display text-xl font-bold text-brand-900">{layer.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-600">{layer.intro}</p>
                  <ul className="mt-4 space-y-2 text-sm text-brand-700">
                    {layer.items.map((item) => (
                      <li key={item} className="flex gap-2">
                        <span className="text-accent-500" aria-hidden>
                          ✓
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </GlassCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    ) : null}

    <section className="border-y border-brand-100 bg-gradient-to-b from-brand-50 to-white">
      <div className="section-pad mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading
            title="Who it's for"
            description="Teams and situations where this service makes the most difference."
          />
        </Reveal>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {content.whoItsFor.map((card, i) => (
            <Reveal as="li" key={card.title} delay={i * 0.04} className="h-full">
              
                <GlassCard className="flex h-full flex-col gap-3 p-6 !bg-white/95">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent-500/15 text-accent-700">
                    <Users className="h-5 w-5" aria-hidden />
                  </span>
                  <h3 className="font-display text-base font-bold text-brand-900">{card.title}</h3>
                  <p className="text-sm leading-relaxed text-brand-600">{card.description}</p>
                </GlassCard>
              
            </Reveal>
          ))}
        </ul>
      </div>
    </section>

    <section className="section-pad mx-auto max-w-6xl">
      <Reveal>
        <SectionHeading title="What's included" description="Deliverables you receive, documented and handed over clearly." />
      </Reveal>
      <ul className="mt-8 grid gap-4 sm:grid-cols-2">
        {content.deliverables.map((item, i) => (
          <Reveal as="li" key={item.title} delay={i * 0.03}>
            
              <GlassCard className="h-full p-6 !bg-white/90">
                <h3 className="font-display text-base font-bold text-brand-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-600">{item.description}</p>
              </GlassCard>
            
          </Reveal>
        ))}
      </ul>
    </section>

    <ServiceInlineMediaRow slug={serviceSlug} blockIndex={1} />

    <section className="border-y border-accent-200/25 bg-gradient-to-b from-[#eaf8fa] via-white to-brand-50">
      <div className="section-pad mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading title="Tools & platforms we use" description="Logo-free list — we configure what fits your stack." align="center" />
        </Reveal>
        <ul className="mt-8 flex flex-wrap justify-center gap-2">
          {content.tools.map((tool) => (
            <li
              key={tool}
              className="rounded-full border border-brand-200 bg-white px-4 py-2 text-sm font-semibold text-brand-800 shadow-sm"
            >
              {tool}
            </li>
          ))}
        </ul>
      </div>
    </section>

    <section className="section-pad mx-auto max-w-6xl">
      <Reveal>
        <SectionHeading title="Our process" description="How we run the engagement from first call to handover." align="center" />
      </Reveal>
      <ol className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {content.process.map((step, i) => (
          <Reveal as="li" key={step.step} delay={i * 0.04}>
            
              <GlassCard className="h-full p-6 !bg-white/90">
                <span className="font-mono text-sm font-bold text-accent-600">{step.step}</span>
                <h3 className="font-display mt-2 text-lg font-bold text-brand-900">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-600">{step.description}</p>
              </GlassCard>
            
          </Reveal>
        ))}
      </ol>
    </section>

    <ServiceInlineMediaRow slug={serviceSlug} blockIndex={2} />

    <section className="border-y border-brand-100 bg-white">
      <div className="section-pad mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading title="Benefits & outcomes" description="What improves when the work is done properly — without inflated promises." />
        </Reveal>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {content.benefits.map((item, i) => (
            <Reveal as="li" key={item.title} delay={i * 0.03}>
              
                <GlassCard className="flex h-full gap-3 p-5 !bg-white/95">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent-600" aria-hidden />
                  <div>
                    <h3 className="font-display text-sm font-bold text-brand-900">{item.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-brand-600">{item.description}</p>
                  </div>
                </GlassCard>
              
            </Reveal>
          ))}
        </ul>
      </div>
    </section>

    <section className="section-pad mx-auto max-w-6xl">
      <Reveal>
        <SectionHeading title="Common mistakes we help you avoid" />
      </Reveal>
      <ul className="mt-8 space-y-4">
        {content.mistakes.map((item, i) => (
          <Reveal as="li" key={item.title} delay={i * 0.03}>
            
              <GlassCard className="flex gap-4 p-5 !bg-brand-50/80">
                <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" aria-hidden />
                <div>
                  <h3 className="font-display text-base font-bold text-brand-900">{item.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-brand-600">{item.description}</p>
                </div>
              </GlassCard>
            
          </Reveal>
        ))}
      </ul>
    </section>

    <section className="border-y border-brand-100 bg-gradient-to-b from-brand-50 to-white">
      <FaqSection
        id={`service-${serviceSlug}-faq`}
        subject={serviceName}
        items={content.faqs}
      />
    </section>

    <section className="section-pad mx-auto max-w-6xl">
      <Reveal>
        <SectionHeading title="Related services" description="Other ways we can support your marketing and product." />
      </Reveal>
      <ul className="mt-6 grid gap-4 sm:grid-cols-3">
        {related.slice(0, 3).map((s) => (
          <li key={s.slug}>
            <Link
              href={`/services/${s.slug}/`}
              className="block rounded-2xl border border-brand-100 bg-white p-5 text-sm font-semibold text-brand-800 shadow-sm transition hover:border-accent-300 hover:text-accent-700"
            >
              {s.title}
              <span className="mt-2 block text-xs font-normal text-brand-500 line-clamp-2">{s.shortDescription}</span>
            </Link>
          </li>
        ))}
      </ul>
      {relatedPosts.length ? (
        <>
          <Reveal className="mt-12">
            <SectionHeading title="Related reading" description="Guides from our blog that pair with this service." />
          </Reveal>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {relatedPosts.map((post) => (
              <li key={post.slug}>
                <Link
                  href={`/blog/${post.slug}/`}
                  className="block rounded-2xl border border-brand-100 bg-white p-5 text-sm font-semibold text-brand-800 shadow-sm transition hover:border-accent-300 hover:text-accent-700"
                >
                  {post.title}
                  <span className="mt-2 block text-xs font-normal text-brand-500 line-clamp-2">{post.excerpt}</span>
                </Link>
              </li>
            ))}
          </ul>
        </>
      ) : null}
    </section>
  </>
  );
}