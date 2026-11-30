import { buildMetadata } from "@/lib/metadata";
import { engineeringServices, marketingServices } from "@/lib/services";
import { SectionHeading } from "@/components/section-heading";
import { CtaButton } from "@/components/cta-button";
import { HeroMesh } from "@/components/decor/hero-mesh";
import { ServiceCardLink } from "@/components/service-card-link";
import { Reveal } from "@/components/motion/reveal";

export const metadata = buildMetadata({
  title: "Services",
  description:
    "Digital marketing, SEO, web design, custom software, QA automation, and WhatsApp AI — Digitech Solutions Lahore.",
  path: "/services",
});

export default function ServicesIndexPage() {
  return (
    <>
      <section className="relative overflow-hidden text-white">
        <div className="absolute inset-0 bg-brand-950" />
        <HeroMesh />
        <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
          <p className="text-xs font-bold uppercase tracking-widest text-accent-300">Capabilities</p>
          <h1 className="font-display mt-3 text-4xl font-bold sm:text-5xl">Services</h1>
          <p className="mt-4 max-w-2xl text-lg text-brand-100">
            Full-funnel marketing for Lahore businesses, plus engineering services most agencies don&apos;t offer.
          </p>
          <CtaButton className="mt-8 shadow-glow-accent" />
        </div>
      </section>
      <section className="section-pad mx-auto max-w-6xl space-y-16">
        <div>
          <Reveal>
            <SectionHeading title="Digital marketing" />
          </Reveal>
          <ul className="grid gap-4 md:grid-cols-2">
            {marketingServices.map((s, i) => (
              <Reveal key={s.slug} delay={i * 0.03}>
                <li className="h-full">
                  <ServiceCardLink service={s} variant="light" index={i} />
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
        <div>
          <Reveal>
            <SectionHeading title="Software & automation" description="Our edge over typical Lahore digital shops." />
          </Reveal>
          <ul className="grid gap-4 md:grid-cols-2">
            {engineeringServices.map((s, i) => (
              <Reveal key={s.slug} delay={i * 0.03}>
                <li className="h-full">
                  <ServiceCardLink service={s} variant="dark" index={i} />
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}