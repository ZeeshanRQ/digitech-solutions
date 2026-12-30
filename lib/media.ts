/**
 * Licensed stock photography — see CREDITS.md for source URLs and photographers.
 */

import { generatedBlogCovers } from "@/lib/blog-generated/covers";
import { caseStudyPortfolioCovers } from "@/lib/portfolio-images";

export type SiteImage = {
  src: string;
  alt: string;
  creditId: string;
  width: number;
  height: number;
};

/** Home hero — single showcase image (see heroPhotos archive in CREDITS) */
export const heroShowcase = {
  src: "/images/hero/agency-showcase.webp",
  alt: "Agency team in business formal attire reviewing marketing analytics in a premium boardroom",
  creditId: "hero-agency-showcase-v4",
  width: 960,
  height: 1200,
} satisfies SiteImage;

/** @deprecated v3 overlap layout — files kept for reference */
export const heroPhotos = {
  primary: {
    src: "/images/hero/collaboration-primary.webp",
    alt: "South Asian professionals collaborating over a laptop in a modern office",
    creditId: "hero-collaboration-primary",
    width: 720,
    height: 900,
  },
  secondary: {
    src: "/images/hero/collaboration-secondary.webp",
    alt: "Designer and developer reviewing work together at a shared desk",
    creditId: "hero-collaboration-secondary",
    width: 640,
    height: 800,
  },
} satisfies Record<string, SiteImage>;

export const sectionPhotos = {
  whyUs: {
    src: "/images/sections/why-us-team.webp",
    alt: "Creative and engineering team in a strategy workshop",
    creditId: "section-why-us",
    width: 1200,
    height: 700,
  },
  process: {
    src: "/images/sections/process-workspace.webp",
    alt: "Agency workspace with laptops and project planning notes",
    creditId: "section-process",
    width: 1200,
    height: 700,
  },
  servicesHero: {
    src: "/images/sections/services-hero.webp",
    alt: "Team collaboration in a modern office — marketing and engineering",
    creditId: "section-services-hero-v22",
    width: 1200,
    height: 900,
  },
  portfolioHero: {
    src: "/images/sections/portfolio-hero.webp",
    alt: "Developers reviewing code and product work at a shared desk",
    creditId: "section-portfolio-hero-v24",
    width: 1200,
    height: 900,
  },
  howWeWorkHero: {
    src: "/images/sections/how-we-work-hero.webp",
    alt: "Team planning a project at a whiteboard beside laptops in a modern workspace",
    creditId: "section-how-we-work-hero-v29",
    width: 1200,
    height: 900,
  },
  aboutHero: {
    src: "/images/sections/about-page-hero.webp",
    alt: "Collaborative workspace with laptops and planning notes",
    creditId: "section-about-hero-v31",
    width: 1200,
    height: 900,
  },
  blogHero: {
    src: "/images/sections/blog-page-hero.webp",
    alt: "Laptop showing analytics and editorial layout on a clean desk",
    creditId: "section-blog-hero-v31",
    width: 1200,
    height: 900,
  },
  contactHero: {
    src: "/images/sections/contact-page-hero.webp",
    alt: "Professional headset and laptop ready for client communication",
    creditId: "section-contact-hero-v30",
    width: 1200,
    height: 900,
  },
} satisfies Record<string, SiteImage>;

/** Partnerships page — dedicated AI-generated partnership visuals */
export const partnershipPhotos = {
  hero: {
    src: "/images/partnerships/hero.webp",
    alt: "Engineers collaborating on code while agency partners join on a video call",
    creditId: "partnerships-hero-ai",
    width: 1200,
    height: 900,
  },
  models: {
    src: "/images/partnerships/models.webp",
    alt: "Agency and engineering teams sharing a brief, code, and QA checklist at one table",
    creditId: "partnerships-models-ai",
    width: 1600,
    height: 900,
  },
  trust: {
    src: "/images/partnerships/trust.webp",
    alt: "Partners shaking hands over an NDA and a pilot project checklist on a laptop",
    creditId: "partnerships-trust-ai",
    width: 1600,
    height: 900,
  },
} satisfies Record<string, SiteImage>;

export const aboutPhotos = {
  hero: {
    src: "/images/about/team-meeting.webp",
    alt: "Team meeting in a bright modern office",
    creditId: "about-team-meeting",
    width: 1200,
    height: 750,
  },
  workspace: {
    src: "/images/about/workspace.webp",
    alt: "Developers and marketers working side by side at an open workspace",
    creditId: "about-workspace",
    width: 1000,
    height: 667,
  },
} satisfies Record<string, SiteImage>;

/** Home about intro — poster SVG + workspace / branding photos */
export const introPhotos = {
  poster: {
    src: "/images/home/intro-brand-poster.svg",
    alt: "Digitech branded poster — We build brands that get found",
    creditId: "intro-brand-poster-svg",
    width: 400,
    height: 520,
  },
  workspace: {
    src: "/images/home/intro-workspace.webp",
    alt: "Open workspace with laptops and project notes",
    creditId: "intro-workspace-v22",
    width: 1000,
    height: 667,
  },
  branding: {
    src: "/images/home/intro-branding.webp",
    alt: "Hands working on brand and layout materials at a desk",
    creditId: "intro-branding-v22",
    width: 1000,
    height: 667,
  },
} satisfies Record<string, SiteImage>;

