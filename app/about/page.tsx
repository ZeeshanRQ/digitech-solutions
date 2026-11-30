import { buildMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site-config";
import { aboutPhotos } from "@/lib/media";
import { SectionHeading } from "@/components/section-heading";
import { CtaButton } from "@/components/cta-button";
import { HeroMesh } from "@/components/decor/hero-mesh";
import { FlowLines } from "@/components/decor/flow-lines";
import { SiteImage } from "@/components/ui/site-image";
import { Reveal } from "@/components/motion/reveal";

export const metadata = buildMetadata({
  title: "About",
  description:
    "Engineer-founded digital marketing and software agency in Lahore — Digitech Solutions.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden text-white">
        <div className="absolute inset-0 bg-brand-950" />
        <HeroMesh />
        <FlowLines className="right-0 top-8 w-64 opacity-50" />
        <AboutHeroHeader />
      </section>
      <section className="section-pad mx-auto max-w-3xl space-y-10">
        <Reveal>
          <SectionHeading title={siteConfig.founder.title} />
        </Reveal>
        <Reveal delay={0.05}>
          <p className="text-lg text-brand-700 leading-relaxed">{siteConfig.founder.bio}</p>
        </Reveal>
        <Reveal delay={0.08}>
          <BelieveSection />
        </Reveal>
        <Reveal>
          <ToolingSection />
        </Reveal>
        <CtaButton />
      </section>
    </>
  );
}

function AboutHeroHeader() {
  return (
    <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:grid lg:grid-cols-2 lg:items-center lg:gap-12">
      <div>
        <h1 className="font-display text-3xl font-bold sm:text-4xl lg:text-5xl">About Digitech Solutions</h1>
        <p className="mt-4 text-lg text-brand-100 max-w-xl">
          A Lahore team that speaks both growth marketing and production engineering.
        </p>
      </div>
      <AboutHeroImage />
    </div>
  );
}

function AboutHeroImage() {
  return (
    <div className="relative mt-10 lg:mt-0 overflow-hidden rounded-2xl border border-white/15 shadow-2xl">
      <div className="relative aspect-[16/10] w-full">
        <SiteImage image={aboutPhotos.hero} priority fill sizes="(max-width: 1024px) 100vw, 560px" />
      </div>
    </div>
  );
}

function BelieveSection() {
  return (
    <>
      <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
        <div>
          <h2 className="font-display text-xl font-bold text-brand-900">What we believe</h2>
          <ul className="mt-4 space-y-3 text-brand-700">
            <li>
              <strong className="text-brand-900">Speed matters:</strong> Lightweight sites outperform bloated WordPress
              themes for SEO and conversion.
            </li>
            <li>
              <strong className="text-brand-900">Honesty over hype:</strong> We label placeholder pricing and testimonials
              until you approve real numbers and quotes.
            </li>
            <li>
              <strong className="text-brand-900">WhatsApp is the channel:</strong> Lahore buyers expect fast replies — we
              build flows and sites around that behavior.
            </li>
          </ul>
        </div>
        <div className="overflow-hidden rounded-2xl border border-brand-100 shadow-lg">
          <div className="relative aspect-[3/2] w-full">
            <SiteImage image={aboutPhotos.workspace} fill sizes="(max-width: 1024px) 100vw, 480px" />
          </div>
        </div>
      </div>
    </>
  );
}

function ToolingSection() {
  return (
    <div>
      <h2 className="font-display text-xl font-bold text-brand-900">Tooling we know</h2>
      <p className="mt-2 text-brand-700">
        Selenium, Playwright, Postman, Python, Node.js, SQL, Meta & Google Ads, Next.js, and modern static stacks.
      </p>
    </div>
  );
}