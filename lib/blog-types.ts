import type { ServiceFAQ } from "@/lib/types";

export type BlogArticleBlock = {
  body: string[];
  faqs: ServiceFAQ[];
};