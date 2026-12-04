export type ServiceCategory = "marketing" | "engineering";

export type ServiceFAQ = {
  question: string;
  answer: string;
};

export type ServiceDetail = {
  slug: string;
  title: string;
  category: ServiceCategory;
  /** One-line copy for the Services mega-menu (~32 chars; no truncation). */
  menuTagline: string;
  shortDescription: string;
  overview: string;
  includes: string[];
  process: { step: string; title: string; description: string }[];
  faqs: ServiceFAQ[];
  metaDescription: string;
};