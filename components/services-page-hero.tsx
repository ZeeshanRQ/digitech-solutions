import { CtaButton } from "@/components/cta-button";
import { HeroCheckList } from "@/components/hero-check-list";
import { Reveal } from "@/components/motion/reveal";
import { SiteImage } from "@/components/ui/site-image";
import { sectionPhotos } from "@/lib/media";

export function ServicesPageHero() {
  return (
    <section className="relative overflow-hidden border-b border-brand-100 bg-gradient-to-b from-[#edf6f9] via-white to-brand-50">
      <div
        className="pointer-events-none absolute inset-0 opacity-50"
        aria-hidden
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 30%, rgba(34,211,238,0.1), transparent 45%), radial-gradient(circle at 90% 20%, rgba(6,182,212,0.08), transparent 40%)",
        }}
      />
      <div className="relative mx-auto grid max-w-6xl items-center gap-8 px-4 py-12 sm:px-6 sm:py-14 lg:grid-cols-2 lg:gap-12">
        <Reveal>
          <p className="text-xs font-bold uppercase tracking-widest text-accent-600">Capabilities</p>
          <h1 className="font-display mt-2 text-3xl font-bold tracking-tight text-brand-900 sm:text-4xl">
            Marketing &amp; software services in Lahore
          </h1>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-brand-700 sm:text-lg">
            Based in Lahore, we work with local businesses and international clients who want one team for campaigns,
            websites, apps, and WhatsApp automation.
          </p>
          <p className="mt-3 max-w-lg text-sm text-brand-600 sm:text-base">
            From SEO and paid ads to custom web apps — scoped honestly, delivered by marketers and engineers who ship
            together.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <CtaButton variant="primary" className="shadow-glow-accent">
              Get a free quote
            </CtaButton>
            <CtaButton variant="secondary" href="/contact">
              Let&apos;s talk
            </CtaButton>
          </div>
          <HeroCheckList
            items={[
              "Custom quotes, no fixed packages",
              "24/7 WhatsApp support",
              "Reporting you can read",
            ]}
          />
        </Reveal>
        <Reveal delay={0.08}>
          <div className="relative">
            <div className="relative aspect-[4/3] max-h-[280px] w-full overflow-hidden rounded-2xl border border-brand-100 shadow-xl shadow-brand-900/10 ring-1 ring-brand-100 sm:max-h-[320px] lg:ml-auto lg:max-w-md">
              <SiteImage
                image={sectionPhotos.servicesHero}
                fill
                sizes="(max-width: 1024px) 100vw, 420px"
                className="object-cover"
              />
            </div>
            <span className="absolute -bottom-3 left-4 z-10 rounded-full border border-white/80 bg-white/95 px-3 py-1.5 text-xs font-semibold text-brand-800 shadow-lg backdrop-blur-sm sm:left-6">
              13 services · Marketing + engineering
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}