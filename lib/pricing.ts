export type PricingTier = {
  name: string;
  priceLabel: string;
  priceNote: string;
  description: string;
  features: string[];
  highlighted?: boolean;
};

export const marketingPackages: PricingTier[] = [
  {
    name: "Starter",
    priceLabel: "From PKR 45,000 / month",
    priceNote: "PLACEHOLDER — edit in lib/pricing.ts before publishing",
    description: "Essentials for a single channel and light reporting.",
    features: [
      "1 paid or organic focus channel",
      "Monthly content or ad set refresh",
      "Performance snapshot",
      "WhatsApp support (business hours)",
    ],
  },
  {
    name: "Growth",
    priceLabel: "From PKR 95,000 / month",
    priceNote: "PLACEHOLDER — edit in lib/pricing.ts before publishing",
    description: "Multi-channel growth with SEO or ads plus social.",
    features: [
      "2–3 channels (e.g. Meta + Google or SEO + social)",
      "Landing page recommendations",
      "Bi-weekly optimization",
      "Local SEO checkpoints",
      "Creative direction",
    ],
    highlighted: true,
  },
  {
    name: "Scale",
    priceLabel: "From PKR 175,000 / month",
    priceNote: "PLACEHOLDER — edit in lib/pricing.ts before publishing",
    description: "Aggressive growth and experimentation with senior oversight.",
    features: [
      "Full-funnel campaign management",
      "CRO & A/B test coordination",
      "Weekly strategy call",
      "Custom reporting dashboard",
      "Priority engineering support hours",
    ],
  },
];

export const websitePackages: PricingTier[] = [
  {
    name: "Launch",
    priceLabel: "From PKR 85,000",
    priceNote: "PLACEHOLDER — one-time project fee",
    description: "Single-page or small marketing site.",
    features: [
      "Up to 5 sections / pages",
      "Mobile-responsive design",
      "Contact + WhatsApp CTAs",
      "Basic SEO setup",
      "2 revision rounds",
    ],
  },
  {
    name: "Business",
    priceLabel: "From PKR 175,000",
    priceNote: "PLACEHOLDER — one-time project fee",
    description: "Multi-page site with blog and local SEO structure.",
    features: [
      "Up to 12 pages",
      "CMS or markdown blog",
      "Google Business Profile linkage",
      "Analytics & Search Console",
      "Speed-optimized build",
    ],
    highlighted: true,
  },
  {
    name: "Commerce / Custom",
    priceLabel: "From PKR 350,000",
    priceNote: "PLACEHOLDER — scoped after discovery",
    description: "E-commerce or custom integrations.",
    features: [
      "Product catalog & checkout flow",
      "Payment gateway integration",
      "Custom API or ERP hooks",
      "QA automation starter suite",
      "Launch support",
    ],
  },
];