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
  /** One line on portfolio cards */
  cardSummary: string;
  /** Short card / meta title */
  shortTitle?: string;
  /** Meta description override (max ~158 chars) */
  metaDescription?: string;
  /** Public repository, when there is no client website to link */
  sourceUrl?: string;
  sourceLabel?: string;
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
    shortTitle: "TAAQ Solutions website",
    client: "TAAQ Solutions",
    industry: "Exhibition stalls, kiosks & 3D signage (Lahore)",
    url: "https://www.taaqsols.com",
    metaDescription:
      "How we built the TAAQ Solutions website: a mobile-first, service-led site for a Lahore stall, kiosk and signage workshop, with WhatsApp enquiries.",
    cardSummary:
      "A service-led website for a Lahore exhibition and signage workshop, with WhatsApp as the enquiry path.",
    summary:
      "TAAQ Solutions fabricates exhibition stalls, mall kiosks and 3D signage from a workshop in Lahore. Buyers meet that work at trade shows and on Google, then need a site that explains it and lets them send a brief. We built a service-led website so a visitor can see what the workshop makes and start a WhatsApp conversation from a phone.",
    challenge:
      "A fabrication business sells trust before it sells a stall. The buyer wants to know what is made, whether the workshop has done a job in the same family, and how to send a plot size, a wall photo or a drawing. The previous web presence did not do that job. Services were hard to tell apart, the pages were awkward on a phone, and an enquiry that started on a show floor or from a search was easy to drop. There was no clear path from “this is what we make” to a WhatsApp thread.",
    solution:
      "We treated the site as the start of a sales conversation. The structure leads with the three lines the workshop is known for: exhibition stalls, mall kiosks and 3D signage. Calls to action point at WhatsApp, because that is how this buyer sends sizes and photos. The layout is mobile-first, so a link shared at a show still reads.",
    approach: [
      {
        title: "Sort the offer before designing pages",
        text: "We started from the questions a buyer actually asks: a stall for an expo, a kiosk for a mall, a sign that has to read from the road. Those three lines lead the site. The point was a map of that work, not a generic brochure with the company name swapped in.",
      },
      {
        title: "Write for someone in a hurry",
        text: "Each service area has to say what is made and how a job moves from brief to design, fabrication and install. The wording follows the workshop’s own work. We did not add claims about shows, cities or clients beyond what TAAQ was willing to put on its own site. A buyer should be able to scan a service and know whether to send a brief.",
      },
      {
        title: "Make the phone the primary screen",
        text: "People share this kind of site from a show aisle, a WhatsApp chat or a search result on the way to a meeting. Layout, type and buttons are built for that screen first. A visitor can move through the services and reach an enquiry without pinching a desktop page or hunting for a contact link in a footer.",
      },
      {
        title: "Put WhatsApp on the enquiry path",
        text: "The useful first message in this trade is often a photo: a plot, a shopfront, a sketch. WhatsApp carries that better than a long form. Enquiry points on the site open a WhatsApp conversation so the brief and the picture travel together. The live site is taaqsols.com.",
      },
      {
        title: "Leave a base for search, without a ranking claim",
        text: "The page structure and the service language give a search engine a clear picture of stalls, kiosks and signage, which is the local-SEO foundation the brief asked for. We are not publishing positions, traffic or enquiry counts for this project. Search is a reason the structure is clear. It is not a number we are willing to invent.",
      },
    ],
    deliverables: [
      "A service-led marketing website organised around stalls, kiosks and 3D signage",
      "A mobile-first layout for links shared at shows and from search",
      "WhatsApp as the enquiry path for briefs, photos and drawings",
      "Project categories so completed work can be shown",
      "Copy structured so a buyer can scan a service and decide to enquire",
      "The live site at taaqsols.com, handed to the client",
    ],
    outcome:
      "TAAQ Solutions has a public site that follows the order a buyer asks questions in: what the workshop makes, and how to send a brief. The pages are meant to be read on a phone and to start a WhatsApp thread. We are not publishing enquiry counts, speed scores or search positions for this work. The result we will stand behind is a clearer sales site, with the presence in the client’s hands. The only quote on this page is the one TAAQ has already approved.",
    results: [
      "A clear service architecture for stalls, kiosks and 3D signage",
      "A mobile-first layout for sharing at a show or from a search result",
      "A WhatsApp path for briefs, photos and drawings",
      "A foundation for local SEO around the workshop’s real services, with no ranking claim attached",
    ],
    tools: ["WhatsApp"],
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
    cardSummary:
      "A paid social launch for a Lahore apparel retailer, from ad creative through to WhatsApp ordering.",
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
    cardSummary:
      "A first production release for a B2B software startup: billing, onboarding and tests on every change.",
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
  {
    slug: "document-qa-api",
    title: "Document Q&A API — Answers Grounded in the PDF",
    shortTitle: "Document Q&A API",
    client: "Public engineering project",
    industry: "AI — document question answering",
    sourceUrl: "https://github.com/ZeeshanRQ/ask-my-documents",
    sourceLabel: "View the public repository",
    metaDescription:
      "A public document Q&A API: PDFs are split, searched and answered with the source page cited. A sample file ships with the repo. No invented results.",
    cardSummary: "A public API that answers questions from PDFs and cites the source page.",
    summary:
      "This is a public engineering project, not a named client rollout. Ask My Documents is a retrieval-augmented generation API: it reads PDFs, stores searchable chunks, and answers a question from those chunks, with the file and page cited. The repository includes a sample policy PDF so the API can be tried. We are not describing a customer’s private documents.",
    challenge:
      "Reading a long PDF for one fact is slow, and a general chat reply is the wrong tool when the answer has to come from a specific file. If the model is free to use whatever it already knows, the reply can sound confident and still be absent from the document. The gap is a way to ask a question and see the passage it came from.",
    solution:
      "We built a small API that keeps the model on a leash. A PDF is read page by page, split into overlapping chunks, embedded, and stored in a local vector database. A question retrieves the closest chunks first. The model is asked to answer from that context only, and the response includes the sources. If nothing relevant is stored, the API says so instead of inventing a passage.",
    approach: [
      {
        title: "Keep the page number with the text",
        text: "Ingestion uses pypdf. Each non-empty page is kept with its page number and file name. That pair is what a citation needs later. A chunk that cannot point back at a page is not useful for this kind of question.",
      },
      {
        title: "Split pages into overlapping chunks",
        text: "Page text is split into word-based chunks that overlap. The overlap is there so a sentence that sits on a boundary is not cut in half and then missed by search. The chunks, not the whole file, are what get embedded and stored.",
      },
      {
        title: "Embed and store the chunks locally",
        text: "A sentence-transformers model (all-MiniLM-L6-v2) embeds each chunk as a normalised vector. The vectors sit in a persistent ChromaDB collection on disk, using cosine distance. Nothing in this project sends the document to a hosted vector service.",
      },
      {
        title: "Retrieve before the model speaks",
        text: "POST /ask takes a question and an optional top_k. The question is embedded, the closest chunks are returned with their source, page and distance, and only then does the generator build a prompt. The default language model is a local Ollama model, qwen3:4b. top_k defaults to 4 and is limited to the range 1–10. Those are settings in the API, not a claim about accuracy.",
      },
      {
        title: "Refuse an answer when the file has nothing",
        text: "The response shape is an answer plus a list of sources: file name, page, distance and the chunk text. If no relevant chunks are found, the API returns a 404 rather than a free-form reply. A failure to process the question returns a 500 with a detail field. The point of both is the same: do not fill a gap with text that was not retrieved.",
      },
    ],
    deliverables: [
      "A FastAPI application with a POST /ask endpoint and interactive docs",
      "A loader that keeps page text, page number and file name",
      "Overlapping word chunks, embeddings and a persistent ChromaDB store",
      "A retriever that returns the closest chunks with source, page and distance",
      "A generator that answers from the retrieved context and cites those chunks",
      "An ingestion script, a sample PDF in the repository, and a .env template",
    ],
    outcome:
      "A developer can put a PDF through the ingestion script and ask questions against it on their own machine. Each answer comes back with the chunks it used, including the file and the page. When the store has nothing relevant, the API does not invent a passage. This page describes that public project. We are not claiming a client, a production rollout, or a measured saving in reading time.",
    results: [
      "Answers are tied to retrieved chunks, with the source file and page included",
      "The model is prompted from that context rather than from the open web of its training",
      "An empty retrieval returns an error instead of an ungrounded paragraph",
      "The project runs locally: ChromaDB on disk and Ollama for the language model",
    ],
    tools: [
      "Python",
      "FastAPI",
      "Pydantic",
      "pypdf",
      "sentence-transformers",
      "ChromaDB",
      "Ollama",
    ],
    services: ["AI Development & Integration", "Full-Stack Web Development"],
  },
  {
    slug: "clinic-platform-test-automation",
    title: "Test Automation for a Clinic Platform",
    shortTitle: "Clinic test automation",
    client: "Public engineering project",
    industry: "Clinic software — QA automation",
    metaDescription:
      "Public test automation for a clinic platform: web roles in Cypress, an Android patient app, and email one-time codes read over IMAP. No invented metrics.",
    cardSummary: "Public test automation for a clinic platform, covering web roles and the Android patient app.",
    summary:
      "This is public test-automation work, not a named client story. The product is a clinic platform with a web portal and an Android patient app. We are not naming the product on this page. The suites cover three web roles, the same web journeys at a phone-sized viewport, and the patient app, including login steps that depend on an emailed one-time code.",
    challenge:
      "A clinic product with several roles is slow to re-check by hand before a release. Super admin, clinic admin and doctor each have their own screens. The patient side is an Android app. Login and password reset depend on a code that arrives by email. If a person has to open the inbox, copy the code and then continue, the run is not repeatable and it is easy to skip the paths that fail.",
    solution:
      "We automated the journeys that have to keep working, and we took the inbox-watching out of the loop. Cypress covers the web roles. The same specs can run at a mobile browser size. WebdriverIO and Appium drive the Android app. A shared mailbox helper reads the one-time code over IMAP so login and reset can continue without someone pasting a code. Secrets stay in environment variables, not in the repository.",
    approach: [
      {
        title: "Separate the roles before writing specs",
        text: "The web portal is three products in one browser: Super Admin, Clinic Admin and Doctor. Each role has its own login and its own list of tasks. Specs are grouped that way, with a shared login command that accepts the role and caches the session. Mixing every role into one long script would hide which door had failed.",
      },
      {
        title: "Cover the admin and clinical journeys on the web",
        text: "Super Admin specs include login checks for invalid and empty credentials, adding a clinic (including a file upload), the clinic list, adding a user and the user-group list. Clinic Admin specs add, list, search and edit doctors, staff and patients, and they cover appointments, appointment types and user management, including required fields, duplicate emails and format checks. Doctor specs cover the patient list, adding a patient and adding an appointment.",
      },
      {
        title: "Run the web suites at a phone width as well",
        text: "A second Cypress project runs the web specs at a phone-sized viewport. It is the same portal, checked as a phone browser would see it, not a separate product. Desktop and mobile-browser runs are different commands so a layout failure is not confused with a logic failure.",
      },
      {
        title: "Drive the Android patient app",
        text: "The patient app is automated with WebdriverIO, Appium and the UiAutomator2 driver, on an emulator or a device. The journeys include a rejected login, forgot-password with an emailed reset code, login with a one-time code, home-screen navigation, the patient’s clinics, profile and insurance updates, a password change, the pre-exam questionnaire and the vision and colour-vision checks. A focused Android suite covers those patient journeys as well as the combined repository.",
      },
      {
        title: "Read the one-time code from email",
        text: "Login and reset both stop until a code arrives. A Gmail IMAP helper reads that code so the spec can continue. Cypress reaches it as a task; the Android suite uses the same idea in a helper. The person running the suite does not have to watch an inbox. Mailbox credentials and portal passwords are read from environment variables. They are not written into the specs.",
      },
    ],
    deliverables: [
      "Cypress suites for Super Admin, Clinic Admin and Doctor on the web portal",
      "A mobile-browser Cypress run of those web specs at a phone viewport",
      "WebdriverIO and Appium coverage of the Android patient app",
      "Shared IMAP handling so email one-time codes can be read during a run",
      "Generated test data for form fields, and credentials kept in environment variables",
      "Headless and interactive commands for the web suites, and a device or emulator run for Android",
    ],
    outcome:
      "The core admin, clinical and patient journeys can be run again without a person clicking through each role and pasting codes from email. The checks include paths that should fail, such as an empty login, a bad password or a duplicate email, as well as the paths that should succeed. The web suites can run headless. We are not publishing a test count, a coverage percentage or a claim about hours saved. The product name is withheld on purpose.",
    results: [
      "Web roles and the Android patient app can be re-checked without a manual pass",
      "Email one-time codes are read by the suite, so login and reset do not wait on a person",
      "Invalid, empty and duplicate cases are in the suites, not only the successful path",
      "Secrets stay out of the repository and in environment variables",
    ],
    tools: [
      "Cypress",
      "Faker.js",
      "WebdriverIO",
      "Appium",
      "UiAutomator2",
      "IMAP",
      "Node.js",
    ],
    services: ["QA & Test Automation"],
  },
];

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return caseStudies.find((c) => c.slug === slug);
}