export type CaseStudy = {
  slug: string;
  title: string;
  client: string;
  industry: string;
  url?: string;
  summary: string;
  challenge: string;
  solution: string;
  results: string[];
  services: string[];
  /** Short card / meta title */
  shortTitle?: string;
  /** Meta description override (max ~158 chars) */
  metaDescription?: string;
  /** Step-by-step approach shown on the case study page */
  approach?: { title: string; text: string }[];
  /** What we delivered (bullet list) */
  deliverables?: string[];
  /** Qualitative outcome paragraph shown above the result bullets */
  outcome?: string;
  /** Channels, tools and stack used */
  tools?: string[];
  /** Supporting photos shown inside the page */
  gallery?: { src: string; alt: string; caption: string }[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "taaq-solutions",
    title: "TAAQ Solutions — Exhibition & Signage Web Presence",
    client: "TAAQ Solutions",
    industry: "Exhibition stalls, kiosks & 3D signage (Lahore)",
    url: "https://www.taaqsols.com",
    summary:
      "A Lahore fabricator for exhibition stalls, kiosks, and 3D signage needed a fast, credible site to showcase capabilities and drive WhatsApp inquiries.",
    challenge:
      "Their previous presence didn’t explain services clearly or load well on mobile — costing leads at trade shows and on Google.",
    solution:
      "We designed a service-led site with strong CTAs, project categories, and performance-focused delivery so buyers could browse quickly and contact on WhatsApp.",
    results: [
      "Clear service architecture for stalls, kiosks, and 3D work",
      "Mobile-first layout for on-site sharing",
      "Foundation for local SEO around Lahore signage keywords",
    ],
    services: ["Website & E-commerce Design", "SEO & Local SEO", "Content Writing"],
  },
  {
    slug: "retail-brand-paid-social-launch",
    title: "Lahore Apparel Retailer — Paid Social Launch",
    shortTitle: "Paid social launch for a retail brand",
    client: "A Lahore apparel retailer",
    industry: "Retail & e-commerce",
    metaDescription:
      "How Digitech Solutions launched paid social for a Lahore apparel retailer: Meta campaigns, tracked landing page, WhatsApp ordering and clear reporting.",
    summary:
      "A Lahore apparel retailer with loyal walk-in customers wanted online demand. We planned and launched the whole paid social programme: audiences, creative, Meta campaigns, a fast landing page, WhatsApp ordering and tracking, so every enquiry could be traced back to the ad that earned it.",
    challenge:
      "The retailer had a strong local following but almost no online demand. Posts went out without a plan, ads were boosted one at a time, and nobody could say which ones led to an order. Enquiries arrived as scattered DMs that were easy to lose, and the owner had no simple way to see what the marketing money was doing.",
    solution:
      "We treated the launch as one connected system instead of a set of ads. That meant researching audiences and offers first, producing creative in repeatable templates, structuring Meta campaigns so they could be tested, sending traffic to a fast mobile landing page with WhatsApp ordering, and wiring up tracking so results were visible from day one.",
    approach: [
      {
        title: "Audit and positioning",
        text: "We reviewed the existing page and past boosted posts, studied competitor ads in the Meta Ad Library, and agreed three audiences to start with: existing customers and their lookalikes, local interest groups around Lahore, and people who had already visited the page or site. Each audience got its own offer angle.",
      },
      {
        title: "Creative production",
        text: "We built ad templates in Figma and Canva so new creatives could be produced quickly in square, vertical and story formats. Short product videos were edited from the retailer's own footage, and copy was written in English and Roman Urdu variants so the message matched how customers actually talk.",
      },
      {
        title: "Campaign build in Meta Ads Manager",
        text: "Campaigns were split into prospecting and retargeting, with a clear naming convention and a budget structure that let us compare creatives and audiences fairly. A weekly rhythm of pausing weak ads and scaling strong ones replaced one-off boosting.",
      },
      {
        title: "Landing page and WhatsApp ordering",
        text: "Ads led to a lightweight Next.js landing page built mobile-first, with product highlights, sizing and delivery information, and a WhatsApp click-to-chat button that pre-fills the product the customer was looking at. Orders and questions land in the same WhatsApp inbox the team already uses.",
      },
      {
        title: "Tracking and reporting",
        text: "We set up the Meta Pixel with the Conversions API, GA4 events through Google Tag Manager, and a UTM convention for every link. A Looker Studio report pulls it together into one weekly view the owner can read without an analytics background.",
      },
    ],
    deliverables: [
      "Audience and offer plan for launch",
      "Reusable ad templates in Figma and Canva, with square, vertical and story formats",
      "Meta Ads Manager account structure with prospecting and retargeting campaigns",
      "Mobile-first Next.js landing page with WhatsApp click-to-chat",
      "Meta Pixel and Conversions API, GA4 events and UTM tracking",
      "Looker Studio weekly report and a short handover walkthrough",
    ],
    outcome:
      "The retailer went live with a launch-ready paid social system instead of a handful of boosted posts. Campaigns are organised for testing, enquiries arrive on WhatsApp with context about the ad and product behind them, and the owner gets a simple weekly report. The team now knows which creatives and audiences earn attention and can move budget with evidence rather than guesswork.",
    results: [
      "A launch-ready paid social funnel from ad to WhatsApp order",
      "Every enquiry traceable to the ad, audience and product behind it",
      "A repeatable creative workflow the retailer's team can keep using",
      "One weekly report that replaces scattered screenshots",
    ],
    tools: [
      "Meta Ads Manager",
      "Meta Pixel & Conversions API",
      "Google Tag Manager",
      "GA4",
      "Looker Studio",
      "Figma",
      "Canva",
      "Next.js",
      "WhatsApp Business",
    ],
    services: [
      "Digital Marketing & Paid Ads",
      "Social Media Management",
      "Website & E-commerce Design",
      "Graphic Design & 3D Modelling",
    ],
    gallery: [
      {
        src: "/images/portfolio/retail-brand-paid-social-launch/creative.webp",
        alt: "Designer's desk with a laptop showing a grid of social ad layouts, colour swatches and a campaign sketchbook",
        caption: "Ad templates built once and reused across formats.",
      },
      {
        src: "/images/portfolio/retail-brand-paid-social-launch/tracking.webp",
        alt: "Laptop showing an analytics reporting dashboard beside a notebook with a tracking plan flowchart",
        caption: "A tracking plan first, then Pixel, GA4 and a Looker Studio report.",
      },
    ],
  },
  {
    slug: "b2b-saas-platform-build",
    title: "B2B SaaS Platform Build — Billing, Onboarding & Automated QA",
    shortTitle: "B2B SaaS platform build",
    client: "A B2B SaaS startup",
    industry: "B2B software",
    metaDescription:
      "How Digitech Solutions built a B2B SaaS platform: Next.js and Node, Postgres, Stripe billing, onboarding automation and Playwright tests on every release.",
    summary:
      "A B2B software startup had a validated idea and a clickable prototype but no engineering team. We designed and built the first production release: a multi-tenant web app with secure sign-in, subscription billing, onboarding automation and an automated test suite that checks every release before customers see it.",
    challenge:
      "The founders needed something customers could sign up for, pay for and rely on, while still being able to ship improvements every week. They were wary of code nobody could maintain, billing logic nobody trusted and releases that broke yesterday's features.",
    solution:
      "We scoped a focused first release and built it like a product that has to survive growth: a clean architecture, billing handled by Stripe rather than home-grown code, onboarding and sales follow-up automated from day one, and Playwright and API tests running in CI so quality is checked on every change instead of being left to memory.",
    approach: [
      {
        title: "Scoping and architecture",
        text: "We turned the prototype into a prioritised scope for the first release, mapped user roles and workspaces, and agreed the data model and API shape before writing feature code. Anything that could wait for release two was written down rather than squeezed in.",
      },
      {
        title: "Application build",
        text: "The front end was built in Next.js and TypeScript with a Node.js API and PostgreSQL behind it. Customers sign up into their own workspace, invite teammates and work under role-based permissions, with data access scoped to the workspace so each customer's information stays separate from everyone else's.",
      },
      {
        title: "Subscription billing with Stripe",
        text: "Plans, checkout, upgrades and cancellations run through Stripe, with webhooks keeping the platform's own records in sync. Customers manage cards and invoices in the Stripe customer portal, which keeps sensitive payment handling off the platform entirely.",
      },
      {
        title: "Onboarding and lifecycle automation",
        text: "Transactional and onboarding emails guide new users to their first success. New sign-ups flow into a GoHighLevel pipeline for the sales team, and n8n workflows send the right people a WhatsApp or Slack alert when a trial starts, a payment fails or a customer goes quiet.",
      },
      {
        title: "Automated QA and release pipeline",
        text: "Playwright end-to-end tests cover the journeys that matter most (sign-up, invite, subscribe, cancel) and API tests cover the endpoints behind them. GitHub Actions runs everything on each pull request and blocks the merge if something breaks, with a staging environment for final checks.",
      },
    ],
    deliverables: [
      "Multi-tenant Next.js web app with a Node.js API and PostgreSQL database",
      "Secure authentication, workspaces, invitations and role-based permissions",
      "Stripe subscription billing with webhooks and customer portal",
      "Onboarding emails, GoHighLevel pipeline and n8n alerts for the team",
      "Playwright end-to-end and API test suites running in CI on every change",
      "Staging environment, deployment pipeline and documented handover",
    ],
    outcome:
      "The startup launched with a platform customers can sign up for and pay for on their own, built on code their next developer can read. New customers are guided and followed up automatically, billing is handled by a trusted provider, and each release is tested before it ships. The founders can now release weekly with confidence instead of dreading deployments.",
    results: [
      "Self-serve sign-up, onboarding and subscription billing from day one",
      "Releases checked automatically by end-to-end and API tests before they ship",
      "Sales and support alerts delivered without manual monitoring",
      "A documented codebase that the founders own and any developer can pick up",
    ],
    tools: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "Stripe",
      "Playwright",
      "GitHub Actions",
      "GoHighLevel",
      "n8n",
      "Postman",
    ],
    services: [
      "Full-Stack Web Development",
      "QA & Test Automation",
      "GoHighLevel CRM & Funnels",
      "n8n & Workflow Automation",
    ],
    gallery: [
      {
        src: "/images/portfolio/b2b-saas-platform-build/planning.webp",
        alt: "Product and engineering team sketching a platform architecture on a whiteboard",
        caption: "Architecture and scope agreed before the first feature was built.",
      },
      {
        src: "/images/portfolio/b2b-saas-platform-build/pipeline.webp",
        alt: "Monitor showing an automated test pipeline with passing checks beside a code editor",
        caption: "Automated tests gate every change before it reaches customers.",
      },
    ],
  },
];

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return caseStudies.find((c) => c.slug === slug);
}