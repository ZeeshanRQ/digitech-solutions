import type { ServiceExtendedContent } from "./types";
import { pricingFaqAnswer } from "./shared";

export const serviceContent: ServiceExtendedContent = {
  seoTitle: "AI Chatbots & WhatsApp Automation",
  metaDescription:
    "AI chatbots and WhatsApp automation from Lahore: instant replies, lead capture, bookings and order updates connected to your CRM, with human handover.",
  overviewParagraphs: [
    "In Pakistan, WhatsApp is where business happens. Customers ask about prices, availability, delivery and appointments there, and they expect a quick reply. When your team is busy, asleep or simply overloaded, those messages wait, and many of those customers quietly move on. Our AI chatbot and WhatsApp automation service in Lahore helps you answer faster without losing the personal touch.",
    "We design conversational assistants for WhatsApp, your website, Instagram and Facebook Messenger. A well-built bot greets visitors, answers common questions from your own approved information, qualifies leads, books appointments, shares catalogues, confirms orders and sends status updates. Behind the scenes it connects to your CRM, spreadsheets, calendar or store, so each conversation becomes organised data instead of a scrolling chat. When a customer needs a person, or the bot is unsure, the conversation is handed to your team with full context.",
    "We build with a practical mindset. Chatbots should reduce repetitive work, not frustrate customers, so we limit them to what they do well, write natural bilingual conversations in English, Urdu and Roman Urdu, and test thoroughly with real questions before launch. We use the official WhatsApp Business Platform where appropriate and explain its rules around message templates and opt-in, so your account stays in good standing. For clinics, schools, real estate teams, online stores and service firms across Pakistan and abroad, the result is quicker responses, fewer missed leads and a team free to handle conversations that truly need them.",
    "If you need LLM features inside your own web application — RAG on private documents, copilots for staff, or multi-step agents with evals — that is a separate engineering track. See our AI Development & Integration service for product-embedded AI; keep this page in mind when the priority is customer messaging on WhatsApp and social channels.",
  ],
  whoItsFor: [
    {
      title: "Businesses flooded with WhatsApp messages",
      description:
        "Teams answering the same questions about price, location and availability all day who want to reclaim that time.",
    },
    {
      title: "Clinics and appointment-based services",
      description:
        "Practices, salons and consultants who want bookings, reminders and rescheduling handled automatically.",
    },
    {
      title: "Online stores",
      description:
        "Sellers who want product enquiries, order confirmations, delivery updates and abandoned cart reminders handled in chat.",
    },
    {
      title: "Real estate and education",
      description:
        "Agents and institutions that capture many enquiries and need qualified leads sorted quickly for follow-up.",
    },
    {
      title: "Support teams with repeat queries",
      description:
        "Companies wanting a first-line assistant that resolves common issues and escalates complex ones to people.",
    },
  ],
  deliverables: [
    {
      title: "Conversation design",
      description:
        "Mapped chat flows and sample dialogues that feel natural, cover the questions customers really ask and define when to escalate.",
    },
    {
      title: "Knowledge base setup",
      description:
        "Your approved FAQs, catalogue and policies organised so the assistant answers accurately and stays within its limits.",
    },
    {
      title: "WhatsApp Business integration",
      description:
        "Setup of the business profile, number, templates and messaging flows in line with platform rules.",
    },
    {
      title: "Website and social chat widgets",
      description:
        "Chat assistants for your website, Instagram and Messenger that share the same logic and knowledge.",
    },
    {
      title: "Lead capture and qualification",
      description:
        "Questions that collect names, needs and budgets, with leads pushed into your CRM or spreadsheet automatically.",
    },
    {
      title: "Appointment and order flows",
      description:
        "Calendar-connected booking and chat-based ordering, including confirmations and reminders.",
    },
    {
      title: "Human handover",
      description:
        "Smooth transfer to a team member with full conversation history, plus notifications so nothing is missed.",
    },
    {
      title: "Broadcasts and follow-ups",
      description:
        "Approved, permission-based message campaigns and automatic follow-ups for leads and customers.",
    },
    {
      title: "Multilingual responses",
      description:
        "Natural replies in English, Urdu and Roman Urdu, with language detection where it improves the experience.",
    },
    {
      title: "Analytics and improvement",
      description:
        "Conversation reports showing common questions, drop-off points and handovers, used to improve the bot over time.",
    },
  ],
  tools: [
    "WhatsApp Business Platform",
    "OpenAI API",
    "Dialogflow",
    "Twilio",
    "Meta Business Suite",
    "Botpress",
    "n8n",
    "Google Sheets",
    "Zapier",
    "GoHighLevel",
  ],
  process: [
    {
      step: "01",
      title: "Conversation audit",
      description:
        "We review your current chats, common questions and handoff points to decide what is worth automating and what should stay human.",
    },
    {
      step: "02",
      title: "Flow and knowledge design",
      description:
        "We script the conversations, prepare approved answers and define tone, language and escalation rules.",
    },
    {
      step: "03",
      title: "Build and integrate",
      description:
        "We configure the bot, connect WhatsApp and other channels, and link CRM, calendar or store systems.",
    },
    {
      step: "04",
      title: "Testing with real scenarios",
      description:
        "We test with realistic and tricky messages, tune responses, and rehearse handover with your team before going live.",
    },
    {
      step: "05",
      title: "Launch and refine",
      description:
        "After launch we monitor conversations, fix gaps and improve answers using the questions customers actually ask.",
    },
  ],
  benefits: [
    {
      title: "Faster first responses",
      description:
        "Customers get an immediate reply at any hour, which helps keep their attention while interest is high.",
    },
    {
      title: "Fewer repetitive tasks",
      description:
        "Staff stop typing the same answers and can focus on negotiation, service and complex cases.",
    },
    {
      title: "Better lead capture",
      description:
        "Every conversation produces structured details your team can follow up on, instead of lost chat threads.",
    },
    {
      title: "Consistent, accurate information",
      description:
        "Answers come from your approved material, so customers receive the same correct details every time.",
    },
    {
      title: "Smoother bookings and orders",
      description:
        "Confirmations and reminders happen automatically, which helps reduce no-shows and order confusion.",
    },
    {
      title: "Insight into customer needs",
      description:
        "Conversation data reveals what customers ask about most, informing your website, ads and product decisions.",
    },
  ],
  mistakes: [
    {
      title: "Letting the bot answer everything",
      description:
        "A bot that guesses damages trust. Restrict it to approved knowledge and hand off when it is unsure.",
    },
    {
      title: "No route to a human",
      description:
        "Customers get frustrated when they cannot reach a person. Always provide a clear, easy escalation path.",
    },
    {
      title: "Spamming contacts with broadcasts",
      description:
        "Unsolicited bulk messaging annoys people and can get a number restricted. Use consented lists and relevant content.",
    },
    {
      title: "Ignoring language habits",
      description:
        "Customers often mix English and Urdu. A stiff, translated bot feels robotic, so write for how people really chat.",
    },
    {
      title: "Launching without testing",
      description:
        "Real customers ask unexpected things. Test widely before launch and keep reviewing conversations afterwards.",
    },
  ],
  faqs: [
    {
      question: "Can a chatbot really handle my WhatsApp enquiries?",
      answer:
        "It can handle common, predictable questions such as pricing ranges, availability, location and booking steps. Anything unusual or sensitive is passed to your team. The aim is to reduce repetitive replies, not to replace human conversation.",
    },
    {
      question: "Do you use the official WhatsApp Business Platform?",
      answer:
        "Where appropriate, yes. The official platform supports templates, verified profiles and API access, and comes with rules about opt-in and message types. We explain these requirements so your account remains compliant. We are an independent agency, not a Meta partner.",
    },
    {
      question: "Will the bot speak Urdu and Roman Urdu?",
      answer:
        "Yes. We design conversations in English, Urdu and Roman Urdu, and can detect which one the customer is using. We test phrasing with native speakers so replies sound natural.",
    },
    {
      question: "Can the chatbot connect to my CRM or spreadsheet?",
      answer:
        "Yes. We can send leads, bookings and order details to CRMs, Google Sheets, calendars and many other tools, using direct integrations or workflow platforms such as n8n.",
    },
    {
      question: "What happens when the bot cannot answer?",
      answer:
        "It tells the customer a team member will help and transfers the chat with the conversation history. Your staff can be notified instantly by message or email so the customer is not left waiting.",
    },
    {
      question: "Is AI safe to use with customer information?",
      answer:
        "We limit the data shared with AI services, avoid sending sensitive details unnecessarily and configure access carefully. We also advise on privacy notices and consent so your use of automation is transparent to customers.",
    },
    {
      question: "Can the chatbot take orders or bookings?",
      answer:
        "Yes. Bots can collect product choices, delivery details and preferred times, confirm them and push the information to your system. Payment steps can be added where the platform and gateway allow.",
    },
    {
      question: "Do you build chatbots for websites and Instagram too?",
      answer:
        "Yes. We build for web chat, Instagram, Facebook Messenger and WhatsApp, often sharing one knowledge base so answers stay consistent across channels.",
    },
    {
      question: "How is this different from AI development for my product?",
      answer:
        "This service is channel-first: conversations on WhatsApp and social messaging, lead capture, and human handoff. AI Development & Integration is for LLM features inside your own app or backend — RAG on private data, copilots, API integrations, and evaluation suites. Many clients use chatbots for customers and product AI for staff; we help you scope which side you need first.",
    },
    {
      question: "How much do AI chatbots and WhatsApp automation cost?",
      answer: pricingFaqAnswer,
    },
  ],
  relatedSlugs: [
    "gohighlevel-crm",
    "n8n-automation",
    "ai-development-integration",
    "full-stack-web-development",
  ],
};
