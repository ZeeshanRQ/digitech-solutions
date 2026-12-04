import type { LucideIcon } from "lucide-react";
import type { EngagementModel } from "@/lib/engagement-models";
import { CtaButton } from "@/components/cta-button";
import { GlassCard } from "@/components/glass-card";

type EngagementModelCardProps = {
  model: EngagementModel;
  icon?: LucideIcon;
  showCta?: boolean;
  ctaLabel?: string;
};

export function EngagementModelCard({
  model,
  icon: Icon,
  showCta = true,
  ctaLabel = "Discuss this model",
}: EngagementModelCardProps) {
  const contactHref = `/contact?engagement=${encodeURIComponent(model.id)}#contact-form`;

  return (
    <GlassCard className="flex h-full min-h-0 flex-col p-7 !bg-white/95">
      {Icon ? (
        <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-accent-500/15 text-accent-700 ring-1 ring-accent-400/25">
          <Icon className="h-6 w-6" aria-hidden />
        </span>
      ) : null}
      <h3 className={`font-display text-xl font-bold text-brand-900 ${Icon ? "mt-4" : ""}`}>{model.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-brand-600">{model.summary}</p>
      <p className="mt-4 text-xs font-bold uppercase tracking-wide text-accent-700">What&apos;s included</p>
      <ul className="mt-2 min-h-0 flex-1 space-y-2 pb-2 text-sm text-brand-700">
        {model.includes.map((item) => (
          <li key={item} className="flex gap-2">
            <span className="text-accent-500" aria-hidden>
              ✓
            </span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
      <div className="mt-auto shrink-0 pt-8">
        <div className="border-t border-brand-100 pt-5">
          <p className="text-sm leading-relaxed text-brand-600">
            <span className="font-semibold text-brand-800">Best for:</span> {model.bestFor}
          </p>
        </div>
        {showCta ? (
          <CtaButton href={contactHref} variant="primary" className="mt-6 w-full">
            {ctaLabel}
          </CtaButton>
        ) : null}
      </div>
    </GlassCard>
  );
}