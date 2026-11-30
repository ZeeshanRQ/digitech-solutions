"use client";

import { CtaButton } from "@/components/cta-button";
import { GlassCard } from "@/components/glass-card";
import { IntroFlowLoops } from "@/components/decor/intro-flow-loops";
import { Reveal } from "@/components/motion/reveal";
import { SiteImage } from "@/components/ui/site-image";
import { whyChooseReasons } from "@/lib/home-why-choose";
import { sectionPhotos } from "@/lib/media";

export function HomeWhyChoose() {
  return (
    <section
      id="home-why-choose"
      className="relative overflow-hidden border-y border-brand-100 bg-gradient-to-b from-white via-brand-50/40 to-white"
    >
      <IntroFlowLoops className="z-0 opacity-35" />
      <div
        className="pointer-events-none absolute inset-0 z-0"
        aria-hidden
        style={{
          background:
            "radial-gradient(ellipse 50% 40% at 100% 0%, rgba(34,211,238,0.08), transparent), radial-gradient(ellipse 40% 35% at 0% 100%, rgba(6,182,212,0.06), transparent)",
        }}
      />

      <div className="section-pad relative z-10 mx-auto max-w-6xl">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-12">
          <Reveal>
            <WhyChooseCopy />
          </Reveal>

          <Reveal delay={0.08}>
            <div className="relative">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/80 shadow-xl shadow-brand-900/10 ring-1 ring-brand-100">
                <SiteImage image={sectionPhotos.whyUs} fill sizes="(min-width: 1024px) 480px, 100vw" className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-900/25 via-transparent to-transparent" aria-hidden />
              </div>
              <GlassCard
                hover={false}
                className="absolute -bottom-4 left-4 z-10 max-w-[11rem] border-accent-200/50 !bg-white/92 px-4 py-3 shadow-lg backdrop-blur-xl sm:-bottom-5 sm:left-6"
              >
                <p className="font-display text-2xl font-bold text-brand-900">
                  100<span className="text-accent-500">+</span>
                </p>
                <p className="text-xs font-semibold text-brand-800">Projects delivered</p>
                <p className="mt-0.5 text-[10px] leading-snug text-brand-500">Web, software &amp; marketing</p>
              </GlassCard>
            </div>
          </Reveal>
        </div>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {whyChooseReasons.map((reason, i) => {
            const Icon = reason.icon;
            return (
              <Reveal key={reason.title} delay={0.06 + i * 0.05}>
                <li className="h-full">
                  <GlassCard className="group h-full p-6 !bg-white/95 transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-accent-500/10">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-accent-100 text-accent-700 ring-1 ring-accent-400/25 transition group-hover:bg-accent-500/15">
                      <Icon className="h-5 w-5" strokeWidth={2} aria-hidden />
                    </span>
                    <h3 className="font-display mt-4 text-base font-bold text-brand-900">{reason.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-brand-600">
                      {reason.lines[0]}
                      <br />
                      {reason.lines[1]}
                    </p>
                  </GlassCard>
                </li>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function WhyChooseCopy() {
  return (
    <div>
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent-600">Why Digitech</p>
      <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-brand-900 sm:text-4xl">
        Why Lahore businesses choose Digitech Solutions
      </h2>
      <p className="mt-4 max-w-lg text-base leading-relaxed text-brand-700">
        Most agencies stop at posts and plugins. We pair campaigns with engineering — fast sites, tested automations, and
        WhatsApp flows — so what you sell online actually holds up when traffic arrives.
      </p>
      <div className="mt-8">
        <CtaButton variant="primary" className="shadow-glow-accent" />
      </div>
    </div>
  );
}