import type { ServiceFAQ } from "@/lib/types";

export const aboutStoryParagraphs = [
  "Digitech Solutions started from engineering work — QA automation, APIs, and backends — not from a slide deck. Our founder’s background is in production software and test discipline, which shapes how we run marketing projects too: clear scope, documented handover, and systems that do not break when traffic spikes.",
  "Today we are a team that combines digital marketing with software delivery. Campaigns, SEO, and design sit alongside custom web apps, CRM setup, n8n workflows, and WhatsApp automation. Clients around the world work with us when they want one partner who understands both growth and engineering.",
  "We are independent — not a subsidiary of any client brand. Testimonials on this site reflect real project relationships; they do not mean we operate inside another company’s organisation.",
];

export const aboutMission = {
  title: "Mission",
  description:
    "Help businesses around the world grow with honest marketing and dependable software — scoped clearly, delivered with documentation, and handed over with full ownership.",
};

export const aboutVision = {
  title: "Vision",
  description:
    "A regional agency known for bridging WhatsApp-first sales culture with modern web performance, automation, and QA — without hype or lock-in.",
};

export const aboutValues = [
  { title: "Honesty", description: "No invented metrics on proposals. We describe what we will do plainly and quote after discovery." },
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
    description: "We design funnels, sites, and automations around how buyers actually enquire.",
  },
  {
    title: "Custom quotes",
    description: "Hourly work from $25/hr and projects from $1,000. The final quote is written after a call.",
  },
  {
    title: "Documentation and handover",
    description: "Runbooks, credentials lists, and training so you are not dependent on us forever.",
  },
  {
    title: "Remote-friendly",
    description: "Time zones and reporting rhythms agreed upfront.",
  },
] as const;

export const aboutFaqs: ServiceFAQ[] = [
  {
    question: "Where is Digitech Solutions based?",
    answer:
      "Our office is at 29 C, Punjab Government Employees Cooperative Housing Society, Phase 2, College Road, Lahore, Pakistan. We also work with clients internationally — most discovery happens on WhatsApp or short video calls; in-person visits are by appointment.",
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
      "Hourly work starts from $25/hr and projects start from $1,000. A paid discovery or pilot is available when the brief needs a first step. The final quote is written after a call.",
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