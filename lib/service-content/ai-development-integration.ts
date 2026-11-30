import type { ServiceExtendedContent } from "./types";
import { pricingFaqAnswer } from "./shared";

export const serviceContent: ServiceExtendedContent = {
  seoTitle: "AI Development & Integration",
  metaDescription:
    "AI development and integration from Lahore: LLM-powered apps, agents, RAG on your data, OpenAI, Claude and Gemini APIs, prompt engineering, evals, and AI inside existing web products.",
  overviewParagraphs: [
    "Adding a “ChatGPT button” to a website is easy. Shipping something your customers and staff can trust — grounded in your data, within budget, and observable when it fails — is a different kind of engineering. Our AI Development & Integration service builds language-model features as part of your product: internal copilots, customer-facing assistants inside your app, retrieval-augmented generation on private documents, multi-step agents with guardrails, and API integrations with OpenAI, Anthropic Claude, and Google Gemini.",
    "This is not the same as our AI Chatbots & WhatsApp Automation service, which focuses on messaging channels (WhatsApp, web chat widgets, Instagram) for FAQs, lead capture, and human handoff. It is also not the same as n8n workflow automation, which glues apps together and may add small AI steps inside flows. Here we design the AI layer itself: how prompts behave, which model to call, how context is retrieved, how outputs are validated, and how the feature sits inside your React or Next.js application and backend.",
    "Typical engagements start from a concrete use case: a support team drowning in policy PDFs, a sales team needing draft replies from approved templates, a portal that should answer questions from your knowledge base, or a SaaS admin that suggests the next action from usage data. We map data sources, choose vector storage or structured search where appropriate, implement secure API calls, and write evaluation suites so you can measure quality before and after changes.",
    "We work with Lahore clients and international teams alike. Pakistan businesses often need bilingual UX (English, Urdu, Roman Urdu) and conservative handling of customer data; global products may need stricter latency, region-specific model routing, or audit logs. We do not resell API licenses — you hold provider accounts. We are independent engineers, not official partners of OpenAI, Anthropic, or Google.",
    "When AI belongs inside a product you are building or already run, this service pairs naturally with our full-stack web development: same repository, shared auth, and QA practices. When AI should meet customers on WhatsApp first, we still route you to chatbot automation. When AI is one step inside a larger integration, n8n may be the right spine — we help you draw that boundary in discovery rather than selling the wrong shape of work.",
  ],
  whoItsFor: [
    {
      title: "Product teams adding AI to an existing web app",
      description:
        "Companies with a live portal, dashboard, or SaaS who want search, summarisation, or drafting without bolting on a generic chat widget.",
    },
    {
      title: "Businesses with private document corpora",
      description:
        "Legal, HR, operations, or support teams that need answers grounded in policies, manuals, contracts, or ticket history — not the open web.",
    },
    {
      title: "Startups building LLM-native features",
      description:
        "Founders shipping agents, copilots, or semantic search as core product value who need architecture, not a weekend prototype.",
    },
    {
      title: "Teams outgrowing one-off ChatGPT workflows",
      description:
        "Organisations where staff already paste into ChatGPT but need controlled, logged, in-app experiences tied to roles and data.",
    },
    {
      title: "Engineering leads needing a specialist partner",
      description:
        "In-house developers who want help with embeddings, eval harnesses, model routing, or production hardening for a defined milestone.",
    },
  ],
  deliverables: [
    {
      title: "Use-case discovery and feasibility",
      description:
        "Workshops that define success metrics, data boundaries, and what should remain human-only before any code is written.",
    },
    {
      title: "Solution architecture",
      description:
        "Diagrams for ingestion, retrieval, model calls, caching, auth, and fallbacks — aligned with your hosting and compliance needs.",
    },
    {
      title: "RAG and knowledge pipelines",
      description:
        "Chunking, embedding, indexing, and refresh strategies for PDFs, HTML, databases, or ticket exports; hooks for admin updates.",
    },
    {
      title: "LLM API integration",
      description:
        "Production-ready calls to OpenAI, Anthropic, or Gemini with retries, timeouts, token budgeting, and structured outputs where needed.",
    },
    {
      title: "Prompt and tool design",
      description:
        "System and user prompts, optional function calling, and agent loops with clear stop conditions and human-approval gates.",
    },
    {
      title: "In-app UX for AI features",
      description:
        "Interfaces for ask-and-answer, side-panel copilots, streaming responses, citations, and feedback — integrated with your design system.",
    },
    {
      title: "Evaluation and regression suites",
      description:
        "Golden-question sets, scoring rubrics, and CI-friendly checks so prompt or model changes do not silently erode quality.",
    },
    {
      title: "Observability and safety",
      description:
        "Logging redaction, rate limits, content filters, and rollout flags so support can trace issues without leaking secrets.",
    },
    {
      title: "Documentation and handover",
      description:
        "Runbooks for updating knowledge, rotating keys, adjusting prompts, and interpreting eval reports for your team.",
    },
  ],
  tools: [
    "OpenAI API",
    "Anthropic Claude",
    "Google Gemini",
    "LangChain / LangGraph (where appropriate)",
    "Vector databases (e.g. Pinecone, pgvector, hosted search)",
    "Next.js and React",
    "Node.js and Python services",
    "REST and webhook integrations",
    "Playwright / API tests for AI endpoints",
  ],
  process: [
    {
      step: "01",
      title: "Scope the AI outcome",
      description:
        "We agree on one measurable job — answer policy questions, draft emails, classify tickets — and what data may leave your boundary.",
    },
    {
      step: "02",
      title: "Prototype on real samples",
      description:
        "We test retrieval and prompts on anonymised or production-like samples, not lorem ipsum, so surprises surface early.",
    },
    {
      step: "03",
      title: "Integrate behind your auth",
      description:
        "Features land in staging behind existing login, roles, and audit expectations before any customer sees them.",
    },
    {
      step: "04",
      title: "Evaluate before launch",
      description:
        "Golden cases, edge cases, and bilingual phrasing where needed; we fix retrieval gaps and prompt drift until metrics hold.",
    },
    {
      step: "05",
      title: "Launch and iterate",
      description:
        "We monitor latency, cost, and failure modes, then schedule prompt and index updates as your content and product evolve.",
    },
  ],
  benefits: [
    {
      title: "Answers grounded in your data",
      description:
        "RAG and controlled context reduce hallucinations compared to asking a model to invent facts about your business.",
    },
    {
      title: "Features that live in your product",
      description:
        "Users stay inside your app with consistent branding and permissions instead of juggling external chat tabs.",
    },
    {
      title: "Measurable quality",
      description:
        "Eval suites turn “the AI feels worse this week” into comparable scores you can act on before customers notice.",
    },
    {
      title: "Provider flexibility",
      description:
        "Abstracted integration makes it easier to swap or route models as pricing, latency, or policy requirements change.",
    },
    {
      title: "Sensible boundaries with other services",
      description:
        "We tell you when WhatsApp chatbots or n8n workflows are the better fit so you do not pay for the wrong architecture.",
    },
  ],
  mistakes: [
    {
      title: "Treating every problem as a chatbot",
      description:
        "Customer messaging bots excel at channels; product AI needs different UX, auth, and retrieval. Mixing them confuses users and SEO.",
    },
    {
      title: "Skipping evaluations",
      description:
        "A demo that works on five questions often fails on the five hundredth. Without evals, each prompt tweak is a gamble.",
    },
    {
      title: "Dumping sensitive data into public models",
      description:
        "Sending unredacted PII or client secrets to third-party APIs creates compliance risk. We segment data and configure retention consciously.",
    },
    {
      title: "Oversized context windows",
      description:
        "Stuffing entire PDFs into every request is slow and costly. Good chunking and retrieval beat brute-force prompts.",
    },
    {
      title: "No human exit ramp",
      description:
        "High-stakes outputs still need approval or escalation paths. Automation should assist staff, not silently commit actions.",
    },
  ],
  faqs: [
    {
      question: "How is this different from your AI chatbots and WhatsApp automation?",
      answer:
        "Chatbot automation targets messaging channels — WhatsApp, web chat, social inboxes — for FAQs, lead capture, bookings, and handoff to humans. AI Development & Integration builds language-model features inside your own web application or backend: RAG on private data, copilots, agents, and API-driven AI with product-grade auth and evals. If your primary goal is 24/7 WhatsApp replies, start with the chatbot service; if your goal is AI embedded in your portal or SaaS, start here.",
    },
    {
      question: "How is this different from n8n workflow automation?",
      answer:
        "n8n connects systems and automates repeatable steps; AI nodes there are usually narrow classifiers or summarisers inside a flow. This service designs the AI product experience end to end — retrieval, prompts, UX, testing, and cost control — often as code in your app. Many clients use both: n8n for operational glue and custom AI for customer- or staff-facing intelligence.",
    },
    {
      question: "Which LLM providers do you support?",
      answer:
        "We integrate OpenAI, Anthropic Claude, and Google Gemini based on your latency, language, and compliance needs. You subscribe directly; we implement and document calls in your stack.",
    },
    {
      question: "Can you build RAG on our internal documents?",
      answer:
        "Yes. We ingest PDFs, wikis, exports, or database text, build embeddings and search, and wire answers with citations so users can verify sources. Refresh pipelines keep indexes current when documents change.",
    },
    {
      question: "Do you build autonomous agents?",
      answer:
        "We build bounded agents — sequences of model and tool steps with limits, logging, and human approval where mistakes are costly. We avoid open-ended agents without guardrails for production customer use.",
    },
    {
      question: "Can you add AI to a site you did not build?",
      answer:
        "Often yes, if we can access the frontend and API layer safely. We assess codebase quality and hosting during discovery before committing.",
    },
    {
      question: "What about prompt engineering and evals?",
      answer:
        "We treat prompts as versioned assets. We maintain golden datasets, score outputs against rubrics, and run regression checks in CI or scheduled jobs so changes are deliberate, not guesswork.",
    },
    {
      question: "How do you handle Urdu or mixed-language queries?",
      answer:
        "We test retrieval and prompts with English, Urdu, and Roman Urdu where your audience needs them, and choose models that handle code-switching without brittle translation layers.",
    },
    {
      question: "How much does AI development and integration cost?",
      answer: pricingFaqAnswer,
    },
  ],
  relatedSlugs: [
    "full-stack-web-development",
    "ai-chatbots-whatsapp-automation",
    "n8n-automation",
    "qa-test-automation",
  ],
};