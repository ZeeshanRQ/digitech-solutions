"use client";

import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { ArrowRight, ClipboardList, Code2, MessageCircle, TrendingUp } from "lucide-react";
import { GlassCard } from "@/components/glass-card";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/motion/reveal";
import { SiteImage } from "@/components/ui/site-image";
import { sectionPhotos } from "@/lib/media";

const steps: { num: string; title: string; description: string; icon: LucideIcon }[] = [
  { num: "01", title: "Free quote", description: "Tell us your goal on WhatsApp or the contact form.", icon: MessageCircle },
  { num: "02", title: "Scope", description: "We send deliverables, timeline, and a custom quote.", icon: ClipboardList },
  { num: "03", title: "Build & run", description: "Design, code, campaigns — with regular check-ins.", icon: Code2 },
  { num: "04", title: "Improve", description: "Reports you can read, then optimize what works.", icon: TrendingUp },
];

type HomeProcessStepsProps = {
  /** Tighter vertical spacing when embedded (e.g. services hub) */
  compact?: boolean;
  title?: string;
};

export function HomeProcessSteps({
  compact,
  title = "From WhatsApp hello to measurable results",
}: HomeProcessStepsProps = {}) {
  return (
    <section
      id={compact ? undefined : "home-how-we-work"}
      className={`mx-auto max-w-6xl ${compact ? "px-4 py-10 sm:px-6" : "section-pad"}`}
    >
      <div className="grid gap-6 lg:grid-cols-[3fr_2fr] lg:items-center lg:gap-8">
        <Reveal>
          <div className="[&>div]:mb-0">
            <SectionHeading
              eyebrow="How we work"
              title={title}
              description="Four clear steps — we scope, quote, deliver, and improve with you."
            />
          </div>
        </Reveal>
        <Reveal delay={0.05}>
          <div className="relative h-[200px] w-full overflow-hidden rounded-2xl shadow-lg shadow-brand-900/10 ring-1 ring-brand-100 lg:h-[260px] lg:max-h-[260px]">
            <SiteImage
              image={sectionPhotos.process}
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
            />
          </div>
        </Reveal>
      </div>

      <ol className="relative mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
        {/* Desktop connector — dotted gradient line through card centers */}
        <LineConnector className="pointer-events-none absolute left-[12.5%] right-[12.5%] top-[7.25rem] hidden h-px lg:block" />

        {steps.map((step, i) => {
          const Icon = step.icon;
          return (
            <Reveal as="li" key={step.num} delay={i * 0.06} className="relative flex h-full">
              
                {/* Mobile vertical connector */}
                {i < steps.length - 1 && (
                  <span
                    className="absolute left-1/2 top-full z-0 h-6 w-px -translate-x-1/2 bg-gradient-to-b from-accent-400/60 to-accent-200/20 sm:hidden"
                    aria-hidden
                  />
                )}
                <GlassCard className="group relative z-10 flex h-full w-full flex-col p-6 transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-accent-500/15 !bg-white/95">
                  <div className="flex flex-col items-start gap-4">
                    <span
                      className="font-display bg-gradient-to-br from-accent-400 via-accent-500 to-accent-700 bg-clip-text text-5xl font-bold leading-none tracking-tight text-transparent"
                      aria-hidden
                    >
                      {step.num}
                    </span>
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-accent-100 text-accent-700 ring-1 ring-accent-400/20 transition group-hover:bg-accent-500/15">
                      <Icon className="h-5 w-5" strokeWidth={2} aria-hidden />
                    </span>
                  </div>
                  <h3 className="font-display mt-5 text-lg font-bold text-brand-900">{step.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-brand-600">{step.description}</p>
                </GlassCard>
              
            </Reveal>
          );
        })}
      </ol>

      {!compact ? (
        <Reveal delay={0.08}>
          <Link
            href="/how-we-work"
            className="mt-9 -mb-1 inline-flex items-center gap-2 py-1 text-sm font-bold text-accent-600 transition hover:text-accent-700 hover:underline"
          >
            See how we work
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </Reveal>
      ) : null}
    </section>
  );
}

function LineConnector({ className }: { className?: string }) {
  return (
    <span
      className={className}
      style={{
        backgroundImage:
          "repeating-linear-gradient(90deg, rgba(34,211,238,0.55) 0, rgba(34,211,238,0.55) 6px, transparent 6px, transparent 14px)",
      }}
    />
  );
}