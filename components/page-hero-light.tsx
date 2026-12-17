import { CtaButton } from "@/components/cta-button";
import { HeroCheckList } from "@/components/hero-check-list";
import { Reveal } from "@/components/motion/reveal";
import { SiteImage } from "@/components/ui/site-image";
import type { SiteImage as SiteImageType } from "@/lib/media";

type PageHeroLightProps = {
  eyebrow: string;
  title: string;
  paragraphs: string[];
  checklist?: string[];
  image: SiteImageType;
  primaryCta?: { label: string; href?: string; variant?: "primary" | "whatsapp" };
  secondaryCta?: { label: string; href: string };
  tertiaryCta?: { label: string; href: string };
};

export function PageHeroLight({
  eyebrow,
  title,
  paragraphs,
  checklist,
  image,
  primaryCta = { label: "Get a free quote" },
  secondaryCta = { label: "Let's talk", href: "/contact" },
  tertiaryCta,
}: PageHeroLightProps) {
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
          <p className="text-xs font-bold uppercase tracking-widest text-accent-600">{eyebrow}</p>
          <h1 className="font-display mt-2 text-3xl font-bold tracking-tight text-brand-900 sm:text-4xl">{title}</h1>
          {paragraphs.map((p) => (
            <p key={p.slice(0, 40)} className={`max-w-lg leading-relaxed text-brand-700 ${paragraphs.indexOf(p) === 0 ? "mt-4 text-base sm:text-lg" : "mt-3 text-sm sm:text-base text-brand-600"}`}>
              {p}
            </p>
          ))}
          <div className="mt-6 flex flex-wrap gap-3">
            <CtaButton variant={primaryCta.variant ?? "primary"} href={primaryCta.href} className="shadow-glow-accent">
              {primaryCta.label}
            </CtaButton>
            {tertiaryCta ? (
              <CtaButton variant="secondary" href={tertiaryCta.href}>
                {tertiaryCta.label}
              </CtaButton>
            ) : null}
            <CtaButton variant="secondary" href={secondaryCta.href}>
              {secondaryCta.label}
            </CtaButton>
          </div>
          {checklist?.length ? <HeroCheckList items={checklist} /> : null}
        </Reveal>
        <Reveal delay={0.08}>
          <div className="relative aspect-[4/3] max-h-[320px] w-full overflow-hidden rounded-2xl border border-brand-100 shadow-xl shadow-brand-900/10 ring-1 ring-brand-100 lg:ml-auto lg:max-w-md">
            <SiteImage image={image} fill priority sizes="(max-width: 1024px) 100vw, 420px" className="object-cover" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}