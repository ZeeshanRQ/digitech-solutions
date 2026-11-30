import { CtaButton } from "@/components/cta-button";
import { GlassCard } from "@/components/glass-card";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/section-heading";
import { engagementModels } from "@/lib/engagement-models";

type EngagementModelsSectionProps = {
  /** Tighter spacing when embedded on home */
  compact?: boolean;
};

export function EngagementModelsSection({ compact = false }: EngagementModelsSectionProps) {
  return (
    <section
      id="how-we-work-with-you"
      className={compact ? "section-pad mx-auto max-w-6xl" : "border-y border-brand-100 bg-brand-50/50"}
    >
      <div className={compact ? "" : "section-pad mx-auto max-w-6xl"}>
        <Reveal>
          <SectionHeading
            eyebrow="How we work with you"
            title="Engagement models — no fixed list prices"
            description="Every brief is different. Pick the shape of work that fits; we quote after discovery."
            align={compact ? "left" : "center"}
          />
        </Reveal>
        <ul className="mt-10 grid gap-6 lg:grid-cols-3">
          {engagementModels.map((model, i) => (
            <Reveal key={model.id} delay={i * 0.06}>
              <li className="h-full list-none">
                <GlassCard className="flex h-full flex-col p-7 !bg-white/95">
                  <h3 className="font-display text-xl font-bold text-brand-900">{model.title}</h3>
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
                  <CtaButton href="/contact" variant="primary" className="mt-6 w-full">
                    Get a custom quote
                  </CtaButton>
                </GlassCard>
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}