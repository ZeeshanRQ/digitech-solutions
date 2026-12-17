import {
  Bot,
  Braces,
  Clock,
  FileCheck,
  Handshake,
  Layers,
  MessageSquare,
  Server,
  Shield,
  TestTubes,
  Users,
  Workflow,
} from "lucide-react";
import { buildMetadata } from "@/lib/metadata";
import { absoluteUrl } from "@/lib/site-url";
import { bookingCallUrl, whatsappUrl } from "@/lib/site-config";
import { breadcrumbJsonLd } from "@/lib/json-ld";
import { partnershipPhotos } from "@/lib/media";
import {
  partnershipHowWeWork,
  partnershipModels,
  partnershipsCta,
  partnershipsIntro,
  partnershipTechnologies,
} from "@/lib/partnerships-content";
import { JsonLd } from "@/components/json-ld";
import { PageHeroLight } from "@/components/page-hero-light";
import { BreadcrumbsNav } from "@/components/breadcrumbs-nav";
import { SectionHeading } from "@/components/section-heading";
import { GlassCard } from "@/components/glass-card";
import { PhotoBand } from "@/components/photo-band";
import { Reveal } from "@/components/motion/reveal";
import { CtaButton } from "@/components/cta-button";

const quoteWhatsapp = whatsappUrl(
  "Hi Digitech Solutions — I'd like a free quote for a partnership or capacity support.",
);

const partnershipCallHref = bookingCallUrl(
  "Hi Digitech Solutions — I'd like to book a partnership call.",
);

const modelIcons = [Layers, Users, TestTubes, Handshake];
const techIcons = [Braces, Server, Workflow, Bot, TestTubes];
const howIcons = [Shield, Handshake, Clock, FileCheck, MessageSquare];

export const metadata = buildMetadata({
  title: "Technology Partnerships & Offshore Development",
  description:
    "Partner with Digitech Solutions for white-label development, dedicated engineers, and QA support. Help your agency deliver more projects without hiring.",
  path: "/partnerships",
});

export default function PartnershipsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", url: absoluteUrl("/") },
          { name: "Partnerships", url: absoluteUrl("/partnerships") },
        ])}
      />
      <div className="border-b border-brand-100 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-4 sm:px-6">
          <BreadcrumbsNav
            items={[{ label: "Home", href: "/" }, { label: "Partnerships" }]}
          />
        </div>
      </div>
      <PageHeroLight
        eyebrow="Partnerships"
        title="Technology Partnerships & Offshore Development"
        paragraphs={partnershipsIntro}
        checklist={[
          "White-label or named team",
          "Agency keeps the client",
          "Start with a paid pilot",
        ]}
        image={partnershipPhotos.hero}
        primaryCta={{
          label: "Book a partnership call",
          href: partnershipCallHref,
        }}
        secondaryCta={{
          label: "Get a free quote",
          href: quoteWhatsapp,
        }}
      />

      <section className="section-pad mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading
            title="Partnership models"
            description="Pick the model that matches how your agency already delivers — or mix them across projects."
          />
        </Reveal>
        <Reveal className="mt-8" delay={0.04}>
          <PhotoBand image={partnershipPhotos.models} overlay="light" />
        </Reveal>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
          {partnershipModels.map((model, i) => {
            const Icon = modelIcons[i] ?? Handshake;
            return (
              <Reveal as="li" key={model.title} delay={i * 0.03}>
                <GlassCard className="h-full p-6 !bg-white/95">
                  <Icon className="h-8 w-8 text-accent-600" aria-hidden />
                  <h3 className="font-display mt-3 font-bold text-brand-900">
                    {model.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-600">
                    {model.description}
                  </p>
                </GlassCard>
              </Reveal>
            );
          })}
        </ul>
      </section>

      <section className="border-y border-brand-100 bg-brand-50">
        <div className="section-pad mx-auto max-w-6xl">
          <Reveal>
            <SectionHeading
              title="Technologies"
              description="The stacks we use most often when agencies need extra engineering or QA capacity."
            />
          </Reveal>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {partnershipTechnologies.map((tech, i) => {
              const Icon = techIcons[i] ?? Braces;
              return (
                <Reveal as="li" key={tech.name} delay={i * 0.03}>
                  <div className="h-full rounded-2xl border border-brand-100 bg-white p-5 shadow-sm">
                    <Icon className="h-7 w-7 text-accent-600" aria-hidden />
                    <h3 className="font-display mt-3 text-base font-bold text-brand-900">
                      {tech.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-brand-600">
                      {tech.note}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="section-pad mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading
            title="How we work with partners"
            description="Clear rules so your client relationship and delivery standards stay intact."
          />
        </Reveal>
        <Reveal className="mt-8" delay={0.04}>
          <PhotoBand image={partnershipPhotos.trust} overlay="light" />
        </Reveal>
        <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {partnershipHowWeWork.map((step, i) => {
            const Icon = howIcons[i] ?? Shield;
            return (
              <Reveal as="li" key={step.title} delay={i * 0.03}>
                <div className="h-full rounded-2xl border border-brand-100 bg-brand-50/60 p-5">
                  <span className="text-xs font-bold uppercase tracking-widest text-accent-700">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="mt-3 flex items-start gap-3">
                    <Icon
                      className="mt-0.5 h-5 w-5 shrink-0 text-accent-600"
                      aria-hidden
                    />
                    <div>
                      <h3 className="font-display text-base font-bold text-brand-900">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-brand-700">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </ol>
      </section>

      <section className="border-t border-brand-100 bg-brand-50 py-12">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <h2 className="font-display text-2xl font-bold text-brand-900">
            {partnershipsCta.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-brand-700 sm:text-base">
            {partnershipsCta.body}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <CtaButton href={partnershipCallHref}>
              Book a partnership call
            </CtaButton>
            <CtaButton variant="whatsapp" href={quoteWhatsapp}>
              Get a free quote
            </CtaButton>
          </div>
        </div>
      </section>
    </>
  );
}
