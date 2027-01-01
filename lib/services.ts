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
    slug: "full-stack-web-development",
    title: "Full-Stack Web Development",
    category: "engineering",
    menuTagline: "Web apps from UI to database",
    shortDescription:
      "Custom web app development with React/Next.js and Node/Python APIs in one team — portals, SaaS, and internal tools with QA built in.",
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
      "Custom web app development with React, Next.js, Node or Python. Portals, dashboards and SaaS, with auth, integrations and a written quote.",
  },
  {
    slug: "nextjs-development",
    title: "Next.js Development",
    category: "engineering",
    menuTagline: "Fast sites and apps in Next.js",
    shortDescription:
      "A Next.js development agency for marketing sites, e-commerce, web apps and headless CMS builds — with speed, SEO and Core Web Vitals in mind.",
    overview:
      "We design and build with Next.js for businesses in Europe and around the world: marketing sites, storefronts, web apps and headless CMS experiences that stay fast and ready for search.",
    includes: [
      "Discovery and information architecture",
      "Next.js architecture and rendering plan",
      "Marketing sites and landing pages",
      "E-commerce storefronts",
      "Web apps and customer portals",
      "Headless CMS setup",
      "Performance, SEO and Core Web Vitals",
      "Launch, documentation and handover",
    ],
    process: defaultProcess,
    faqs: [
      {
        question: "What do you build with Next.js?",
        answer:
          "Marketing sites, e-commerce storefronts, web apps and headless CMS builds, with performance and SEO planned from the start.",
      },
    ],
    metaDescription:
      "Next.js development agency for marketing sites, e-commerce and web apps. Fast, SEO-ready builds with strong Core Web Vitals and a clear process.",
  },
  {
    slug: "hire-developers",
    title: "Hire Developers",
    category: "engineering",
    menuTagline: "Dedicated devs for your team",
    shortDescription:
      "Hire dedicated Next.js, React, Node and Python developers — plus QA and AI skills — as a dedicated engineer, team extension or scoped project.",
    overview:
      "Add engineering capacity you can direct. Hire a dedicated developer, extend your team, or run a project-based engagement with skills in Next.js, React, Node, Python, QA and AI integration.",
    includes: [
      "Dedicated developer engagements",
      "Team extension alongside your staff",
      "Project-based delivery with milestones",
      "Next.js, React, Node and Python",
      "QA and test automation",
      "Practical AI integration",
      "Work in repositories you control",
      "Agreed overlap and communication rhythm",
    ],
    process: defaultProcess,
    faqs: [
      {
        question: "Which skills can we hire for?",
        answer:
          "Next.js, React, Node, Python, QA and test automation, and AI integration, agreed in discovery around the work you need.",
      },
    ],
    metaDescription:
      "Hire dedicated developers for Next.js, React, Node, Python, QA and AI work. Choose a dedicated engineer, team extension or a scoped project.",
  },
  {
    slug: "qa-test-automation",
    title: "QA & Test Automation",
    category: "engineering",
    menuTagline: "Catch bugs before customers do",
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
      "QA and test automation from Digitech Solutions — Playwright, Selenium, and API testing.",
  },
  {
    slug: "ai-chatbots-whatsapp-automation",
    title: "AI Chatbots & WhatsApp Automation",
    category: "engineering",
    menuTagline: "WhatsApp bots for FAQs and leads",
    shortDescription:
      "WhatsApp flows and AI assistants that qualify leads and answer FAQs 24/7.",
    overview:
      "Many enquiries start on WhatsApp. We build compliant automation — menus, CRM handoff, and AI assistants grounded in your FAQs — so your team responds faster.",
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
      "AI chatbots and WhatsApp automation from Digitech Solutions.",
  },
  {
    slug: "ai-development-integration",
    title: "AI Development & Integration",
    category: "engineering",
    menuTagline: "AI features inside your product",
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
      "AI development and integration from Digitech Solutions — LLM apps, RAG, agents, and API integration.",
  },
  {
    slug: "gohighlevel-crm",
    title: "GoHighLevel CRM & Funnels",
    category: "engineering",
    menuTagline: "Pipelines, funnels, follow-ups",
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
      "GoHighLevel CRM, funnels and automation setup from Digitech Solutions — pipelines, booking, and follow-ups.",
  },
  {
    slug: "n8n-automation",
    title: "n8n & Workflow Automation",
    category: "engineering",
    menuTagline: "Connect your tools with n8n",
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
      "n8n workflow automation from Digitech Solutions — CRM, Sheets, WhatsApp and reporting integrations.",
  },
  {
    slug: "ai-lead-generation-outreach",
    title: "AI Lead Generation & Outreach",
    category: "engineering",
    menuTagline: "Find leads and draft reviewed outreach",
    shortDescription:
      "Discover companies from jobs, ads and social posts, enrich records, draft personal outreach, and sync replies to your CRM.",
    overview:
      "We build a reviewed outbound pipeline: public lead signals, enrichment, AI-assisted drafts, opt-outs, and CRM sync. A person approves messages before they go out.",
    includes: [
      "Lead discovery from agreed public sources",
      "Enrichment with tools such as Apollo or Apify",
      "n8n workflows and AI agent drafts",
      "Human approval before sending",
      "Opt-out handling and suppression lists",
      "CRM sync, including GoHighLevel when used",
      "Handover notes and account ownership",
    ],
    process: defaultProcess,
    faqs: [
      {
        question: "Do messages go out without review?",
        answer: "No. Drafts wait for approval, and every sequence includes an opt-out path.",
      },
    ],
    metaDescription:
      "AI lead generation and outreach automation from Digitech Solutions — discovery, enrichment, reviewed sending, and CRM sync.",
  },
  {
    slug: "digital-marketing-paid-ads",
    title: "Digital Marketing & Paid Ads",
    category: "marketing",
    menuTagline: "Meta and Google ads that bring leads",
    shortDescription:
      "Meta and Google campaigns built around your audience — tracking, creative, and optimization included.",
    overview:
      "We plan and run paid campaigns that match your offer and budget. From audience research to conversion tracking, your ad spend is accounted for with readable reports — not vanity metrics.",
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
      "Meta and Google ads management from Digitech Solutions: trackable paid campaigns, clear reporting, and creative built around your offer.",
  },
  {
    slug: "social-media-management",
    title: "Social Media Management",
    category: "marketing",
    menuTagline: "Consistent posts, real engagement",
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
        answer: "Instagram, Facebook, LinkedIn, and TikTok are the platforms we use most often.",
      },
      {
        question: "Do you shoot photo/video on-site?",
        answer:
          "We can coordinate shoots or work from your assets. On-site production is quoted separately.",
      },
    ],
    metaDescription:
      "Social media management from Digitech Solutions — content, design, and reporting for your channels.",
  },
  {
    slug: "seo",
    title: "SEO & Local SEO",
    category: "marketing",
    menuTagline: "Rank higher on Google and Maps",
    shortDescription:
      "Technical SEO, local listings, and content that helps customers find you on Google.",
    overview:
      "Ranking well locally means sharp local signals and fast, trustworthy pages. We audit your site, fix technical issues, optimize Google Business Profile, and build content around real search intent.",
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
      "SEO and local SEO from Digitech Solutions — technical fixes, Google Business Profile work, and useful content.",
  },
  {
    slug: "website-ecommerce-design",
    title: "Website & E-commerce Design",
    category: "marketing",
    menuTagline: "Fast sites built to convert",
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
      "Website and e-commerce development from Digitech Solutions — fast, modern sites built to be clear and usable.",
  },
  {
    slug: "branding-business-naming",
    title: "Branding & Business Naming",
    category: "marketing",
    menuTagline: "Names and visuals that fit you",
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
      "Branding and business naming from Digitech Solutions — logo, identity, and guidelines you can use everywhere.",
  },
  {
    slug: "graphic-design-3d-modelling",
    title: "Graphic Design & 3D Modelling",
    category: "marketing",
    menuTagline: "Print, social, and 3D visuals",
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
      "Graphic design and 3D modelling for marketing and signage, from Digitech Solutions.",
  },
  {
    slug: "content-writing",
    title: "Content Writing",
    category: "marketing",
    menuTagline: "Web copy and blogs that read well",
    shortDescription:
      "Website copy, blogs, and ad scripts tuned for your audience and search intent.",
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
      "SEO content writing from Digitech Solutions — web copy and blogs that stay on-brand.",
  },
];

export function getServiceBySlug(slug: string): ServiceDetail | undefined {
  return services.find((s) => s.slug === slug);
}

export const marketingServices = services.filter((s) => s.category === "marketing");
export const engineeringServices = services.filter((s) => s.category === "engineering");