export const serviceImages: Record<string, SiteImage> = {
  "digital-marketing-paid-ads": {
    src: "/images/services/digital-marketing.webp",
    alt: "Marketing analytics dashboard on a laptop screen",
    creditId: "service-digital-marketing",
    width: 800,
    height: 533,
  },
  "social-media-management": {
    src: "/images/services/social-media.webp",
    alt: "Social media content planning on a smartphone and notebook",
    creditId: "service-social-media",
    width: 800,
    height: 533,
  },
  seo: {
    src: "/images/services/seo.webp",
    alt: "Person researching local search results on a laptop",
    creditId: "service-seo",
    width: 800,
    height: 533,
  },
  "website-ecommerce-design": {
    src: "/images/services/website-design.webp",
    alt: "Web designer sketching a responsive layout on a desk",
    creditId: "service-website-design-v36",
    width: 800,
    height: 533,
  },
  "branding-business-naming": {
    src: "/images/services/branding.webp",
    alt: "Team collaborating on brand strategy in a modern office",
    creditId: "service-branding-v36",
    width: 800,
    height: 533,
  },
  "graphic-design-3d-modelling": {
    src: "/images/services/graphic-design.webp",
    alt: "Graphic designer working on visual compositions on a large display",
    creditId: "service-graphic-design",
    width: 800,
    height: 533,
  },
  "content-writing": {
    src: "/images/services/content-writing.webp",
    alt: "Copywriter drafting website content in a notebook beside a laptop",
    creditId: "service-content-writing",
    width: 800,
    height: 533,
  },
  "full-stack-web-development": {
    src: "/images/services/full-stack-web-development.webp",
    alt: "Software developer typing code on a laptop in a modern office",
    creditId: "service-full-stack-web-v36",
    width: 800,
    height: 533,
  },
  "qa-test-automation": {
    src: "/images/services/qa-automation.webp",
    alt: "Quality engineer running automated tests on multiple screens",
    creditId: "service-qa-automation-v57",
    width: 800,
    height: 533,
  },
  "ai-chatbots-whatsapp-automation": {
    src: "/images/services/ai-chatbots.webp",
    alt: "Professional using AI-assisted messaging tools on a laptop",
    creditId: "service-ai-chatbots",
    width: 800,
    height: 533,
  },
  "ai-development-integration": {
    src: "/images/services/ai-development-integration.webp",
    alt: "Developer at a desk with an AI chat interface and code editor on screen",
    creditId: "service-ai-development-integration-v57",
    width: 800,
    height: 533,
  },
  "gohighlevel-crm": {
    src: "/images/services/gohighlevel-crm.webp",
    alt: "Sales analytics and funnel metrics dashboard on a laptop screen",
    creditId: "service-gohighlevel-crm-v27-home",
    width: 800,
    height: 533,
  },
  "n8n-automation": {
    src: "/images/services/n8n-automation.webp",
    alt: "Developer laptop showing automation scripts and integration tooling",
    creditId: "service-n8n-automation-v27-home",
    width: 800,
    height: 533,
  },
  "ai-lead-generation-outreach": {
    src: "/images/services/ai-lead-generation-outreach.webp",
    alt: "Laptop and notes on a desk used for researching companies and planning outreach",
    creditId: "service-ai-lead-generation-outreach",
    width: 800,
    height: 533,
  },
  "nextjs-development": {
    src: "/images/services/nextjs-development.webp",
    alt: "Laptop on a cafe table showing a typographic marketing website in the browser",
    creditId: "service-nextjs-development",
    width: 800,
    height: 533,
  },
  "hire-developers": {
    src: "/images/services/hire-developers.webp",
    alt: "Two developers working side by side on their own laptops at a shared table",
    creditId: "service-hire-developers",
    width: 800,
    height: 533,
  },
};

