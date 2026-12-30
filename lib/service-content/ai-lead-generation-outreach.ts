import type { ServiceExtendedContent } from "./types";
import { pricingFaqAnswer } from "./shared";

export const serviceContent: ServiceExtendedContent = {
  seoTitle: "AI Lead Gen & Outreach",
  metaDescription:
    "AI lead generation and outreach automation: find companies from jobs and ads, enrich records, draft personal messages, and sync replies to your CRM.",
  overviewParagraphs: [
    "Most outbound lists go stale because someone copies names by hand, pastes a generic email, and hopes a reply arrives. Our AI lead generation and outreach automation service builds a repeatable pipeline instead: find companies that are already signalling demand, enrich the records, draft a personal first message, and keep a person in the loop before anything is sent.",
    "Lead discovery can start from public signals such as social posts, job ads, and promotional campaigns. A company that is hiring for a role, or running ads for an offer, is often easier to brief than a cold name from a bought list. We collect those signals, drop duplicates, and keep only the fields your sales team will actually use.",
    "Enrichment uses tools such as Apollo or Apify where they fit the brief, plus your own CRM and spreadsheets. The goal is a usable record: company, role, public contact path, and a short note on why the lead was picked. We do not scrape behind logins, and we do not invent contact details that a source did not provide.",
    "Outreach drafts are written with n8n workflows and AI agents, then held for approval. A person reviews the first batch, the tone, and the opt-out line before a sequence goes out. Sending stays compliance-friendly: clear identity, a working unsubscribe or opt-out, suppression of people who asked to stop, and no blast of identical messages.",
    "Qualified replies and booked calls sync back to the CRM you already use, including GoHighLevel when that is the sales desk. As a generic example of this shape of work, Digitech built a social-media lead-discovery tool for a Dubai-based agency that finds companies posting jobs and running promotional ads. We do not name that client, and we do not publish results from that project here.",
  ],
  whoItsFor: [
    {
      title: "Agencies that sell to other businesses",
      description:
        "Teams that need a steady list of companies showing intent, without researchers copying posts into a sheet every morning.",
    },
    {
      title: "B2B sales teams with a defined offer",
      description:
        "Companies that know who they sell to and want discovery, enrichment, and first-touch drafts in one reviewed workflow.",
    },
    {
      title: "Founders doing outbound themselves",
      description:
        "Small teams that can approve messages but cannot spend the week finding leads and writing each note from scratch.",
    },
    {
      title: "Ops teams already using a CRM",
      description:
        "Businesses that want new leads and replies to land in the pipeline they already report on, not in a separate inbox.",
    },
  ],
  deliverables: [
    {
      title: "Lead discovery rules",
      description:
        "Agreed sources and filters, such as job posts, promotional ads, or social signals, so the list matches the offer you actually sell.",
    },
    {
      title: "Enrichment workflow",
      description:
        "Steps that fill company and contact fields from approved tools such as Apollo or Apify, with duplicates removed.",
    },
    {
      title: "Personalised outreach drafts",
      description:
        "n8n and AI agent steps that draft a first message from the lead record, held for human approval before send.",
    },
    {
      title: "Opt-out and suppression",
      description:
        "Unsubscribe handling, a do-not-contact list, and a stop rule when someone replies or asks not to be messaged.",
    },
    {
      title: "CRM sync",
      description:
        "New leads, statuses, and replies written back to your CRM so sales can follow up without retyping.",
    },
    {
      title: "Handover notes",
      description:
        "A short runbook covering sources, approval steps, sending limits, and who owns each account.",
    },
  ],
  tools: [
    "n8n",
    "AI agents",
    "Apollo",
    "Apify",
    "GoHighLevel",
    "Google Sheets",
    "Email",
    "LinkedIn",
    "CRM APIs",
    "Webhooks",
  ],
  process: [
    {
      step: "01",
      title: "Discovery call",
      description:
        "We agree the offer, the buyer, the countries you can contact, and which channels you are willing to use.",
    },
    {
      step: "02",
      title: "Source and compliance map",
      description:
        "We list public sources, enrichment tools, approval steps, and opt-out handling before any workflow is built.",
    },
    {
      step: "03",
      title: "Pilot list and drafts",
      description:
        "A small batch is collected, enriched, and drafted so you can judge fit and tone before a wider run.",
    },
    {
      step: "04",
      title: "Approved sending and CRM sync",
      description:
        "After you sign off the drafts, messages go out with opt-outs in place, and replies sync to the CRM.",
    },
    {
      step: "05",
      title: "Handover",
      description:
        "You receive the workflows, suppression list, and notes so your team can run or pause the pipeline.",
    },
  ],
  benefits: [
    {
      title: "Leads tied to a real signal",
      description:
        "Discovery starts from jobs, ads, or posts, so the first line of a message can refer to something the company is already doing.",
    },
    {
      title: "Less copy-paste research",
      description:
        "Collection and enrichment run as a workflow, leaving people to judge fit and approve the message.",
    },
    {
      title: "A person still approves the send",
      description:
        "Drafts wait for review. The system does not fire a sequence just because a record appeared.",
    },
    {
      title: "CRM stays the source of truth",
      description:
        "Sales works from the pipeline, not from a side spreadsheet that drifts out of date.",
    },
  ],
  mistakes: [
    {
      title: "Buying a list and blasting it",
      description:
        "A large unreviewed list burns domains and trust. Start from a narrow signal and a small approved batch.",
    },
    {
      title: "Skipping opt-outs",
      description:
        "Outreach without a working stop path is a compliance problem. Suppression has to be part of the workflow.",
    },
    {
      title: "Letting the model send unreviewed copy",
      description:
        "AI can draft. A person should still approve the first messages and any change in offer or audience.",
    },
    {
      title: "Enriching data you cannot use",
      description:
        "Collect only fields the sales process needs, and keep source notes so a lead can be checked later.",
    },
  ],
  faqs: [
    {
      question: "Where do the leads come from?",
      answer:
        "From public signals you agree in discovery, such as job posts, promotional ads, and social activity, plus enrichment from tools like Apollo or Apify when those tools fit the brief.",
    },
    {
      question: "Do you send messages automatically?",
      answer:
        "Drafts can be prepared automatically. Sending waits for an approval step, and every sequence includes an opt-out and a suppression list.",
    },
    {
      question: "Can this sync with our CRM?",
      answer:
        "Yes. We map leads, statuses, and replies into the CRM you already use, including GoHighLevel when that is your sales desk.",
    },
    {
      question: "Is this the same as WhatsApp chatbot automation?",
      answer:
        "No. Chatbot work answers people who already messaged you. This service finds companies, enriches records, and supports reviewed outbound follow-up.",
    },
    {
      question: "How much does lead generation automation cost?",
      answer: pricingFaqAnswer,
    },
  ],
  relatedSlugs: [
    "n8n-automation",
    "gohighlevel-crm",
    "ai-development-integration",
    "digital-marketing-paid-ads",
  ],
};
