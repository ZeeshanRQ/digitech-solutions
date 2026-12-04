export type ServiceCategory = "marketing" | "engineering";

export type ServiceFAQ = {
  question: string;
  answer: string;
};

export type ServiceDetail = {
  slug: string;
  title: string;
  category: ServiceCategory;
  shortDescription: string;
  menuTagline: string;
  overview: string;
  includes: string[];
  process: { step: string; title: string; description: string }[];
  faqs: ServiceFAQ[];
  metaDescription: string;
};