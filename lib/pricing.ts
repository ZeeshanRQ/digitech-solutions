/**
 * @deprecated v18 — public pricing removed. Use lib/engagement-models.ts and /pricing (How we work).
 */
export type PricingTier = {
  name: string;
  priceLabel: string;
  priceNote: string;
  description: string;
  features: string[];
  highlighted?: boolean;
};

export const marketingPackages: PricingTier[] = [];
export const websitePackages: PricingTier[] = [];