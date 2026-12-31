import { CalendarClock, FileStack, UsersRound } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { engagementModels } from "@/lib/engagement-models";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/section-heading";
import { EngagementModelCard } from "@/components/engagement-model-card";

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
            description="Each model is quoted after discovery. Starting rates are on this page."
            align="center"
          />
        </Reveal>
        <ul className="mt-10 grid gap-6 lg:grid-cols-3">
          {engagementModels.map((model, i) => {
            const Icon = iconById[model.id] ?? FileStack;
            return (
              <Reveal as="li" key={model.id} delay={i * 0.05} className="flex h-full list-none">
                
                  <EngagementModelCard model={model} icon={Icon} />
                
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}