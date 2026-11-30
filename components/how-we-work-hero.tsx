import { CtaButton } from "@/components/cta-button";
import { HeroCheckList } from "@/components/hero-check-list";
import { Reveal } from "@/components/motion/reveal";
import { SiteImage } from "@/components/ui/site-image";
import { sectionPhotos } from "@/lib/media";

export function HowWeWorkHero() {
  return (
    <section className="relative overflow-hidden border-b border-brand-100 bg-gradient-to-b from-[#edf6f9] via-white to-brand-50">
      <div
        className="pointer-events-none absolute inset-0 opacity-50"
        aria-hidden
        style={{
          backgroundImage:
            "radial-gradient(circle at 15% 20%, rgba(34,211,238,0.12), transparent 45%), radial-gradient(circle at 85% 30%, rgba(6,182,212,0.1), transparent 40%)",
        }}
      />
      <div className="relative mx-auto grid max-w-6xl items-center gap-8 px-4 py-12 sm:px-6 sm:py-14 lg:grid-cols-2 lg:gap-12">
        <Reveal>
          <p className="text-xs font-bold uppercase tracking-widest text-accent-600">How we work</p>
          <h1 className="font-display mt-2 text-3xl font-bold tracking-tight text-brand-900 sm:text-4xl">
            How we work with you
          </h1>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-brand-700 sm:text-lg">
            Digitech Solutions scopes marketing and engineering work after a real conversation — not from a generic price list.
            Whether you are in Lahore, elsewhere in Pakistan, or working with us from abroad, you get a clear proposal before anything starts.
          </p>
          <p className="mt-3 max-w-lg text-sm text-brand-600 sm:text-base">
            We combine discovery, written scope, and steady WhatsApp updates so you always know what is in progress, what we need from you, and what ships next.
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
            items={["Custom quotes, no fixed packages", "Clear scope before we start", "24/7 WhatsApp updates"]}
          />
        </Reveal>
        <Reveal delay={0.08}>
          <div className="relative">
            <div className="relative aspect-[4/3] max-h-[320px] w-full overflow-hidden rounded-2xl border border-brand-100 shadow-xl shadow-brand-900/10 ring-1 ring-brand-100 lg:ml-auto lg:max-w-md">
              <SiteImage
                image={sectionPhotos.howWeWorkHero}
                fill
                sizes="(max-width: 1024px) 100vw, 420px"
                className="object-cover"
                priority
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}