import type { ServiceExtendedContent } from "./types";
import { pricingFaqAnswer } from "./shared";

export const serviceContent: ServiceExtendedContent = {
  seoTitle: "Next.js Development Agency",
  metaDescription:
    "Next.js development agency for marketing sites, e-commerce and web apps. Fast, SEO-ready builds with strong Core Web Vitals and a clear process.",
  overviewParagraphs: [
    "Companies searching for a Next.js development agency or Next.js development company usually want more than a brochure template. They want a website or product that loads quickly, can be found in search, and can grow without a rewrite. We design and build with Next.js for businesses in Europe and around the world — marketing sites, e-commerce storefronts, customer-facing web apps, and sites powered by a headless CMS.",
    "Next.js is a strong fit when performance and search visibility both matter. Server-rendered and statically generated pages help search engines read your content, while modern routing, image handling and caching keep pages fast on real devices. We plan Core Web Vitals from the start — not as a cleanup after launch — so speed, stability and visual smoothness stay part of the build, not a later rescue project.",
    "A marketing site in Next.js can still feel editorial and easy to update when content lives in a headless CMS. An e-commerce experience can combine product pages, search, cart flows and integrations with the payment or catalogue tools you already use. A web app can add accounts, dashboards and workflows on top of the same foundation, so the public site and the product do not drift into two unrelated stacks.",
    "Scalability is not only about traffic. It is also about a codebase your team can extend: clear page structure, typed data fetching, reusable UI, and a deployment path you control. We document decisions, use staging before production, and hand over the project so you are not locked into a black box. If you later need a wider backend, data model or AI feature set, our full-stack and AI services sit beside this work rather than starting from scratch.",
    "The engagement is straightforward. We learn the audience, the pages that have to perform, and the systems that must connect. Then we propose a scope, build in visible increments, and test the journeys that affect revenue and enquiries. When you are ready to talk, message us on WhatsApp or email info@digitechsolutionspk.com and we will outline clear next steps.",
  ],
  whoItsFor: [
    {
      title: "Marketing and growth teams",
      description:
        "Teams that need a fast public site with strong SEO foundations, clear landing pages and content that is easy to update.",
    },
    {
      title: "E-commerce and product brands",
      description:
        "Brands that want storefronts and product experiences that feel quick on mobile and connect cleanly to catalogue, payment or fulfilment tools.",
    },
    {
      title: "Companies launching a web app",
      description:
        "Organisations that need accounts, dashboards or customer portals on a Next.js front end, with room to grow into a fuller product.",
    },
    {
      title: "Teams moving off a slower stack",
      description:
        "Businesses whose current site is hard to maintain, slow to load or awkward to rank, and who want a considered migration rather than a rushed rebuild.",
    },
    {
      title: "Agencies needing a Next.js partner",
      description:
        "Studios and consultancies that want a reliable engineering partner to design, build and hand over Next.js work for their own clients.",
    },
  ],
  deliverables: [
    {
      title: "Discovery and information architecture",
      description:
        "We map audiences, page types, SEO priorities and integrations, then agree what belongs in the first release.",
    },
    {
      title: "Next.js architecture and stack choices",
      description:
        "A clear plan for routing, rendering, data fetching, hosting and any headless CMS or API connections the site needs.",
    },
    {
      title: "Marketing and content sites",
      description:
        "High-performance pages for campaigns, company sites and landing journeys, with metadata, sitemaps and structured content in mind.",
    },
    {
      title: "E-commerce storefronts",
      description:
        "Product listing and detail pages, cart and checkout flows, and integrations with the commerce tools that fit your catalogue.",
    },
    {
      title: "Web applications and portals",
      description:
        "Authenticated areas, dashboards and workflows built on the same Next.js foundation as your public site.",
    },
    {
      title: "Headless CMS setup",
      description:
        "Content models and editing workflows so your team can update pages without waiting on a developer for every change.",
    },
    {
      title: "Performance and SEO hardening",
      description:
        "Image strategy, caching, Core Web Vitals checks, metadata and internal linking so the site is ready to be found and fast to use.",
    },
    {
      title: "Launch, docs and handover",
      description:
        "Staging and production deployment, a short handover and notes so your team or a future partner can keep the site healthy.",
    },
  ],
  tools: [
    "Next.js",
    "React",
    "TypeScript",
    "Tailwind CSS",
    "Node.js",
    "Vercel",
    "Headless CMS",
    "PostgreSQL",
    "Stripe",
    "Playwright",
  ],
  process: [
    {
      step: "01",
      title: "Discovery call",
      description:
        "We learn your goals, audience, current site and constraints — usually over WhatsApp or a short video call, including overlap with European working hours where it helps.",
    },
    {
      step: "02",
      title: "Plan and proposal",
      description:
        "You receive a written scope covering pages, integrations, CMS needs, timeline and a custom quote. Nothing moves forward on a vague package.",
    },
    {
      step: "03",
      title: "Design and architecture",
      description:
        "We settle key layouts, content structure and the Next.js approach for rendering, data and hosting before heavy build work begins.",
    },
    {
      step: "04",
      title: "Build in increments",
      description:
        "We ship in visible slices, so you can review real pages early and adjust before the whole site is finished.",
    },
    {
      step: "05",
      title: "Test and refine",
      description:
        "We check critical journeys, accessibility basics, metadata and Core Web Vitals, then fix issues before launch.",
    },
    {
      step: "06",
      title: "Launch and handover",
      description:
        "We go live from a staging environment you can review, then hand over documentation and agree any follow-on support.",
    },
  ],
  benefits: [
    {
      title: "Speed that users notice",
      description:
        "A carefully built Next.js site loads quickly on everyday phones, which helps both conversions and the way the brand feels.",
    },
    {
      title: "A stronger foundation for search",
      description:
        "Renderable HTML, clean metadata and sensible internal links give search engines — and AI answers that cite the web — something solid to work with.",
    },
    {
      title: "Core Web Vitals treated as a requirement",
      description:
        "Loading, interactivity and visual stability are planned during the build, reducing the need for a painful performance rescue later.",
    },
    {
      title: "Room to grow",
      description:
        "The same stack can start as a marketing site and later support e-commerce, accounts or a fuller product without throwing the site away.",
    },
    {
      title: "Content your team can own",
      description:
        "A headless CMS, used where it helps, lets editors update pages without opening the codebase for every change.",
    },
    {
      title: "Clear ownership",
      description:
        "You control the repositories, domains and hosting accounts. We build in the open with you, then hand the project over properly.",
    },
  ],
  mistakes: [
    {
      title: "Treating Next.js as a visual theme",
      description:
        "The framework will not fix a messy information architecture or unplanned content model. Those decisions still need to be made up front.",
    },
    {
      title: "Leaving SEO until after launch",
      description:
        "Titles, metadata, headings and indexable content are cheaper to get right during the build than to retrofit once the site is live.",
    },
    {
      title: "Ignoring the performance budget",
      description:
        "Heavy scripts, unoptimised media and third-party tags can undo the benefits of Next.js. We keep a close eye on what each page loads.",
    },
    {
      title: "Locking content inside the code",
      description:
        "If marketers cannot update landing pages safely, the site ages quickly. A CMS is worth planning when content will change often.",
    },
    {
      title: "Rebuilding everything at once with no migration plan",
      description:
        "Moving from an older site works better with a clear map of URLs, redirects and the pages that must stay discoverable.",
    },
  ],
  faqs: [
    {
      question: "What can you build with Next.js?",
      answer:
        "Marketing and campaign sites, e-commerce storefronts, customer portals and web apps, including sites connected to a headless CMS. If the work also needs a larger backend, data model or AI feature, we scope that alongside our full-stack or AI services.",
    },
    {
      question: "Why choose Next.js over a traditional website builder?",
      answer:
        "Next.js gives you more control over performance, SEO, custom journeys and integrations. Builders can be fine for simple pages, but they often become limiting once you need speed, complex content or a product that will grow.",
    },
    {
      question: "Will the site be good for SEO and Core Web Vitals?",
      answer:
        "We plan metadata, headings, indexable content and performance as part of the build. Core Web Vitals depend on content, hosting and third-party tags as well as code, so we measure and refine the pages that matter most before launch.",
    },
    {
      question: "Can you work with a headless CMS?",
      answer:
        "Yes. We can connect Next.js to a headless CMS so your team edits content in a familiar interface while the site stays fast and structured. We recommend a CMS during discovery when it genuinely helps, not by default.",
    },
    {
      question: "Do you only work with Next.js?",
      answer:
        "Next.js and React are our usual front-end choice for this service, but we will say so if a different approach is a better fit. Broader backend, QA or AI work can be scoped as a related engagement.",
    },
    {
      question: "Can you rebuild or migrate our existing website?",
      answer:
        "Yes. We review the current site, agree which pages and URLs must carry over, plan redirects, and rebuild in Next.js without inventing a bigger scope than you need.",
    },
    {
      question: "Will we own the code and accounts?",
      answer:
        "Yes. Repositories, domains, CMS and hosting accounts belong to you. We work in environments you control and hand over documentation so you are not dependent on us.",
    },
    {
      question: "How much does Next.js development cost?",
      answer: pricingFaqAnswer,
    },
    {
      question: "Is Next.js still relevant in 2026?",
      answer:
        "Yes, when the site has to load quickly, be readable by search engines, and grow into accounts, dashboards or a shop. Next.js is still a practical choice for that work. It is not required for every simple page, and we will say so if a smaller approach fits the brief.",
    },
    {
      question: "Is Next.js basically React?",
      answer:
        "Next.js is built on React. React is the UI library. Next.js adds routing, rendering, metadata and deployment conventions around it. A Next.js project is still React code, with extra structure for pages, data and SEO.",
    },
    {
      question: "Is Next.js for backend or frontend?",
      answer:
        "Next.js covers the web front end and can also run server-side work such as rendering pages, handling forms and calling APIs. Heavier backend jobs — complex data models, long-running services or separate APIs — may still sit in Node.js, Python or another service beside the Next.js app.",
    },
    {
      question: "Which is better, Next.js or React?",
      answer:
        "They are not rivals in the usual sense. React builds the interface. Next.js is often the better fit when the public site also needs routing, server rendering, metadata and performance work. A logged-in tool that does not need those public-page features can still be React without Next.js.",
    },
    {
      question: "What are the disadvantages of Next.js?",
      answer:
        "Next.js adds structure, which is useful and also more to learn than a plain React page. Hosting, caching and rendering choices need care, and a poorly planned build can still be slow. It is a weak fit when the job is a tiny static page that a simpler tool can already handle well.",
    },
  ],
  relatedSlugs: [
    "full-stack-web-development",
    "hire-developers",
    "website-ecommerce-design",
    "seo",
  ],
};
