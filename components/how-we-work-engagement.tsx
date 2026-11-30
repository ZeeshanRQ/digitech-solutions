import { CalendarClock, FileStack, UsersRound } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { engagementModels } from "@/lib/engagement-models";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/section-heading";
import { GlassCard } from "@/components/glass-card";

const iconById: Record<string, LucideIcon> = {
  "fixed-scope": FileStack,
  retainer: CalendarClock,
  "dedicated-team": UsersRound,
};

export function HowWeWorkEngagement() {
  return (
    <section className="border-y border-brand-100 bg-gradient-to-b from-brand-50 to-white">
      <div className="section-pad mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading
            eyebrow="Engagement models"
            title="Choose how you want to work with us"
            description="No fixed list prices — each model is quoted after discovery."
            align="center"
          />
        </Reveal>
        <ul className="mt-10 grid gap-6 lg:grid-cols-3">
          {engagementModels.map((model, i) => {
            const Icon = iconById[model.id] ?? FileStack;
            return (
              <Reveal key={model.id} delay={i * 0.05}>
                <li className="h-full list-none">
                  <GlassCard className="flex h-full flex-col p-7 !bg-white/95">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-accent-500/15 text-accent-700 ring-1 ring-accent-400/25">
                      <Icon className="h-6 w-6" aria-hidden />
                    </span>
                    <h3 className="font-display mt-4 text-xl font-bold text-brand-900">{model.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-brand-600">{model.summary}</p>
                    <p className="mt-4 text-xs font-bold uppercase tracking-wide text-accent-700">What&apos;s included</p>
                    <ul className="mt-2 flex-1 space-y-2 text-sm text-brand-700">
                      {model.includes.map((item) => (
                        <li key={item} className="flex gap-2">
                          <span className="text-accent-500" aria-hidden>
                            ✓
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-5 border-t border-brand-100 pt-4 text-sm text-brand-600">
                      <span className="font-semibold text-brand-800">Best for:</span> {model.bestFor}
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