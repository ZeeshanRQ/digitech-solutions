import Link from "next/link";
import {
  Eye,
  Handshake,
  MessageCircle,
  Shield,
  Sparkles,
  Zap,
} from "lucide-react";
import { buildMetadata } from "@/lib/metadata";
import {
  aboutFaqs,
  aboutMission,
  aboutStoryParagraphs,
  aboutValues,
  aboutVision,
  whyChooseDigitech,
} from "@/lib/about-content";
import { services } from "@/lib/services";
import { sectionPhotos } from "@/lib/media";
import { faqJsonLd, breadcrumbJsonLd } from "@/lib/json-ld";
import { siteConfig } from "@/lib/site-config";
import { JsonLd } from "@/components/json-ld";
import { PageHeroLight } from "@/components/page-hero-light";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/section-heading";
import { GlassCard } from "@/components/glass-card";
import { StatsBand } from "@/components/stats-band";
import { AboutTestimonialsStrip } from "@/components/about-testimonials-strip";
import { FaqSection } from "@/components/faq-section";

const valueIcons = [Shield, Handshake, MessageCircle, Sparkles, Zap, Eye];

export const metadata = buildMetadata({
  title: "About Digitech Solutions",
  description:
    "Engineer-founded marketing and software agency in Lahore — honest scope, 13 services, clients in Pakistan and worldwide.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={[
          faqJsonLd(aboutFaqs),
          breadcrumbJsonLd([
            { name: "Home", url: siteConfig.url },
            { name: "About", url: `${siteConfig.url}/about` },
          ]),
        ]}
      />
      <PageHeroLight
        eyebrow="About us"
        title="About Digitech Solutions"
        paragraphs={[
          "A Lahore team that speaks growth marketing and production engineering — scoped honestly, delivered with documentation.",
          "We work with startups, SMBs, and established brands in Pakistan and abroad when they want one partner for campaigns and code.",
        ]}
        checklist={["Engineer-founded", "13 marketing + engineering services", "Custom quotes, no fixed list"]}
        image={sectionPhotos.aboutHero}
      />

      <section className="section-pad mx-auto max-w-3xl">
        <Reveal>
          <SectionHeading title="Our story" />
        </Reveal>
        <Reveal className="mt-6 space-y-4 text-base leading-relaxed text-brand-700 sm:text-lg">
          {aboutStoryParagraphs.map((p) => (
            <p key={p.slice(0, 48)}>{p}</p>
          ))}
        </Reveal>
      </section>

      <section className="border-y border-brand-100 bg-gradient-to-b from-brand-50 to-white">
        <div className="section-pad mx-auto grid max-w-6xl gap-6 sm:grid-cols-2">
          <Reveal>
            <GlassCard className="h-full p-8 !bg-white/95">
              <h2 className="font-display text-xl font-bold text-brand-900">{aboutMission.title}</h2>
              <p className="mt-3 text-brand-600 leading-relaxed">{aboutMission.description}</p>
            </GlassCard>
          </Reveal>
          <Reveal delay={0.05}>
            <GlassCard className="h-full p-8 !bg-white/95">
              <h2 className="font-display text-xl font-bold text-brand-900">{aboutVision.title}</h2>
              <p className="mt-3 text-brand-600 leading-relaxed">{aboutVision.description}</p>
            </GlassCard>
          </Reveal>
        </div>
      </section>

      <section className="section-pad mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading title="Our values" align="center" />
        </Reveal>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {aboutValues.map((v, i) => {
            const Icon = valueIcons[i] ?? Sparkles;
            return (
              <Reveal key={v.title} delay={i * 0.03}>
                <li>
                  <GlassCard className="h-full p-6 !bg-white/95">
                    <Icon className="h-8 w-8 text-accent-600" aria-hidden />
                    <h3 className="font-display mt-3 font-bold text-brand-900">{v.title}</h3>
                    <p className="mt-2 text-sm text-brand-600">{v.description}</p>
                  </GlassCard>
                </li>
              </Reveal>
            );
          })}
        </ul>
      </section>

      <section className="border-y border-accent-200/20 bg-gradient-to-b from-[#eaf8fa] to-white">
        <div className="section-pad mx-auto max-w-6xl">
          <Reveal>
            <SectionHeading title="Why businesses choose Digitech" align="center" />
          </Reveal>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {whyChooseDigitech.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.03}>
                <li className="rounded-2xl border border-brand-100 bg-white p-6 shadow-sm">
                  <h3 className="font-display font-bold text-brand-900">{item.title}</h3>
                  <p className="mt-2 text-sm text-brand-600">{item.description}</p>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <StatsBand />

      <section className="section-pad mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading title="What we deliver" description="13 services across marketing and engineering." />
        </Reveal>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <li key={s.slug}>
              <Link
                href={`/services/${s.slug}`}
                className="block rounded-xl border border-brand-100 bg-white px-4 py-3 text-sm font-semibold text-brand-800 transition hover:border-accent-300 hover:text-accent-700"
              >
                {s.title}
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-8 text-center">
          <Link href="/services" className="font-semibold text-accent-600 hover:underline">
            View all services →
          </Link>
        </div>
      </section>

      <AboutTestimonialsStrip />

      <section className="border-t border-brand-100 bg-gradient-to-b from-brand-50 to-white">
        <FaqSection subject="Digitech Solutions" items={aboutFaqs} id="about-faq" />
      </section>
    </>
  );
}