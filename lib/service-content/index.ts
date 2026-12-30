import type { ServiceExtendedContent } from "./types";
import { serviceContent as digitalMarketingPaidAds } from "./digital-marketing-paid-ads";
import { serviceContent as socialMediaManagement } from "./social-media-management";
import { serviceContent as seo } from "./seo";
import { serviceContent as websiteEcommerceDesign } from "./website-ecommerce-design";
import { serviceContent as brandingBusinessNaming } from "./branding-business-naming";
import { serviceContent as graphicDesign3dModelling } from "./graphic-design-3d-modelling";
import { serviceContent as contentWriting } from "./content-writing";
import { serviceContent as fullStackWebDevelopment } from "./full-stack-web-development";
import { serviceContent as nextjsDevelopment } from "./nextjs-development";
import { serviceContent as hireDevelopers } from "./hire-developers";
import { serviceContent as qaTestAutomation } from "./qa-test-automation";
import { serviceContent as aiChatbotsWhatsappAutomation } from "./ai-chatbots-whatsapp-automation";
import { serviceContent as aiDevelopmentIntegration } from "./ai-development-integration";
import { serviceContent as gohighlevelCrm } from "./gohighlevel-crm";
import { serviceContent as n8nAutomation } from "./n8n-automation";
import { serviceContent as aiLeadGenerationOutreach } from "./ai-lead-generation-outreach";

export const serviceContentBySlug: Record<string, ServiceExtendedContent> = {
  "digital-marketing-paid-ads": digitalMarketingPaidAds,
  "social-media-management": socialMediaManagement,
  seo,
  "website-ecommerce-design": websiteEcommerceDesign,
  "branding-business-naming": brandingBusinessNaming,
  "graphic-design-3d-modelling": graphicDesign3dModelling,
  "content-writing": contentWriting,
  "full-stack-web-development": fullStackWebDevelopment,
  "nextjs-development": nextjsDevelopment,
  "hire-developers": hireDevelopers,
  "qa-test-automation": qaTestAutomation,
  "ai-chatbots-whatsapp-automation": aiChatbotsWhatsappAutomation,
  "ai-development-integration": aiDevelopmentIntegration,
  "gohighlevel-crm": gohighlevelCrm,
  "n8n-automation": n8nAutomation,
  "ai-lead-generation-outreach": aiLeadGenerationOutreach,
};

export function getServiceContent(slug: string): ServiceExtendedContent | undefined {
  return serviceContentBySlug[slug];
}

function wordsIn(text: string): number {
  const trimmed = text.trim();
  return trimmed ? trimmed.split(/\s+/).length : 0;
}

export function countServicePageWords(content: ServiceExtendedContent): number {
  const parts: string[] = [
    content.seoTitle,
    content.metaDescription,
    ...content.overviewParagraphs,
    ...content.tools,
  ];

  for (const item of content.whoItsFor) parts.push(item.title, item.description);
  for (const item of content.deliverables) parts.push(item.title, item.description);
  for (const item of content.process) parts.push(item.title, item.description);
  for (const item of content.benefits) parts.push(item.title, item.description);
  for (const item of content.mistakes) parts.push(item.title, item.description);
  if (content.stackLayers) {
    for (const layer of content.stackLayers) {
      parts.push(layer.title, layer.intro, ...layer.items);
    }
  }
  for (const item of content.faqs) parts.push(item.question, item.answer);

  return parts.reduce((total, text) => total + wordsIn(text), 0);
}
