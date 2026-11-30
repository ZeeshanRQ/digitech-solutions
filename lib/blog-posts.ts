import {
  aiAgentsN8nWhatsappWorkflows,
  aiAgentsVsTraditionalAutomation,
  aiChatbotsPakistan,
  aiDigitalMarketingPractical,
  buildingAiAgentWorkflowsN8n,
  chatgptVsCustomAssistants,
  whatAreAiAgentsBusiness,
} from "./blog-ai-articles";
import {
  goHighLevelVsHubspotBody,
  localSeoBody,
  n8nAutomationPakistanBody,
  qaAutomationSavesLaunchBody,
  websiteCostPakistanBody,
  websiteEssentialsBody,
  whatsappAutomationBody,
} from "./blog-article-bodies";
import type { ServiceFAQ } from "./types";

export type BlogPost = {
  slug: string;
  title: string;
  /** SEO title — defaults to title when omitted */
  metaTitle: string;
  metaDescription: string;
  excerpt: string;
  category: string;
  publishedAt: string;
  readMinutes: number;
  body: string[];
  tags?: string[];
  faqs?: ServiceFAQ[];
};

function estimateReadMinutes(body: string[]): number {
  const words = body.join(" ").split(/\s+/).filter(Boolean).length;
  return Math.max(5, Math.round(words / 200));
}

