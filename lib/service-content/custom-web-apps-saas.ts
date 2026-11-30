import type { ServiceExtendedContent } from "./types";
import { pricingFaqAnswer } from "./shared";

export const serviceContent: ServiceExtendedContent = {
  seoTitle: "Custom Web Apps & SaaS Development",
  metaDescription:
    "Custom web app and SaaS development from Lahore: dashboards, portals and subscription products on Next.js and Node.js with secure cloud hosting.",
  overviewParagraphs: [
    "Off-the-shelf software works until your process stops fitting it. At that point teams start juggling spreadsheets, copying data between tools and working around limitations. Our custom web app and SaaS development service in Lahore builds software around how your business actually runs, from internal dashboards and customer portals to full subscription products sold worldwide.",
    "We begin by understanding the problem before choosing technology. For some clients that means a workflow tool replacing a tangle of spreadsheets. For others it is a multi-tenant SaaS with accounts, roles, billing and an admin panel. We design the data model, user flows and interface together, then build in modern stacks such as Next.js, React, Node.js and PostgreSQL, deployed on cloud platforms with proper environments, backups and monitoring. Work is delivered in short iterations, so you see working software early and can steer priorities as you learn.",
    "We take security, performance and maintainability seriously. That means authentication and permissions designed from the start, input validation, sensible logging, automated tests for critical flows and clear documentation your future developers can follow. For startups we can help scope a lean first version that proves demand before heavier investment. For established companies in Pakistan and abroad we integrate with existing systems such as accounting software, payment gateways and CRMs. You own the code and infrastructure accounts, with optional support after launch.",
  ],
  whoItsFor: [
    {
      title: "Startup founders",
      description:
        "Teams validating a SaaS idea who need a focused, well-built first version and a technical partner to help shape scope.",
    },
    {
      title: "Operations-heavy businesses",
      description:
        "Companies running on spreadsheets and chat threads that need a system for orders, jobs, inventory or approvals.",
    },
    {
      title: "Companies needing customer portals",
      description:
        "Businesses wanting clients to log in, track progress, download documents, pay invoices or raise requests.",
    },
    {
      title: "Agencies and consultancies",
      description:
        "Teams that need a trusted engineering partner to deliver software projects for their own clients.",
    },
    {
      title: "Growing firms outgrowing tools",
      description:
        "Organisations whose current software is too rigid, too costly per seat or unable to integrate with their processes.",
    },
  ],
  deliverables: [
    {
      title: "Product discovery and scope",
      description:
        "Workshops, user journeys and a prioritised feature list that define what to build first and what to postpone.",
    },
    {
      title: "UX and interface design",
      description:
        "Wireframes and polished screens in Figma, reviewed with you and tested against real user tasks.",
    },
    {
      title: "Architecture and data model",
      description:
        "A documented technical plan covering database design, services, integrations and hosting.",
    },
    {
      title: "Frontend application",
      description:
        "A responsive web interface built with React or Next.js, accessible and fast on common devices.",
    },
    {
      title: "Backend and API layer",
      description:
        "Secure server logic and APIs that power the app and make future integrations straightforward.",
    },
    {
      title: "Authentication and roles",
      description:
        "Sign-up, login, password recovery, team accounts and permission levels suited to your users.",
    },
    {
      title: "Subscription and payments",
      description:
        "Billing flows, plans, invoices and payment gateway integration for SaaS products where required.",
    },
    {
      title: "Admin dashboard",
      description:
        "An internal panel to manage users, content, subscriptions and reports without touching the database.",
    },
    {
      title: "Testing and deployment pipeline",
      description:
        "Automated tests on critical paths and a repeatable deployment process with staging and production environments.",
    },
    {
      title: "Documentation and handover",
      description:
        "Setup guides, architecture notes and training so your team or any future developer can maintain the system.",
    },
  ],
  tools: [
    "Next.js",
    "React",
    "TypeScript",
    "Node.js",
    "PostgreSQL",
    "Prisma",
    "Stripe",
    "Docker",
    "AWS",
    "Vercel",
    "Figma",
    "Playwright",
  ],
  process: [
    {
      step: "01",
      title: "Discovery and scoping",
      description:
        "We map the problem, users and constraints, then define a lean first release with clear priorities and success measures.",
    },
    {
      step: "02",
      title: "Design and architecture",
      description:
        "We design key flows and screens and plan the technical foundation, so building starts with fewer unknowns.",
    },
    {
      step: "03",
      title: "Iterative development",
      description:
        "We build in short cycles, demonstrating working features regularly and adjusting based on your feedback.",
    },
    {
      step: "04",
      title: "Testing and hardening",
      description:
        "We test critical paths, review security and performance, and fix issues before real users arrive.",
    },
    {
      step: "05",
      title: "Launch and onboarding",
      description:
        "We deploy to production, migrate data if required and support your team through the first live period.",
    },
    {
      step: "06",
      title: "Support and evolution",
      description:
        "After launch we monitor, fix and extend the product as usage reveals what to improve next.",
    },
  ],
  benefits: [
    {
      title: "Software that fits your process",
      description:
        "Features match how your team works instead of forcing you to adapt to generic tools.",
    },
    {
      title: "Ownership and control",
      description:
        "You own the code and infrastructure, which avoids lock-in and gives you freedom to change vendors later.",
    },
    {
      title: "Earlier feedback from real users",
      description:
        "Short delivery cycles put working software in front of people sooner, reducing the risk of building the wrong thing.",
    },
    {
      title: "Foundations built for growth",
      description:
        "Clean architecture, tests and documentation make it easier to add features and people as the product expands.",
    },
    {
      title: "Fewer manual tasks",
      description:
        "Automating repetitive work and connecting systems reduces errors and frees staff for more valuable activities.",
    },
    {
      title: "A technical partner who explains things",
      description:
        "We communicate trade-offs in plain language so you can make informed decisions without being an engineer.",
    },
  ],
  mistakes: [
    {
      title: "Building everything in version one",
      description:
        "Large first releases take longer and test fewer assumptions. Start with the smallest version that delivers real value.",
    },
    {
      title: "Skipping discovery",
      description:
        "Jumping straight into code hides disagreements about scope. A few days of planning prevents weeks of rework.",
    },
    {
      title: "Treating security as an afterthought",
      description:
        "Permissions, validation and data protection are much harder to retrofit than to design in at the beginning.",
    },
    {
      title: "Choosing technology by trend",
      description:
        "The best stack is the one your team can maintain and hire for, not the newest one on social media.",
    },
    {
      title: "No plan for maintenance",
      description:
        "Software needs updates, monitoring and fixes after launch. Budget time for it from the start.",
    },
  ],
  faqs: [
    {
      question: "Do you build SaaS products from scratch?",
      answer:
        "Yes. We handle product scoping, design, development, billing and deployment for multi-tenant SaaS, and we can also improve or extend an existing codebase after a technical review.",
    },
    {
      question: "What technologies do you use?",
      answer:
        "We commonly use TypeScript, React, Next.js, Node.js and PostgreSQL, with cloud hosting on platforms such as AWS or Vercel. We confirm the stack during discovery based on your requirements and team.",
    },
    {
      question: "How long does it take to build a web app?",
      answer:
        "It depends on scope. A focused first version can be delivered much faster than a platform with many roles and integrations. We agree milestones in discovery and show progress throughout development.",
    },
    {
      question: "Will I own the source code?",
      answer:
        "Yes. The code and infrastructure accounts belong to you. We work in repositories you control and hand over documentation so you are never dependent on us.",
    },
    {
      question: "Can you integrate with tools we already use?",
      answer:
        "Yes. We integrate with payment gateways, accounting systems, CRMs, messaging platforms and custom APIs, subject to the third party offering a suitable interface.",
    },
    {
      question: "How do you handle security?",
      answer:
        "We apply authentication best practices, role-based access, input validation, encrypted connections and regular dependency updates. Where your industry requires specific compliance, we discuss it early so it influences design.",
    },
    {
      question: "Do you offer support after launch?",
      answer:
        "Yes. We offer maintenance and improvement arrangements covering bug fixes, monitoring, updates and new features, agreed in a way that suits your product stage.",
    },
    {
      question: "Can you work with my in-house developers?",
      answer:
        "Yes. We can lead delivery, supplement your team or review architecture. We use shared repositories and clear communication so collaboration stays smooth.",
    },
    {
      question: "How much does custom web app or SaaS development cost?",
      answer: pricingFaqAnswer,
    },
  ],
  relatedSlugs: [
    "api-backend-development",
    "qa-test-automation",
    "website-ecommerce-design",
  ],
};
