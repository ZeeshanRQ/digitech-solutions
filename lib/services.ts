import type { ServiceDetail } from "./types";

const defaultProcess = [
  {
    step: "01",
    title: "Discovery call",
    description:
      "We learn your goals, audience, and constraints — usually over WhatsApp or a short video call.",
  },
  {
    step: "02",
    title: "Plan & proposal",
    description:
      "Clear scope, timeline, and custom quotes. No vague “packages” without deliverables.",
  },
  {
    step: "03",
    title: "Execute & report",
    description:
      "We ship in sprints with checkpoints. You get updates you can actually understand.",
  },
  {
    step: "04",
    title: "Optimize",
    description:
      "We review metrics, fix bottlenecks, and scale what works.",
  },
];

export const services: ServiceDetail[] = [
  {
    slug: "digital-marketing-paid-ads",
    title: "Digital Marketing & Paid Ads",
    category: "marketing",
    shortDescription:
      "Meta and Google campaigns built for Lahore audiences — tracking, creative, and optimization included.",
    overview:
      "We plan and run paid campaigns that match your offer and budget. From audience research to conversion tracking, every rupee is accounted for with readable reports — not vanity metrics.",
    includes: [
      "Channel strategy (Meta, Google, or both)",
      "Campaign setup with conversion tracking",
      "Ad copy and creative direction",
      "Audience testing and budget pacing",
      "Weekly performance snapshots",
      "Landing page recommendations",
    ],
    process: defaultProcess,
    faqs: [
      {
        question: "What budget do I need to start?",
        answer:
          "Ad spend is separate from our management fee. We’ll recommend a realistic spend range in your proposal after discovery.",
      },
      {
        question: "Do you manage creative production?",
        answer:
          "We direct creative and can produce basic static ads in-house. Video or studio shoots can be scoped separately.",
      },
    ],
    metaDescription:
      "Meta & Google ads management in Lahore. Digitech Solutions runs trackable paid campaigns for local businesses.",
  },
  {
    slug: "social-media-management",
    title: "Social Media Management",
    category: "marketing",
    shortDescription:
      "Consistent posting, community replies, and content calendars aligned with your brand.",
    overview:
      "Your social channels should support sales — not just look active. We handle planning, publishing, and light community management with brand-consistent visuals and copy.",
    includes: [
      "Content calendar (monthly)",
      "Post design and captions",
      "Platform-specific formats",
      "Comment/DM response guidelines",
      "Monthly performance summary",
      "Optional paid boost coordination",
    ],
    process: defaultProcess,
    faqs: [
      {
        question: "Which platforms do you support?",
        answer: "Instagram, Facebook, LinkedIn, and TikTok are most common for our Lahore clients.",
      },
      {
        question: "Do you shoot photo/video on-site?",
        answer:
          "We can coordinate shoots or work from your assets. On-site production is quoted separately.",
      },
    ],
    metaDescription:
      "Social media management for Lahore businesses — content, design, and reporting by Digitech Solutions.",
  },
  {
    slug: "seo",
    title: "SEO & Local SEO",
    category: "marketing",
    shortDescription:
      "Technical SEO, local listings, and content that helps Lahore customers find you on Google.",
    overview:
      "Ranking in Lahore means sharp local signals and fast, trustworthy pages. We audit your site, fix technical issues, optimize Google Business Profile, and build content around real search intent.",
    includes: [
      "Technical SEO audit & fixes",
      "On-page optimization",
      "Google Business Profile optimization",
      "Local citation recommendations",
      "Content briefs for target keywords",
      "Monthly rank & traffic reporting",
    ],
    process: defaultProcess,
    faqs: [
      {
        question: "How long until SEO results?",
        answer:
          "Local SEO often shows movement in 8–12 weeks; competitive terms take longer. We set expectations upfront.",
      },
      {
        question: "Do you guarantee page-one rankings?",
        answer:
          "No ethical agency guarantees positions. We guarantee documented work and transparent reporting.",
      },
    ],
    metaDescription:
      "SEO and local SEO services in Lahore — technical fixes, GBP, and content from Digitech Solutions.",
  },
  {
    slug: "website-ecommerce-design",
    title: "Website & E-commerce Design",
    category: "marketing",
    shortDescription:
      "Fast, mobile-first websites and stores — built to convert, not just to sit on a generic template.",
    overview:
      "We design and develop marketing sites and e-commerce experiences that load quickly and guide visitors to WhatsApp, forms, or checkout. Clean UX, strong Core Web Vitals, and SEO-ready structure.",
    includes: [
      "UX wireframes & visual design",
      "Responsive Next.js or static build",
      "Contact/WhatsApp CTAs",
      "Basic on-page SEO setup",
      "Analytics & Search Console hookup",
      "Training handoff documentation",
    ],
    process: defaultProcess,
    faqs: [
      {
        question: "WordPress or custom?",
        answer:
          "We prefer modern static or Next.js stacks for speed and security. WordPress is available if you require it.",
      },
      {
        question: "Who provides domain and hosting?",
        answer:
          "You retain ownership. We recommend providers and can deploy for you.",
      },
    ],
    metaDescription:
      "Website and e-commerce development in Lahore — fast, modern sites by Digitech Solutions.",
  },
  {
    slug: "branding-business-naming",
    title: "Branding & Business Naming",
    category: "marketing",
    shortDescription:
      "Naming workshops, identity systems, and guidelines that scale across web and print.",
    overview:
      "A coherent brand helps every ad and page convert better. We facilitate naming, define voice and visuals, and deliver assets your team can reuse.",
    includes: [
      "Naming shortlist & rationale",
      "Logo concepts (vector)",
      "Color, type, and spacing system",
      "Basic brand guidelines PDF",
      "Social profile templates",
      "Domain availability check (advisory)",
    ],
    process: defaultProcess,
    faqs: [
      {
        question: "How many naming rounds?",
        answer: "Typically two structured rounds with trademark disclaimer — legal registration is your responsibility.",
      },
    ],
    metaDescription:
      "Branding and business naming in Lahore — logo, identity, and guidelines from Digitech Solutions.",
  },
  {
    slug: "graphic-design-3d-modelling",
    title: "Graphic Design & 3D Modelling",
    category: "marketing",
    shortDescription:
      "Campaign creatives, brochures, signage mockups, and 3D visuals for pitches and web.",
    overview:
      "From social ads to exhibition visuals, we produce design assets that match your brand system — including lightweight 3D mockups for stalls, packaging, or product hero shots.",
    includes: [
      "Print & digital layout design",
      "Social ad sizes",
      "3D mockups / simple modelling",
      "Source files on delivery",
      "Revision rounds per scope",
      "Export for web and print",
    ],
    process: defaultProcess,
    faqs: [
      {
        question: "What 3D tools do you use?",
        answer: "Blender and similar tools for mockups; complex CAD may need a specialist partner.",
      },
    ],
    metaDescription:
      "Graphic design and 3D modelling in Lahore for marketing and signage — Digitech Solutions.",
  },
  {
    slug: "content-writing",
    title: "Content Writing",
    category: "marketing",
    shortDescription:
      "Website copy, blogs, and ad scripts tuned for Lahore audiences and search intent.",
    overview:
      "Clear writing turns traffic into leads. We produce landing pages, service pages, blogs, and ad copy with SEO structure — without keyword stuffing.",
    includes: [
      "Briefs aligned to SEO targets",
      "Website & landing page copy",
      "Blog articles",
      "Ad and social captions",
      "Proofreading & tone guide",
      "CMS-ready formatting",
    ],
    process: defaultProcess,
    faqs: [
      {
        question: "English, Urdu, or both?",
        answer: "Primarily English for web SEO; Urdu copy can be scoped for social or print.",
      },
    ],
    metaDescription:
      "SEO content writing for Lahore businesses — web copy and blogs by Digitech Solutions.",
  },
  {
    slug: "full-stack-web-development",
    title: "Full-Stack Web Development",
    category: "engineering",
    shortDescription:
      "React/Next.js frontends and Node/Python APIs in one team — portals, SaaS, and internal tools with QA built in.",
    overview:
      "We ship complete web products: responsive TypeScript UI, SQL-backed APIs, auth, integrations, and automated tests. No split between a “frontend agency” and a separate backend shop.",
    includes: [
      "Discovery & technical design",
      "React, Next.js, TypeScript, Tailwind UI",
      "Node.js or Python APIs & SQL data layer",
      "Auth, roles, admin panels",
      "Integrations (payments, CRM, messaging)",
      "Playwright/Postman QA on critical paths",
      "Deployment, docs, and handover",
    ],
    process: defaultProcess,
    faqs: [
      {
        question: "Can you maintain after launch?",
        answer: "Yes — monthly retainers or per-sprint support are available.",
      },
    ],
    metaDescription:
      "Full-stack web development in Lahore — React, Next.js, Node, Python, APIs, and test automation by Digitech Solutions.",
  },
  {
    slug: "qa-test-automation",
    title: "QA & Test Automation",
    category: "engineering",
    shortDescription:
      "Selenium, Playwright, and API tests that catch regressions before your users do.",
    overview:
      "Manual QA doesn’t scale. We implement automated UI and API test suites integrated with your pipeline — the same stack our founder used in production engineering roles.",
    includes: [
      "Test strategy & coverage plan",
      "Playwright/Selenium UI suites",
      "Postman/Newman API tests",
      "CI integration (GitHub Actions, etc.)",
      "Flaky test triage",
      "Handover & training",
    ],
    process: defaultProcess,
    faqs: [
      {
        question: "Do you only test sites you built?",
        answer: "No — we automate tests for existing products too.",
      },
    ],
    metaDescription:
      "QA test automation services in Lahore — Playwright, Selenium, API testing by Digitech Solutions.",
  },
  {
    slug: "ai-chatbots-whatsapp-automation",
    title: "AI Chatbots & WhatsApp Automation",
    category: "engineering",
    shortDescription:
      "WhatsApp flows and AI assistants that qualify leads and answer FAQs 24/7.",
    overview:
      "Most Lahore leads start on WhatsApp. We build compliant automation — menus, CRM handoff, and AI assistants grounded in your FAQs — so your team responds faster.",
    includes: [
      "Conversation flow design",
      "WhatsApp Business API guidance",
      "FAQ/knowledge grounding",
      "Lead tagging & notifications",
      "Analytics on response times",
      "Human handoff rules",
    ],
    process: defaultProcess,
    faqs: [
      {
        question: "Is WhatsApp API required?",
        answer:
          "High-volume automation usually needs the Business API. We’ll outline options for your scale.",
      },
    ],
    metaDescription:
      "AI chatbots and WhatsApp automation in Lahore — Digitech Solutions.",
  },
  {
    slug: "ai-development-integration",
    title: "AI Development & Integration",
    category: "engineering",
    shortDescription:
      "LLM apps, agents, and RAG on your data — OpenAI, Claude, and Gemini integrated into web products with evals.",
    overview:
      "We engineer AI features inside your product: retrieval on private documents, copilots, API integrations, and prompt evals — distinct from WhatsApp chatbots and from workflow-only automation.",
    includes: [
      "Use-case discovery and feasibility",
      "RAG pipelines on your documents or data",
      "OpenAI, Claude, and Gemini API integration",
      "Agents and tool use with guardrails",
      "In-app AI UX (streaming, citations, feedback)",
      "Prompt engineering and evaluation suites",
    ],
    process: defaultProcess,
    faqs: [
      {
        question: "Is this the same as WhatsApp chatbots?",
        answer:
          "No — chatbots focus on messaging channels and FAQs. This service builds AI inside your web app or backend with RAG, agents, and production evals.",
      },
    ],
    metaDescription:
      "AI development and integration in Lahore — LLM apps, RAG, agents, and API integration by Digitech Solutions.",
  },
  {
    slug: "gohighlevel-crm",
    title: "GoHighLevel CRM & Funnels",
    category: "engineering",
    shortDescription:
      "CRM pipelines, funnels, calendars, and follow-up automations configured for your sales process.",
    overview:
      "We set up GoHighLevel so leads from ads, forms, and WhatsApp land in pipelines you can actually use — with landing pages, booking, and SMS, email, or WhatsApp follow-ups. Ideal for agencies and service businesses that want one hub instead of scattered tools.",
    includes: [
      "Account sub-account setup and permissions",
      "CRM pipelines, stages, and lead sources",
      "Funnels and landing pages tied to your offers",
      "Calendars and appointment booking flows",
      "Automated SMS, email, and WhatsApp follow-ups",
      "Reputation and review-request workflows",
      "Snapshot import/export for repeatable agency setups",
    ],
    process: defaultProcess,
    faqs: [
      {
        question: "Do you sell GoHighLevel licenses?",
        answer:
          "No — you subscribe directly with GoHighLevel (or your agency plan). We implement and document your setup on the account you control.",
      },
      {
        question: "Can you connect ads and WhatsApp?",
        answer:
          "Yes — we wire forms, Meta leads, and WhatsApp conversations into pipelines and automations where your plan allows.",
      },
    ],
    metaDescription:
      "GoHighLevel CRM, funnels and automation setup in Lahore — pipelines, booking, and follow-ups by Digitech Solutions.",
  },
  {
    slug: "n8n-automation",
    title: "n8n & Workflow Automation",
    category: "engineering",
    shortDescription:
      "n8n workflows that connect forms, CRMs, Sheets, WhatsApp, Slack, and email without brittle one-off scripts.",
    overview:
      "When Zapier limits or per-task pricing bite, n8n gives you owned workflows. We design, build, and document automations — lead routing, scheduled reports, notifications, and optional AI steps — on cloud or self-hosted n8n you control.",
    includes: [
      "Workflow discovery and diagramming",
      "n8n cloud or self-hosted setup guidance",
      "Integrations: forms, CRMs, Google Sheets, email, Slack, WhatsApp",
      "Lead routing and assignment rules",
      "Scheduled reports and alerts",
      "Optional AI/agent nodes with guardrails",
      "Handover docs and failure notifications",
    ],
    process: defaultProcess,
    faqs: [
      {
        question: "Self-hosted or cloud?",
        answer:
          "Both work. We recommend based on your compliance, volume, and who will maintain the server.",
      },
      {
        question: "Are you an official n8n partner?",
        answer:
          "No official partnership — we are hands-on implementers; you hold the n8n account and hosting.",
      },
    ],
    metaDescription:
      "n8n workflow automation in Lahore — CRM, Sheets, WhatsApp and reporting integrations by Digitech Solutions.",
  },
];

export function getServiceBySlug(slug: string): ServiceDetail | undefined {
  return services.find((s) => s.slug === slug);
}

export const marketingServices = services.filter((s) => s.category === "marketing");
export const engineeringServices = services.filter((s) => s.category === "engineering");