import type { ServiceExtendedContent } from "./types";
import { pricingFaqAnswer } from "./shared";

export const serviceContent: ServiceExtendedContent = {
  seoTitle: "Custom Web App Development",
  metaDescription:
    "Custom web app development with React, Next.js, Node or Python. Portals, dashboards and SaaS, with auth, integrations and a written quote.",
  overviewParagraphs: [
    "Custom web app development is the right search when a brochure site is no longer enough. Marketing sites, customer portals, and SaaS products all need two things to feel trustworthy: an interface that loads quickly on real phones, and a backend that stores data correctly and survives the traffic you hope to get. Splitting those across unrelated vendors often produces slow handoffs, mismatched assumptions, and bugs that appear only in production. Our full-stack web development service keeps user experience and server engineering in one delivery team, from discovery through launch and support.",
    "We build with React, Next.js, and TypeScript on the front, paired with Node.js or Python services, SQL databases, and documented REST APIs. That covers brochure-plus-portal websites, multi-role admin dashboards, subscription products, and integration layers that connect your site to CRMs, payment gateways, couriers, and messaging tools. You get responsive layouts with Tailwind, accessibility basics baked in, and attention to Core Web Vitals on the pages that matter for SEO and ads.",
    "On the server side we model data carefully, implement authentication and role-based access, write validation and logging that make sense for support teams, and automate tests with Playwright, Selenium, and Postman/Newman suites where they add value. We do not treat QA as a separate surprise at the end — critical paths are covered as features land. Deployments use staging and production environments you control, with handover documentation so your team or a future partner can maintain the system.",
    "Our founder’s engineering background shapes how we scope work: fewer buzzwords, clearer milestones, and honest conversations about what belongs in a first release versus phase two. Clients often need WhatsApp-ready forms and CRM handoff; international clients may need multi-currency billing or stricter uptime expectations. We adjust the stack and hosting choices during discovery rather than forcing a template.",
    "You own repositories and cloud accounts. We work in git, review security and dependencies before launch, and can stay on for retainers after go-live. Whether you are replacing spreadsheets, launching a SaaS MVP, or modernising a brittle legacy tool, the goal is the same: one coherent product your users can trust, built and tested as a single full-stack engagement.",
  ],
  stackLayers: [
    {
      title: "Frontend engineering",
      intro: "Interfaces your customers and staff use daily — fast, responsive, and maintainable.",
      items: [
        "React and Next.js with TypeScript",
        "Tailwind CSS for consistent, responsive UI",
        "Accessible patterns (labels, focus, contrast, keyboard use)",
        "Core Web Vitals aware loading and image handling",
        "Component structure that scales with new features",
        "Content and form flows tied to real API contracts",
      ],
    },
    {
      title: "Backend & quality",
      intro: "Server logic, data, integrations, and automated checks that keep releases predictable.",
      items: [
        "Node.js and Python (e.g. FastAPI) services",
        "REST APIs with clear contracts and error handling",
        "SQL databases, migrations, and sensible indexing",
        "Authentication, sessions, and role-based permissions",
        "Third-party integrations (payments, CRM, messaging, webhooks)",
        "QA and test automation with Selenium, Playwright, and Postman",
      ],
    },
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
      question: "Do you still offer backend-only or frontend-only work?",
      answer:
        "Our default is full-stack delivery so the UI and API stay aligned. If you already have one side covered in-house, tell us in discovery — we can scope the missing layer without duplicating roles.",
    },
    {
      question: "How much does full-stack web development cost?",
      answer: pricingFaqAnswer,
    },
    {
      question: "How much does a custom web app cost?",
      answer:
        "There is no single public price, because a login portal and a multi-role SaaS product are different jobs. Hourly work starts from $25/hr and projects start from $1,000. The figure that counts is the written quote after a brief. A marketing website is usually scoped as a site, not as custom software.",
    },
    {
      question: "How do I plan a custom web app for my business?",
      answer:
        "Start with the job the software must do, the people who will use it, and the systems it must connect to. Write down the first release, what can wait, and who owns the data. We then turn that into user journeys, a feature list and a written scope before build work starts.",
    },
    {
      question: "How do I compare quotes from custom web app developers?",
      answer:
        "Give each vendor the same brief: users, roles, integrations, first-release features and who will maintain the product. Compare what is in scope, who owns the code, how testing works, and what happens after launch. A lower number that leaves out auth, data migration or handover is not the same quote.",
    },
    {
      question: "Can ChatGPT build a custom web app for a business?",
      answer:
        "AI tools can draft screens or a rough prototype. A business app still needs authentication, permissions, stored data, testing and a handover someone else can maintain. ChatGPT does not replace that delivery work, and it should not be given private customer data unless you have agreed how that data is handled.",
    },
    {
      question: "How much should I pay someone to develop an app?",
      answer:
        "There is no single fair price, because a simple app and a multi-role product are different jobs. Hourly work starts from $25/hr and projects start from $1,000. Pay against a written scope that names the users, features, ownership and testing. The quote after a call is the number that applies to your brief.",
    },
  ],
  relatedSlugs: [
    "nextjs-development",
    "hire-developers",
    "qa-test-automation",
    "website-ecommerce-design",
  ],
};
