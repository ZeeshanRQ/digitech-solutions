/**
 * Engineering notes sourced from verified project READMEs.
 * Not rendered on /portfolio/. Case studies cover the document Q&A API and the clinic test work.
 * smart-printers-website is intentionally left off the site.
 */

export type PortfolioCategory = "Web app" | "QA automation" | "API & backend" | "Automation";

export type GithubPortfolioProject = {
  id: string;
  /** Outcome-focused headline — not the raw repo slug */
  title: string;
  /** One line for business buyers */
  valueProposition: string;
  challenge: string;
  built: string;
  /** Qualitative only — no invented metrics or client names */
  impact: string;
  capabilities: [string, string, string];
  category: PortfolioCategory;
  stack: string[];
  repoUrl: string;
  demoUrl?: string;
};

export const portfolioCategories: Array<PortfolioCategory | "All"> = [
  "All",
  "Web app",
  "QA automation",
  "API & backend",
];

export const githubPortfolioProjects: GithubPortfolioProject[] = [
  {
    id: "smart-printers-website",
    title: "Marketing Website for a Print & Signage Business",
    valueProposition:
      "We built a bilingual marketing site that presents services, work samples and contact paths for a printing and advertising business.",
    challenge:
      "The business needed a credible online presence with services, portfolio and contact options visitors could use from mobile — without a heavy CMS.",
    built:
      "We shipped a React and Vite frontend with services, portfolio, testimonials, blog, animated hero content and WhatsApp click-to-contact.",
    impact:
      "Visitors get a clear, mobile-friendly path to enquire; content can be shared at exhibitions or in sales threads.",
    capabilities: [
      "English and Urdu hero content toggle",
      "Framer Motion scroll and hover motion",
      "Services, portfolio, blog and testimonial sections",
    ],
    category: "Web app",
    stack: ["React", "Vite", "Framer Motion", "SCSS", "Tailwind CSS"],
    repoUrl: "https://github.com/ZeeshanRQ/smart-printers-website",
  },
  {
    id: "ask-my-documents",
    title: "Document Q&A API with Grounded Answers",
    valueProposition:
      "We built a RAG API so teams can ask questions over PDFs and receive answers tied to source pages.",
    challenge:
      "Manual review of long PDFs is slow; answers need to stay tied to the original document, not generic model text.",
    built:
      "We implemented FastAPI ingestion (chunking, embeddings, ChromaDB) and a query endpoint that retrieves context before generation with Ollama.",
    impact:
      "Reduces time spent scanning documents for specific clauses or facts; responses include cited source chunks.",
    capabilities: [
      "PDF ingestion with overlapping word chunks",
      "Vector search with sentence-transformers + ChromaDB",
      "FastAPI /ask endpoint with source citations",
    ],
    category: "API & backend",
    stack: ["Python", "FastAPI", "ChromaDB", "sentence-transformers", "Ollama", "pypdf"],
    repoUrl: "https://github.com/ZeeshanRQ/ask-my-documents",
  },
  {
    id: "eyecarex-test-automation",
    title: "End-to-End Test Automation for a Clinic Platform",
    valueProposition:
      "We built automated regression across Super Admin, clinic and doctor web portals — plus mobile browser and native Android paths.",
    challenge:
      "A multi-role healthcare platform with OTP login is difficult to regression-test manually before each release.",
    built:
      "We structured Cypress suites for web roles, a mobile-browser Cypress configuration, WebdriverIO + Appium Android specs, and a Gmail IMAP helper for OTP steps.",
    impact:
      "Cuts manual regression effort on core admin and clinical flows; OTP-handling runs unattended in CI-style runs.",
    capabilities: [
      "Super Admin, Clinic Admin and Doctor portal coverage",
      "Shared OTP retrieval via IMAP for login and reset flows",
      "Desktop web and mobile-browser Cypress configurations",
    ],
    category: "QA automation",
    stack: ["Cypress", "WebdriverIO", "Appium", "Faker.js", "IMAP OTP"],
    repoUrl: "https://github.com/ZeeshanRQ/eyecarex-test-automation",
  },
  {
    id: "eyecare-x-mobile",
    title: "Native Android Test Automation with OTP Handling",
    valueProposition:
      "We built WebdriverIO and Appium coverage for the patient Android app, including email OTP verification.",
    challenge:
      "Patient flows depend on emailed one-time codes; testers should not babysit inboxes for every auth run.",
    built:
      "We automated login, clinics, profile, questionnaire and vision-test journeys with reusable login helpers and IMAP OTP reads.",
    impact:
      "Supports repeatable patient-app checks before releases without manual OTP copy-paste.",
    capabilities: [
      "UiAutomator2-driven Android UI automation",
      "Forgot-password and OTP login paths",
      "Pre-exam chatbot and vision-test walkthroughs",
    ],
    category: "QA automation",
    stack: ["WebdriverIO", "Appium", "UiAutomator2", "Node.js", "IMAP"],
    repoUrl: "https://github.com/ZeeshanRQ/eyecare-x-mobile",
  },
];

export const githubPortfolioSkipped = [
  { name: "ZeeshanRQ", reason: "Profile README only — not a software deliverable." },
  { name: "Practicing-LMS", reason: "Small Django practice repo (leave management tutorial)." },
  {
    name: "print-marketing-site",
    reason: "README labels it a practice storefront — not a client or production site.",
  },
  {
    name: "My-Automation-Stuff",
    reason: "Archive/monorepo of older copies; active work lives in the standalone repos above.",
  },
] as const;