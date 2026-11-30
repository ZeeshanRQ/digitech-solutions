import type { PricingTier } from "@/lib/pricing";
import { CtaButton } from "./cta-button";

type PricingGridProps = {
  tiers: PricingTier[];
};

export function PricingGrid({ tiers }: PricingGridProps) {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {tiers.map((tier) => (
        <article
          key={tier.name}
          className={`rounded-2xl border p-6 flex flex-col ${
            tier.highlighted
              ? "border-accent-400 bg-brand-900 text-white shadow-xl shadow-brand-900/20 scale-[1.02]"
              : "border-brand-100 bg-white"
          }`}
        >
          {tier.highlighted && (
            <span className="text-xs font-bold uppercase tracking-wider text-accent-400 mb-2">Popular</span>
          )}
          <h3 className={`text-xl font-bold ${tier.highlighted ? "text-white" : "text-brand-900"}`}>{tier.name}</h3>
          <p className={`mt-2 text-2xl font-bold ${tier.highlighted ? "text-accent-300" : "text-brand-800"}`}>
            {tier.priceLabel}
          </p>
          <p className={`text-xs mt-1 ${tier.highlighted ? "text-brand-300" : "text-amber-700"}`}>{tier.priceNote}</p>
          <p className={`mt-3 text-sm ${tier.highlighted ? "text-brand-200" : "text-brand-600"}`}>{tier.description}</p>
          <ul className={`mt-4 space-y-2 text-sm flex-1 ${tier.highlighted ? "text-brand-100" : "text-brand-700"}`}>
            {tier.features.map((f) => (
              <li key={f} className="flex gap-2">
                <span className="text-accent-500" aria-hidden>
                  ✓
                </span>
                {f}
              </li>
            ))}
          </ul>
          <CtaButton
            variant={tier.highlighted ? "primary" : "secondary"}
            className={`mt-6 w-full ${tier.highlighted ? "" : ""}`}
          />
        </article>
      ))}
    </div>
  );
}