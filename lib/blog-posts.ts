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
  goHighLevelVsHubspotFaqs,
  localSeoBody,
  localSeoFaqs,
  n8nAutomationIdeasFaqs,
  n8nAutomationPakistanBody,
  qaAutomationFaqs,
  qaAutomationSavesLaunchBody,
  websiteCostFaqs,
  websiteCostPakistanBody,
  websiteEssentialsBody,
  websiteEssentialsFaqs,
  whatsappAutomationBody,
  whatsappAutomationFaqs,
} from "./blog-article-bodies";
import {
  mvpCostTimelineBody,
  mvpCostTimelineFaqs,
  offshoreVsLocalBody,
  offshoreVsLocalFaqs,
} from "./blog-global-articles";
import type { ServiceFAQ } from "./types";
import { generatedPosts } from "./blog-generated";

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
    slug: "offshore-web-agency-vs-local",
    title: "Offshore Web Agency vs a Local One: An Honest Guide",
    metaTitle: "Offshore vs Local Web Agency",
    metaDescription:
      "When an offshore web agency is a sound choice, when a local one is, and what to ask either partner about hours, ownership and risk.",
    excerpt:
      "A decision guide for founders comparing a local agency with a remote team: where each fits, the risks that are real, and the questions to ask before you sign.",
    category: "Web development",
    tags: ["Hiring", "Agencies"],
    publishedAt: "2026-12-11",
    readMinutes: estimateReadMinutes(offshoreVsLocalBody),
    body: offshoreVsLocalBody,
    faqs: offshoreVsLocalFaqs,
  },
  {
    slug: "what-an-mvp-costs",
    title: "What an MVP Costs, and What Sets the Timeline",
    metaTitle: "What an MVP Costs to Build",
    metaDescription:
      "What sets the cost and timeline of a software MVP, which cuts still leave a product, and how to compare quotes without a published price.",
    excerpt:
      "An MVP is a cut list, not a cheap website. What moves the price and the calendar, and how to read a quote when no honest agency prints a number.",
    category: "Web development",
    tags: ["MVP", "Product"],
    publishedAt: "2026-12-10",
    readMinutes: estimateReadMinutes(mvpCostTimelineBody),
    body: mvpCostTimelineBody,
    faqs: mvpCostTimelineFaqs,
  },
  {
    slug: "building-ai-agent-workflows-n8n",
    title: "Building AI Agent Workflows in n8n: A Practical Guide",
    metaTitle: "AI Agent Workflows in n8n",
    metaDescription:
      "A practical guide to building AI agent workflows in n8n: scoping, data flow, tools, guardrails, error handling, testing, and operating them safely.",
    excerpt:
      "Ten practical steps for building an AI agent workflow in n8n, from narrow scoping and tools to guardrails, testing, and monitoring.",
    category: "AI",
    tags: ["AI Agents", "n8n", "Automation", "Workflows"],
    publishedAt: "2026-11-28",
    readMinutes: estimateReadMinutes(buildingAiAgentWorkflowsN8n.body),
    body: buildingAiAgentWorkflowsN8n.body,
    faqs: buildingAiAgentWorkflowsN8n.faqs,
  },
  {
    slug: "ai-agents-vs-traditional-automation",
    title: "AI Agents vs Traditional Automation: Which Do You Need?",
    metaTitle: "AI Agents vs Automation",
    metaDescription:
      "An honest comparison of AI agents and rule-based automation: predictability, cost, debugging, and how to combine them in one workflow.",
    excerpt:
      "Rule-based workflows and AI agents solve different problems. Learn where each wins and how to combine them without over-engineering.",
    category: "AI",
    tags: ["AI Agents", "Automation", "n8n"],
    publishedAt: "2026-11-26",
    readMinutes: estimateReadMinutes(aiAgentsVsTraditionalAutomation.body),
    body: aiAgentsVsTraditionalAutomation.body,
    faqs: aiAgentsVsTraditionalAutomation.faqs,
  },
  {
    slug: "what-are-ai-agents-business",
    title: "What Are AI Agents? A Plain-English Guide for Businesses",
    metaTitle: "AI Agents Explained for Firms",
    metaDescription:
      "What AI agents are, how they differ from chatbots and scripts, which business tasks suit them first, and how to use them with sensible safeguards.",
    excerpt:
      "A clear explanation of AI agents for business owners: what they do, where they fall short, and how to pick a safe first project.",
    category: "AI",
    tags: ["AI Agents", "Automation", "Business"],
    publishedAt: "2026-11-24",
    readMinutes: estimateReadMinutes(whatAreAiAgentsBusiness.body),
    body: whatAreAiAgentsBusiness.body,
    faqs: whatAreAiAgentsBusiness.faqs,
  },
  {
    slug: "chatgpt-vs-custom-ai-assistants",
    title: "ChatGPT vs Custom AI Assistants: What Should Your Business Use?",
    metaTitle: "ChatGPT vs Custom Assistants",
    metaDescription:
      "When a general tool like ChatGPT is enough and when a custom AI assistant with your data, channels, and guardrails is worth building.",
    excerpt:
      "Not every business needs a custom build. A fair comparison of ChatGPT and custom assistants, with a simple decision guide.",
    category: "AI",
    tags: ["AI Assistants", "ChatGPT", "Chatbots"],
    publishedAt: "2026-11-22",
    readMinutes: estimateReadMinutes(chatgptVsCustomAssistants.body),
    body: chatgptVsCustomAssistants.body,
    faqs: chatgptVsCustomAssistants.faqs,
  },
  {
    slug: "ai-agents-n8n-whatsapp-workflows",
    title: "AI Agents and Automation with n8n and WhatsApp: How the Pieces Fit",
    metaTitle: "AI Agents, n8n & WhatsApp",
    metaDescription:
      "How to combine n8n, WhatsApp, and an AI model into an agent workflow: architecture, tools, handover, reliability, and platform rules.",
    excerpt:
      "A practical look at WhatsApp AI agents built on n8n: the layers, safe tool use, human handover, and monitoring.",
    category: "AI",
    tags: ["AI Agents", "n8n", "WhatsApp", "Automation"],
    publishedAt: "2026-11-20",
    readMinutes: estimateReadMinutes(aiAgentsN8nWhatsappWorkflows.body),
    body: aiAgentsN8nWhatsappWorkflows.body,
    faqs: aiAgentsN8nWhatsappWorkflows.faqs,
  },
  {
    slug: "ai-digital-marketing-practical",
    title: "AI for Digital Marketing: Practical Uses, Limits, and How to Start",
    metaTitle: "AI for Digital Marketing",
    metaDescription:
      "Where AI helps in content, SEO, paid ads, social media and reporting, plus the risks to manage and a simple plan for a business to start.",
    excerpt:
      "AI will not run your marketing for you, but it can remove grind. See where it helps, where it misleads, and how to pilot it.",
    category: "AI",
    tags: ["AI Marketing", "Digital Marketing", "SEO", "Content"],
    publishedAt: "2026-11-18",
    readMinutes: estimateReadMinutes(aiDigitalMarketingPractical.body),
    body: aiDigitalMarketingPractical.body,
    faqs: aiDigitalMarketingPractical.faqs,
  },
  {
    slug: "ai-chatbots-pakistan-24-7",
    title: "How Small Businesses Can Use AI Chatbots to Stay Responsive 24/7",
    metaTitle: "AI Chatbots for Business",
    metaDescription:
      "A practical guide for small businesses on AI chatbots and WhatsApp: use cases, Urdu and Roman Urdu, limits, and how to run a safe pilot.",
    excerpt:
      "What an AI chatbot can and cannot do for a small business on WhatsApp, and how to start with a small, low-risk pilot.",
    category: "AI",
    tags: ["AI Chatbots", "WhatsApp", "Automation"],
    publishedAt: "2026-11-16",
    readMinutes: estimateReadMinutes(aiChatbotsPakistan.body),
    body: aiChatbotsPakistan.body,
    faqs: aiChatbotsPakistan.faqs,
  },
  {
    slug: "gohighlevel-vs-hubspot-small-business",
    title: "GoHighLevel vs HubSpot for Small Businesses: An Honest Comparison",
    metaTitle: "GoHighLevel vs HubSpot",
    metaDescription:
      "GoHighLevel vs HubSpot for small teams: pipelines, WhatsApp fit, cost of ownership, and how to pilot either tool without hype or invented stats.",
    excerpt:
      "Which CRM fits your team? Compare GoHighLevel and HubSpot by pipeline, follow-up, WhatsApp reality, and total cost—without hype or invented stats.",
    category: "CRM",
    tags: ["CRM", "GoHighLevel"],
    publishedAt: "2026-11-14",
    readMinutes: estimateReadMinutes(goHighLevelVsHubspotBody),
    body: goHighLevelVsHubspotBody,
    faqs: goHighLevelVsHubspotFaqs,
  },
  {
    slug: "n8n-automation-ideas-pakistan",
    title: "n8n Automation Ideas for Growing Businesses",
    metaTitle: "n8n Workflow Ideas for Teams",
    metaDescription:
      "Practical n8n workflow ideas for growing businesses: lead routing, reminders, reporting, onboarding, and support triage—plus hosting and security tips.",
    excerpt:
      "Eight n8n workflow ideas for growing businesses, from lead routing and invoice reminders to reporting and onboarding checklists.",
    category: "Automation",
    tags: ["n8n", "Automation"],
    publishedAt: "2026-11-12",
    readMinutes: estimateReadMinutes(n8nAutomationPakistanBody),
    body: n8nAutomationPakistanBody,
    faqs: n8nAutomationIdeasFaqs,
  },
  {
    slug: "why-qa-automation-saves-launch-time",
    title: "Why QA Automation Saves Launch Time",
    metaTitle: "QA Automation Saves Launch Time",
    metaDescription:
      "How automated testing shortens feedback loops, protects late changes, and reduces launch-week surprises for web and mobile products.",
    excerpt:
      "Late bugs and slow manual regression delay launches. See where QA automation helps, what to automate first, and the mistakes that cancel the benefit.",
    category: "QA",
    tags: ["QA", "Testing"],
    publishedAt: "2026-11-08",
    readMinutes: estimateReadMinutes(qaAutomationSavesLaunchBody),
    body: qaAutomationSavesLaunchBody,
    faqs: qaAutomationFaqs,
  },
  {
    slug: "whatsapp-automation-lahore-businesses",
    title: "WhatsApp Automation: Start With Routing, Not Spam",
    metaTitle: "WhatsApp Routing Before Bots",
    metaDescription:
      "How businesses can use WhatsApp routing, FAQs and light automation without hurting trust, and when APIs and engineering should get involved.",
    excerpt:
      "Unify your WhatsApp line, set business hours, and automate FAQs before broadcasts—patterns we see work for small businesses.",
    category: "Automation",
    tags: ["WhatsApp", "Automation"],
    publishedAt: "2026-11-05",
    readMinutes: estimateReadMinutes(whatsappAutomationBody),
    body: whatsappAutomationBody,
    faqs: whatsappAutomationFaqs,
  },
  {
    slug: "website-cost-pakistan-2026",
    title: "What Drives the Cost of a Website?",
    metaTitle: "What Drives Website Project Cost",
    metaDescription:
      "What drives the cost of a website: scope, content and integrations, and how to brief a custom quote without invented prices or filler features.",
    excerpt:
      "Brochure sites, stores, and custom portals need different scopes. Here is how to budget and what to include in a written brief.",
    category: "Web development",
    tags: ["Websites", "Quotes"],
    publishedAt: "2026-10-28",
    readMinutes: estimateReadMinutes(websiteCostPakistanBody),
    body: websiteCostPakistanBody,
    faqs: websiteCostFaqs,
  },
  {
    slug: "website-essentials-lahore-2026",
    title: "Website Essentials for Growing Companies",
    metaTitle: "Website Essentials Buyers Check",
    metaDescription:
      "What buyers expect from a vendor website: fast mobile pages, WhatsApp CTAs, clear services and proof, without fake metrics or filler claims.",
    excerpt:
      "What buyers expect from a vendor site: speed, WhatsApp, trust signals, and clarity on services.",
    category: "Web design",
    tags: ["Websites", "Web design"],
    publishedAt: "2026-10-22",
    readMinutes: estimateReadMinutes(websiteEssentialsBody),
    body: websiteEssentialsBody,
    faqs: websiteEssentialsFaqs,
  },
  {
    slug: "local-seo-lahore-businesses",
    title: "Local SEO: What Actually Moves the Needle",
    metaTitle: "Local SEO Steps That Matter",
    metaDescription:
      "Practical local SEO for service businesses: Google Business Profile, neighbourhood pages, citations, reviews and WhatsApp enquiry tracking.",
    excerpt:
      "Google Business Profile, neighbourhood keywords, and fast pages — a practical local SEO checklist for service businesses.",
    category: "SEO",
    tags: ["SEO", "Local SEO"],
    publishedAt: "2026-10-15",
    readMinutes: estimateReadMinutes(localSeoBody),
    body: localSeoBody,
    faqs: localSeoFaqs,
  },
  ...generatedPosts,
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