export const blogCovers: Record<string, SiteImage> = {
  ...generatedBlogCovers,
  "offshore-web-agency-vs-local": {
    src: "/images/blog/offshore-web-agency-vs-local-cover.webp",
    alt: "Man on a video call with a remote team, a world map on the wall and page sketches in a notebook",
    creditId: "blog-offshore-vs-local-cover",
    width: 1200,
    height: 630,
  },
  "what-an-mvp-costs": {
    src: "/images/blog/what-an-mvp-costs-cover.webp",
    alt: "Hands arranging coloured sticky notes on a planning sheet beside a calculator and a cost spreadsheet",
    creditId: "blog-mvp-cost-cover",
    width: 1200,
    height: 630,
  },
  "local-seo-lahore-businesses": {
    src: "/images/blog/local-seo-cover.webp",
    alt: "Street-level view of a busy commercial district suitable for local SEO",
    creditId: "blog-local-seo-v32",
    width: 1200,
    height: 630,
  },
  "website-essentials-lahore-2026": {
    src: "/images/blog/website-essentials-cover.webp",
    alt: "Modern laptop displaying a business website on a clean desk",
    creditId: "blog-website-essentials",
    width: 1200,
    height: 630,
  },
  "website-cost-pakistan-2026": {
    src: "/images/blog/website-cost-pakistan-cover.webp",
    alt: "Desktop workspace with monitor showing a website layout",
    creditId: "blog-website-cost-v22",
    width: 1200,
    height: 630,
  },
  "whatsapp-automation-lahore-businesses": {
    src: "/images/blog/whatsapp-automation-cover.webp",
    alt: "Messaging and social icons on a desk — digital communication",
    creditId: "blog-whatsapp-v22",
    width: 1200,
    height: 630,
  },
  "gohighlevel-vs-hubspot-small-business": {
    src: "/images/blog/gohighlevel-vs-hubspot-cover.webp",
    alt: "CRM dashboard on a monitor beside a notebook",
    creditId: "blog-ghl-hubspot-v32",
    width: 1200,
    height: 630,
  },
  "n8n-automation-ideas-pakistan": {
    src: "/images/blog/n8n-ideas-pakistan-cover.webp",
    alt: "Workflow nodes diagram on a laptop screen",
    creditId: "blog-n8n-ideas-v31",
    width: 1200,
    height: 630,
  },
  "why-qa-automation-saves-launch-time": {
    src: "/images/blog/qa-launch-cover.webp",
    alt: "Quality engineer reviewing automated test output on dual monitors",
    creditId: "blog-qa-launch-v30",
    width: 1200,
    height: 630,
  },
  "ai-chatbots-pakistan-24-7": {
    src: "/images/blog/ai-chatbots-pakistan-cover.webp",
    alt: "Chat interface on a smartphone beside a laptop",
    creditId: "blog-ai-chatbots-v32",
    width: 1200,
    height: 630,
  },
  "ai-digital-marketing-practical": {
    src: "/images/blog/ai-marketing-cover.webp",
    alt: "Marketing analytics dashboard with campaign metrics",
    creditId: "blog-ai-marketing-v31",
    width: 1200,
    height: 630,
  },
  "ai-agents-n8n-whatsapp-workflows": {
    src: "/images/blog/ai-n8n-whatsapp-cover.webp",
    alt: "Automation workflow connected to messaging tools on a laptop",
    creditId: "blog-ai-n8n-v30",
    width: 1200,
    height: 630,
  },
  "chatgpt-vs-custom-ai-assistants": {
    src: "/images/blog/chatgpt-vs-custom-cover.webp",
    alt: "Laptop showing conversational AI assistant beside note-taking tools",
    creditId: "blog-chatgpt-custom-v30",
    width: 1200,
    height: 630,
  },
  "what-are-ai-agents-business": {
    src: "/images/blog/what-are-ai-agents-cover.webp",
    alt: "Abstract network diagram representing AI agent steps on a display",
    creditId: "blog-what-agents-v30",
    width: 1200,
    height: 630,
  },
  "ai-agents-vs-traditional-automation": {
    src: "/images/blog/agents-vs-automation-cover.webp",
    alt: "Comparison of flowchart and AI model panels on a monitor",
    creditId: "blog-agents-vs-auto-v32",
    width: 1200,
    height: 630,
  },
  "building-ai-agent-workflows-n8n": {
    src: "/images/blog/building-agents-n8n-cover.webp",
    alt: "n8n-style workflow builder on a wide monitor",
    creditId: "blog-build-agents-n8n-v30",
    width: 1200,
    height: 630,
  },
};

/** Services hub + detail pages — unique from home `serviceImages` */
export const serviceHubImages: Record<string, SiteImage> = Object.fromEntries(
  (Object.keys(serviceImages) as (keyof typeof serviceImages)[]).map((slug) => {
    const base = serviceImages[slug];
    return [
      slug,
      {
        ...base,
        src: `/images/services/hub/${slug}.webp`,
        creditId: `${base.creditId}-hub-v22`,
        width: 1200,
        height: 750,
      } satisfies SiteImage,
    ];
  }),
);

Object.assign(serviceHubImages, {
  "nextjs-development": {
    src: "/images/services/hub/nextjs-development.webp",
    alt: "Surface laptop on a marble table displaying an editorial web layout beside a magazine and notebook",
    creditId: "service-nextjs-development-hub",
    width: 1200,
    height: 750,
  },
  "hire-developers": {
    src: "/images/services/hub/hire-developers.webp",
    alt: "Two software developers coding at adjacent desks in a bright office",
    creditId: "service-hire-developers-hub",
    width: 1200,
    height: 750,
  },
  "ai-lead-generation-outreach": {
    src: "/images/services/hub/ai-lead-generation-outreach.webp",
    alt: "Desk setup with a laptop used to review company research before outreach",
    creditId: "service-ai-lead-generation-outreach-hub",
    width: 1200,
    height: 750,
  },
} satisfies Record<string, SiteImage>);

/** @deprecated import caseStudyPortfolioCovers — kept for existing imports */
export const caseCovers: Record<string, SiteImage> = Object.fromEntries(
  Object.entries(caseStudyPortfolioCovers).map(([slug, img]) => [slug, img]),
);