export type CaseStudy = {
  slug: string;
  title: string;
  client: string;
  industry: string;
  isPlaceholder: boolean;
  url?: string;
  summary: string;
  challenge: string;
  solution: string;
  results: string[];
  services: string[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "taaq-solutions",
    title: "TAAQ Solutions — Exhibition & Signage Web Presence",
    client: "TAAQ Solutions",
    industry: "Exhibition stalls, kiosks & 3D signage (Lahore)",
    isPlaceholder: false,
    url: "https://www.taaqsols.com",
    summary:
      "A Lahore fabricator for exhibition stalls, kiosks, and 3D signage needed a fast, credible site to showcase capabilities and drive WhatsApp inquiries.",
    challenge:
      "Their previous presence didn’t explain services clearly or load well on mobile — costing leads at trade shows and on Google.",
    solution:
      "We designed a service-led site with strong CTAs, project categories, and performance-focused delivery so buyers could browse quickly and contact on WhatsApp.",
    results: [
      "Clear service architecture for stalls, kiosks, and 3D work",
      "Mobile-first layout for on-site sharing",
      "Foundation for local SEO around Lahore signage keywords",
    ],
    services: ["Website & E-commerce Design", "SEO & Local SEO", "Content Writing"],
  },
  {
    slug: "placeholder-retail-brand",
    title: "[Placeholder] Lahore Retail Brand — Paid Social Launch",
    client: "[Placeholder client name]",
    industry: "Retail",
    isPlaceholder: true,
    summary:
      "PLACEHOLDER CASE STUDY — Replace with a real client story, metrics, and screenshots when available.",
    challenge:
      "Placeholder: describe the client’s starting point and constraints.",
    solution:
      "Placeholder: describe channels, creative, and landing experience we delivered.",
    results: [
      "Placeholder metric or outcome",
      "Placeholder metric or outcome",
    ],
    services: ["Digital Marketing & Paid Ads", "Social Media Management"],
  },
  {
    slug: "placeholder-b2b-saas",
    title: "[Placeholder] B2B Portal — QA Automation",
    client: "[Placeholder client name]",
    industry: "B2B Software",
    isPlaceholder: true,
    summary:
      "PLACEHOLDER CASE STUDY — Replace with a real engineering engagement and test coverage outcomes.",
    challenge:
      "Placeholder: release cadence and quality pain points.",
    solution:
      "Placeholder: Playwright/API suite and CI integration summary.",
    results: [
      "Placeholder: regression time reduced",
      "Placeholder: release confidence improved",
    ],
    services: ["QA & Test Automation", "API & Backend Development"],
  },
];

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return caseStudies.find((c) => c.slug === slug);
}