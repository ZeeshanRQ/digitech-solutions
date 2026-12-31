import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/section-heading";
import { engagementModels } from "@/lib/engagement-models";
import { EngagementModelCard } from "@/components/engagement-model-card";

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
            title="Engagement models"
            description="Every brief is different. Pick the shape of work that fits. Starting rates are on How we work; the final quote follows a call."
            align={compact ? "left" : "center"}
          />
        </Reveal>
        <ul className="mt-10 grid gap-6 lg:grid-cols-3">
          {engagementModels.map((model, i) => (
            <Reveal as="li" key={model.id} delay={i * 0.06} className="flex h-full list-none">
              
                <EngagementModelCard model={model} ctaLabel="Get a custom quote" />
              
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}