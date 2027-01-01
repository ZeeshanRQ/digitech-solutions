import type { ServiceFAQ } from "@/lib/types";

export const ukBuildAreas: {
  title: string;
  text: string;
  links: { href: string; label: string }[];
}[] = [
  {
    title: "Websites and web apps",
    text: "A marketing site, a shop, or a product people log into. We use Next.js for the public sites and a full-stack build when the work is really software: accounts, roles and data, not a theme with a logo swapped in.",
    links: [
      { href: "/services/website-ecommerce-design/", label: "Website and e-commerce design" },
      { href: "/services/nextjs-development/", label: "Next.js development" },
      { href: "/services/full-stack-web-development/", label: "Full-stack web development" },
    ],
  },
  {
    title: "AI agents and automation",
    text: "A chatbot on a channel you already use, a question-and-answer tool over your own documents, or an n8n and CRM workflow that takes a repeated job off a small team. We scope the narrow version first.",
    links: [
      { href: "/services/ai-development-integration/", label: "AI development and integration" },
      { href: "/services/ai-chatbots-whatsapp-automation/", label: "AI chatbots and WhatsApp automation" },
      { href: "/services/n8n-automation/", label: "n8n and workflow automation" },
    ],
  },
  {
    title: "SEO",
    text: "Technical cleanup, pages that match real searches, and content your buyers can use. We will tell you what we can see in an audit. We will not promise a ranking.",
    links: [{ href: "/services/seo/", label: "SEO" }],
  },
  {
    title: "Social media and marketing",
    text: "A content calendar and the creative to match it, or paid campaigns on Meta or Google with tracking you can read. Ad spend is yours. Our fee is for the work of running it, and it is quoted, not listed here.",
    links: [
      { href: "/services/social-media-management/", label: "Social media management" },
      { href: "/services/digital-marketing-paid-ads/", label: "Digital marketing and paid ads" },
    ],
  },
  {
    title: "QA and test automation",
    text: "Repeatable checks for a web or mobile release, so launch week does not depend on someone remembering last month’s bugs. Useful when your team writes the product and you want a second pair of eyes on the paths that must not break.",
    links: [{ href: "/services/qa-test-automation/", label: "QA and test automation" }],
  },
  {
    title: "Hire developers",
    text: "A named developer on your backlog, a small extension beside your own team, or a fixed piece of work with a finish line. You meet the people who will do it. Overlap hours are part of the written proposal.",
    links: [{ href: "/services/hire-developers/", label: "Hire developers" }],
  },
];

export const ukRelevantWork: { href: string; title: string; note: string }[] = [
  {
    href: "/portfolio/taaq-solutions/",
    title: "TAAQ Solutions website",
    note: "The one client we name. A Lahore exhibition and signage workshop, not a UK company. The note covers the site structure and the WhatsApp enquiry path.",
  },
  {
    href: "/portfolio/b2b-saas-platform-build/",
    title: "B2B product build",
    note: "An anonymised first release: sign-in, billing, onboarding and automated tests. We do not name the startup or publish what it cost.",
  },
  {
    href: "/portfolio/document-qa-api/",
    title: "Document Q&A API",
    note: "Public engineering work. A PDF is searched and the answer cites the page. It is not a client rollout.",
  },
  {
    href: "/portfolio/clinic-platform-test-automation/",
    title: "Clinic platform test automation",
    note: "Public QA work for a clinic product we are not naming here: web roles, an Android patient app, and emailed login codes.",
  },
];

export const ukFaqs: ServiceFAQ[] = [
  {
    question: "Can you work in UK business hours?",
    answer:
      "We overlap UK mornings by about 3 to 4 hours. Pakistan is 5 hours ahead of the UK in winter (GMT) and 4 hours ahead in summer (British Summer Time). Calls and same-morning replies sit in that window, and the exact hours are written into the proposal. We do not cover a full UK working day.",
  },
  {
    question: "Can I pay in GBP, and how?",
    answer:
      "Yes. Ask for the quote in pounds and we will price it in GBP. We do not publish prices. When you accept, the invoice shows the amount, the currency and how to pay. We agree that payment route before the first invoice, so it is the one written on your invoice rather than a provider list on this page.",
  },
  {
    question: "Who owns the code and accounts?",
    answer:
      "You do. Code, designs and accounts are yours. We work in repositories and ad accounts you control where that is possible, and we hand over what we still hold, with notes another developer can read.",
  },
  {
    question: "Will you sign an NDA?",
    answer:
      "Yes, when you need one. Tell us before you send sensitive material. A dedicated-team engagement includes an NDA and a written statement that you own the intellectual property. If you need a data-processing agreement, send the document and we will sign terms we can keep. We do not claim a UK GDPR certification on this page.",
  },
  {
    question: "How do we communicate day to day?",
    answer:
      "You get one named contact. Day-to-day notes go on WhatsApp or email, and you get a written update of what shipped and what is next. Video calls sit in the morning overlap we agreed.",
  },
  {
    question: "Can you work with our in-house developer or agency?",
    answer:
      "Yes. A dedicated developer or a small team extension is meant to sit beside people you already have. We can also take a fixed piece of work, such as a site, a feature or a test suite, and hand it back.",
  },
  {
    question: "Do you offer ongoing support after launch?",
    answer:
      "Yes, if you want it. That can be a monthly retainer for SEO, social, ads or care of the site, or a support window written into a fixed project. You can also take a handover and stop. The choice is in the proposal.",
  },
  {
    question: "How long does a typical website or app take?",
    answer:
      "We do not print a standard number of weeks. A marketing site and a product with accounts are different lengths of work, and the timeline depends on scope, content and how fast decisions come back. You get a written timeline with the quote, after a discovery call.",
  },
  {
    question: "How should a UK business choose a web development agency?",
    answer:
      "Ask who will be on the project, when you can reach them, who owns the code, and whether the quote is written in GBP. A UK business should also check morning overlap, what is out of scope, and how support works after launch. We do not claim to be the best agency in the UK. We show the scope, the hours, and the handover in writing.",
  },
  {
    question: "How much does a custom website cost in the UK?",
    answer:
      "There is no single UK price, because a brochure site and a store with payments are different jobs. We do not publish a UK market range. Projects start from $1,000 and hourly work starts from $25/hr. Ask for the quote in GBP after a brief. A custom website is priced as a site; logins, roles and dashboards are priced as software.",
  },
  {
    question: "How much does it cost to build a bespoke business platform from scratch in the UK?",
    answer:
      "A bespoke business platform — accounts, roles, data and integrations — is not priced like a marketing website. We do not invent a UK platform price. Projects start from $1,000 and hourly work starts from $25/hr, and the written GBP quote comes after discovery. Scope, integrations and who maintains the system all change the total.",
  },
];
