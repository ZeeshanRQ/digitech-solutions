import type { ServiceFAQ } from "@/lib/types";

export type ServiceAudienceCard = {
  title: string;
  description: string;
};

export type ServiceDeliverable = {
  title: string;
  description: string;
};

export type ServiceBenefit = {
  title: string;
  description: string;
};

export type ServiceMistake = {
  title: string;
  description: string;
};

export type ServiceProcessStep = {
  step: string;
  title: string;
  description: string;
};

export type ServiceStackLayer = {
  title: string;
  intro: string;
  items: string[];
};

export type ServiceExtendedContent = {
  /** Primary keyword title segment — full title becomes `{seoTitle} | Digitech Solutions` */
  seoTitle: string;
  metaDescription: string;
  overviewParagraphs: string[];
  whoItsFor: ServiceAudienceCard[];
  deliverables: ServiceDeliverable[];
  tools: string[];
  process: ServiceProcessStep[];
  benefits: ServiceBenefit[];
  mistakes: ServiceMistake[];
  faqs: ServiceFAQ[];
  relatedSlugs: string[];
  /** Optional Frontend / Backend capability blocks (full-stack service) */
  stackLayers?: ServiceStackLayer[];
};