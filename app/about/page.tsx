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
import { faqJsonLd, breadcrumbJsonLd, teamJsonLd } from "@/lib/json-ld";
import { teamMembers } from "@/lib/team";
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
  title: "About Our Lahore Web & AI Team",
  description:
    "Meet Digitech Solutions in Lahore: an engineer-led web and AI agency for websites, automation and marketing, working with clients around the world.",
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
          ...teamJsonLd(),
        ]}
      />
      <PageHeroLight
        eyebrow="About us"
        title="About Digitech Solutions"
        paragraphs={[
          "A team that speaks growth marketing and production engineering — scoped honestly, delivered with documentation.",
          "We work with startups, SMBs, and established brands around the world when they want one partner for campaigns and code.",
        ]}
        checklist={["Engineer-founded", "Marketing + engineering services", "Quotes from $25/hr after a call"]}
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

      <section className="border-y border-brand-100 bg-white">
        <div className="section-pad mx-auto max-w-6xl">
          <Reveal>
            <SectionHeading
              title="The team"
              description="The people who scope, build, and stay in touch on client work."
              align="center"
            />
          </Reveal>
          <ul className="mt-10 grid gap-5 md:grid-cols-3">
            {teamMembers.map((member, i) => (
              <Reveal as="li" key={member.name} delay={i * 0.04}>
                <GlassCard className="h-full p-6 !bg-white/95">
                  {/* TODO: replace initials with member.photoSrc when a real headshot is available. */}
                  <div
                    className="flex h-14 w-14 items-center justify-center rounded-full bg-accent-500/10 text-sm font-bold text-accent-700"
                    aria-hidden
                  >
                    {member.initials}
                  </div>
                  <h3 className="font-display mt-4 text-lg font-bold text-brand-900">{member.name}</h3>
                  <p className="mt-1 text-sm font-semibold text-accent-700">{member.role}</p>
                  <p className="mt-3 text-sm leading-relaxed text-brand-600">{member.bio}</p>
                  {/* TODO: render a LinkedIn link when member.linkedinUrl is set. */}
                </GlassCard>
              </Reveal>
            ))}
          </ul>
        </div>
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
              <Reveal as="li" key={v.title} delay={i * 0.03}>
                
                  <GlassCard className="h-full p-6 !bg-white/95">
                    <Icon className="h-8 w-8 text-accent-600" aria-hidden />
                    <h3 className="font-display mt-3 font-bold text-brand-900">{v.title}</h3>
                    <p className="mt-2 text-sm text-brand-600">{v.description}</p>
                  </GlassCard>
                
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
              <Reveal as="li" key={item.title} delay={i * 0.03} className="rounded-2xl border border-brand-100 bg-white p-6 shadow-sm">
                
                  <h3 className="font-display font-bold text-brand-900">{item.title}</h3>
                  <p className="mt-2 text-sm text-brand-600">{item.description}</p>
                
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <StatsBand />

      <section className="section-pad mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading title="What we deliver" description="Marketing and engineering services from one team." />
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