export const blogPosts: BlogPost[] = [
  {
    slug: "building-ai-agent-workflows-n8n",
    title: "Building AI Agent Workflows in n8n: A Practical Guide",
    metaTitle: "Build AI Agent Workflows in n8n — Practical Guide",
    metaDescription:
      "A practical guide to building AI agent workflows in n8n: scoping, data flow, tools, guardrails, error handling, testing, and operating them safely.",
    excerpt:
      "Ten practical steps for building an AI agent workflow in n8n, from narrow scoping and tools to guardrails, testing, and monitoring.",
    category: "AI",
    tags: ["AI Agents", "n8n", "Automation", "Workflows"],
    publishedAt: "2025-12-28",
    readMinutes: estimateReadMinutes(buildingAiAgentWorkflowsN8n.body),
    body: buildingAiAgentWorkflowsN8n.body,
    faqs: buildingAiAgentWorkflowsN8n.faqs,
  },
  {
    slug: "ai-agents-vs-traditional-automation",
    title: "AI Agents vs Traditional Automation: Which Do You Need?",
    metaTitle: "AI Agents vs Traditional Automation — How to Choose",
    metaDescription:
      "An honest comparison of AI agents and rule-based automation: predictability, cost, debugging, and how to combine them in one workflow.",
    excerpt:
      "Rule-based workflows and AI agents solve different problems. Learn where each wins and how to combine them without over-engineering.",
    category: "AI",
    tags: ["AI Agents", "Automation", "n8n"],
    publishedAt: "2025-12-26",
    readMinutes: estimateReadMinutes(aiAgentsVsTraditionalAutomation.body),
    body: aiAgentsVsTraditionalAutomation.body,
    faqs: aiAgentsVsTraditionalAutomation.faqs,
  },
  {
    slug: "what-are-ai-agents-business",
    title: "What Are AI Agents? A Plain-English Guide for Businesses",
    metaTitle: "What Are AI Agents? Plain-English Guide for Business",
    metaDescription:
      "What AI agents are, how they differ from chatbots and scripts, which business tasks suit them first, and how to use them with sensible safeguards.",
    excerpt:
      "A clear explanation of AI agents for business owners: what they do, where they fall short, and how to pick a safe first project.",
    category: "AI",
    tags: ["AI Agents", "Automation", "Business"],
    publishedAt: "2025-12-24",
    readMinutes: estimateReadMinutes(whatAreAiAgentsBusiness.body),
    body: whatAreAiAgentsBusiness.body,
    faqs: whatAreAiAgentsBusiness.faqs,
  },
  {
    slug: "chatgpt-vs-custom-ai-assistants",
    title: "ChatGPT vs Custom AI Assistants: What Should Your Business Use?",
    metaTitle: "ChatGPT vs Custom AI Assistants — Honest Business Guide",
    metaDescription:
      "When a general tool like ChatGPT is enough and when a custom AI assistant with your data, channels, and guardrails is worth building.",
    excerpt:
      "Not every business needs a custom build. A fair comparison of ChatGPT and custom assistants, with a simple decision guide.",
    category: "AI",
    tags: ["AI Assistants", "ChatGPT", "Chatbots"],
    publishedAt: "2025-12-22",
    readMinutes: estimateReadMinutes(chatgptVsCustomAssistants.body),
    body: chatgptVsCustomAssistants.body,
    faqs: chatgptVsCustomAssistants.faqs,
  },
  {
    slug: "ai-agents-n8n-whatsapp-workflows",
    title: "AI Agents and Automation with n8n and WhatsApp: How the Pieces Fit",
    metaTitle: "AI Agents with n8n and WhatsApp — Workflow Architecture",
    metaDescription:
      "How to combine n8n, WhatsApp, and an AI model into an agent workflow: architecture, tools, handover, reliability, and platform rules.",
    excerpt:
      "A practical look at WhatsApp AI agents built on n8n: the layers, safe tool use, human handover, and monitoring.",
    category: "AI",
    tags: ["AI Agents", "n8n", "WhatsApp", "Automation"],
    publishedAt: "2025-12-19",
    readMinutes: estimateReadMinutes(aiAgentsN8nWhatsappWorkflows.body),
    body: aiAgentsN8nWhatsappWorkflows.body,
    faqs: aiAgentsN8nWhatsappWorkflows.faqs,
  },
  {
    slug: "ai-digital-marketing-practical",
    title: "AI for Digital Marketing: Practical Uses, Limits, and How to Start",
    metaTitle: "AI for Digital Marketing — Practical Guide for Small Teams",
    metaDescription:
      "Where AI helps in content, SEO, paid ads, social media, and reporting, plus the risks to manage and a simple plan to start.",
    excerpt:
      "AI will not run your marketing for you, but it can remove grind. See where it helps, where it misleads, and how to pilot it.",
    category: "AI",
    tags: ["AI Marketing", "Digital Marketing", "SEO", "Content"],
    publishedAt: "2025-12-17",
    readMinutes: estimateReadMinutes(aiDigitalMarketingPractical.body),
    body: aiDigitalMarketingPractical.body,
    faqs: aiDigitalMarketingPractical.faqs,
  },
  {
    slug: "ai-chatbots-pakistan-24-7",
    title: "How Small Businesses in Pakistan Can Use AI Chatbots to Stay Responsive 24/7",
    metaTitle: "AI Chatbots for Small Businesses in Pakistan — 24/7 Guide",
    metaDescription:
      "A practical guide for Pakistani small businesses on AI chatbots and WhatsApp: use cases, Urdu and Roman Urdu, limits, and how to run a safe pilot.",
    excerpt:
      "What an AI chatbot can and cannot do for a Pakistani SMB on WhatsApp, and how to start with a small, low-risk pilot.",
    category: "AI",
    tags: ["AI Chatbots", "WhatsApp", "Pakistan", "Automation"],
    publishedAt: "2025-12-15",
    readMinutes: estimateReadMinutes(aiChatbotsPakistan.body),
    body: aiChatbotsPakistan.body,
    faqs: aiChatbotsPakistan.faqs,
  },
  {
    slug: "gohighlevel-vs-hubspot-small-business",
    title: "GoHighLevel vs HubSpot for Small Businesses: An Honest Comparison",
    metaTitle: "GoHighLevel vs HubSpot for Small Business — Honest CRM Comparison",
    metaDescription:
      "An honest GoHighLevel vs HubSpot comparison for small businesses in Lahore, Pakistan, and worldwide: workflows, WhatsApp, cost of ownership, and how to pilot both.",
    excerpt:
      "Which CRM fits your team? Compare GoHighLevel and HubSpot by pipeline, follow-up, WhatsApp reality, and total cost—without hype or invented stats.",
    category: "CRM",
    publishedAt: "2025-12-12",
    readMinutes: estimateReadMinutes(goHighLevelVsHubspotBody),
    body: goHighLevelVsHubspotBody,
  },
  {
    slug: "n8n-automation-ideas-pakistan",
    title: "n8n Automation Ideas for Pakistani Businesses",
    metaTitle: "n8n Automation Ideas for Pakistan — Practical Workflows for SMBs",
    metaDescription:
      "Practical n8n workflow ideas for Pakistani businesses: lead routing, reminders, reporting, onboarding, and support triage—plus hosting and security tips.",
    excerpt:
      "Eight n8n workflow ideas for Lahore and Pakistani SMBs, from lead routing and invoice reminders to reporting and onboarding checklists.",
    category: "Automation",
    publishedAt: "2025-12-08",
    readMinutes: estimateReadMinutes(n8nAutomationPakistanBody),
    body: n8nAutomationPakistanBody,
  },
  {
    slug: "why-qa-automation-saves-launch-time",
    title: "Why QA Automation Saves Launch Time",
    metaTitle: "Why QA Automation Saves Launch Time — Practical Guide",
    metaDescription:
      "How automated testing shortens feedback loops, protects late changes, and reduces launch-week surprises for web and mobile products.",
    excerpt:
      "Late bugs and slow manual regression delay launches. See where QA automation helps, what to automate first, and the mistakes that cancel the benefit.",
    category: "QA",
    publishedAt: "2025-12-04",
    readMinutes: estimateReadMinutes(qaAutomationSavesLaunchBody),
    body: qaAutomationSavesLaunchBody,
  },
  {
    slug: "whatsapp-automation-lahore-businesses",
    title: "WhatsApp Automation for Lahore Businesses: Start With Routing, Not Spam",
    metaTitle: "WhatsApp Automation in Lahore (2026) — Practical Guide for SMBs",
    metaDescription:
      "How Lahore businesses can use WhatsApp routing, FAQs, and light automation without hurting trust—plus when to involve APIs and engineering.",
    excerpt:
      "Unify your WhatsApp line, set business hours, and automate FAQs before broadcasts—patterns we see work for Lahore SMBs.",
    category: "Automation",
    publishedAt: "2025-11-30",
    readMinutes: estimateReadMinutes(whatsappAutomationBody),
    body: whatsappAutomationBody,
  },
  {
    slug: "website-cost-pakistan-2026",
    title: "How Much Does a Website Cost in Pakistan in 2026?",
    metaTitle: "Website Cost in Pakistan (2026) — Planning Guide for Lahore",
    metaDescription:
      "What drives website cost in Pakistan—scope, content, integrations—and how to scope a custom quote without invented stats.",
    excerpt:
      "Brochure sites, stores, and custom portals need different scopes. Here is how to budget and what to include in a written brief.",
    category: "Web development",
    publishedAt: "2025-11-28",
    readMinutes: estimateReadMinutes(websiteCostPakistanBody),
    body: websiteCostPakistanBody,
  },
  {
    slug: "website-essentials-lahore-2025",
    title: "Website Essentials for Lahore Companies in 2025",
    metaTitle: "Lahore Website Essentials — Speed, WhatsApp, and Trust",
    metaDescription:
      "What Lahore buyers expect from a vendor website: fast mobile pages, WhatsApp CTAs, clear services, and proof—without fake metrics.",
    excerpt:
      "What buyers expect from a Lahore vendor site: speed, WhatsApp, trust signals, and clarity on services.",
    category: "Web design",
    publishedAt: "2025-11-22",
    readMinutes: estimateReadMinutes(websiteEssentialsBody),
    body: websiteEssentialsBody,
  },
  {
    slug: "local-seo-lahore-businesses",
    title: "Local SEO for Lahore Businesses: What Actually Moves the Needle",
    metaTitle: "Local SEO Lahore — GBP, Citations & Mobile Tips",
    metaDescription:
      "Practical local SEO for Lahore SMBs: Google Business Profile, neighbourhood pages, citations, reviews, and WhatsApp tracking.",
    excerpt:
      "Google Business Profile, neighbourhood keywords, and fast pages — a practical local SEO checklist for Lahore SMBs.",
    category: "SEO",
    publishedAt: "2025-11-15",
    readMinutes: estimateReadMinutes(localSeoBody),
    body: localSeoBody,
  },
];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}

export function getLatestBlogPosts(limit = 3): BlogPost[] {
  return [...blogPosts].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)).slice(0, limit);
}

export function formatBlogDate(iso: string): string {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(iso));
}