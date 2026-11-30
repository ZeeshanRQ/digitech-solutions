import type { PricingTier } from "@/lib/pricing";
import { CtaButton } from "./cta-button";
import { GlassCard } from "./glass-card";

type PricingGridProps = {
  tiers: PricingTier[];
};

export function PricingGrid({ tiers }: PricingGridProps) {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {tiers.map((tier) => (
        <GlassCard
          key={tier.name}
          hover
          dark={!!tier.highlighted}
          className={`flex flex-col p-7 ${
            tier.highlighted
              ? "!bg-gradient-to-b from-brand-800 to-brand-950 !border-accent-400/40 text-white ring-1 ring-accent-400/30 md:scale-[1.03]"
              : "!bg-white/85"
          }`}
        >
          {tier.highlighted && (
            <span className="text-xs font-bold uppercase tracking-wider text-accent-300 mb-2">Popular</span>
          )}
          <h3 className={`font-display text-xl font-bold ${tier.highlighted ? "text-white" : "text-brand-900"}`}>
            {tier.name}
          </h3>
          <p className={`mt-2 text-2xl font-bold ${tier.highlighted ? "text-accent-200" : "text-brand-800"}`}>
            {tier.priceLabel}
          </p>
          <p className={`text-xs mt-1 ${tier.highlighted ? "text-brand-300" : "text-amber-700"}`}>{tier.priceNote}</p>
          <p className={`mt-3 text-sm ${tier.highlighted ? "text-brand-200" : "text-brand-600"}`}>{tier.description}</p>
          <ul className={`mt-5 space-y-2.5 text-sm flex-1 ${tier.highlighted ? "text-brand-100" : "text-brand-700"}`}>
            {tier.features.map((f) => (
              <li key={f} className="flex gap-2">
                <span className="text-accent-400 font-bold" aria-hidden>
                  ✓
                </span>
                {f}
              </li>
            ))}
          </ul>
          <CtaButton
            variant={tier.highlighted ? "primary" : "secondary"}
            className={`mt-6 w-full ${tier.highlighted ? "shadow-glow-accent" : ""}`}
          />
        </GlassCard>
      ))}
    </div>
  );
}