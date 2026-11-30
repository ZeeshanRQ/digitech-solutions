import type { ServiceFAQ } from "@/lib/types";

export const aboutStoryParagraphs = [
  "Digitech Solutions started from engineering work — QA automation, APIs, and backends — not from a slide deck. Our founder’s background is in production software and test discipline, which shapes how we run marketing projects too: clear scope, documented handover, and systems that do not break when traffic spikes.",
  "Today we are a Lahore-based team that combines digital marketing with software delivery. Campaigns, SEO, and design sit alongside custom web apps, CRM setup, n8n workflows, and WhatsApp automation. Clients in Pakistan and worldwide work with us when they want one partner who understands both growth and engineering.",
  "We are independent — not a subsidiary of any client brand. Testimonials on this site reflect real project relationships; they do not mean we operate inside another company’s organisation.",
];

export const aboutMission = {
  title: "Mission",
  description:
    "Help businesses in Lahore, Pakistan, and abroad grow with honest marketing and dependable software — scoped clearly, delivered with documentation, and handed over with full ownership.",
};

export const aboutVision = {
  title: "Vision",
  description:
    "A regional agency known for bridging WhatsApp-first sales culture with modern web performance, automation, and QA — without hype or lock-in.",
};

export const aboutValues = [
  { title: "Honesty", description: "No invented metrics on proposals. We label placeholders and quote after discovery." },
  { title: "Ownership", description: "Your accounts, code, and creatives belong to you when the engagement ends." },
  { title: "Clear communication", description: "WhatsApp for speed, written scope for clarity, and updates you can forward to your team." },
  { title: "Quality", description: "Mobile-first builds, tested releases, and marketing assets that match brand guidelines." },
  { title: "Speed with discipline", description: "Fast iterations that still respect checkpoints — not chaos dressed as agility." },
  { title: "Long-term partnership", description: "We prefer retainers and repeat projects when the fit is right, not one-off churn." },
] as const;

export const whyChooseDigitech = [
  {
    title: "Marketing plus engineering",
    description: "One team for ads, SEO, websites, APIs, QA, and automation — fewer handoffs between vendors.",
  },
  {
    title: "Engineer-led delivery",
    description: "Technical decisions are grounded in how software is built and maintained, not only how decks look.",
  },
  {
    title: "WhatsApp-native workflow",
    description: "We design funnels, sites, and automations around how Lahore buyers actually enquire.",
  },
  {
    title: "Custom quotes",
    description: "No public price list — scope and timeline are written before work begins.",
  },
  {
    title: "Documentation and handover",
    description: "Runbooks, credentials lists, and training so you are not dependent on us forever.",
  },
  {
    title: "Remote-friendly",
    description: "Time zones and reporting rhythms agreed upfront for clients outside Pakistan.",
  },
] as const;

export const aboutFaqs: ServiceFAQ[] = [
  {
    question: "Where is Digitech Solutions based?",
    answer:
      "We are based in Lahore, Pakistan, and work with clients locally and internationally. Most discovery happens on WhatsApp or short video calls.",
  },
  {
    question: "Do you only work with large companies?",
    answer:
      "No. We work with startups, SMBs, and established brands. Fit matters more than headcount — we look for projects where clear scope and communication are possible.",
  },
  {
    question: "Are you a software house or a marketing agency?",
    answer:
      "Both. We run campaigns and content, and we build web apps, integrations, CRM setups, and test automation. Many clients use one side first and expand later.",
  },
  {
    question: "How do you price projects?",
    answer:
      "Every engagement is quoted after discovery. There is no fixed price list on the website. Message us with your goal and we reply with a written scope and custom quote.",
  },
  {
    question: "Who owns the work you deliver?",
    answer:
      "You do — accounts, repositories, design files, and ad account access are transferred as agreed in the proposal.",
  },
  {
    question: "Can you work with our existing team or vendors?",
    answer:
      "Yes. We often collaborate with in-house marketers, other agencies, or offshore dev teams, as long as roles and access are clear.",
  },
];