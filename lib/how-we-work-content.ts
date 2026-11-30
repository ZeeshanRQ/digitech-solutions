import type { ServiceFAQ } from "@/lib/types";

export const howWeWorkProcess = [
  {
    step: "01",
    title: "Discovery call",
    description:
      "A short WhatsApp thread or video call to understand your goals, audience, constraints, and what success looks like for you.",
  },
  {
    step: "02",
    title: "Scope & proposal",
    description:
      "Written scope, timeline, and a custom quote. No vague packages — you see deliverables, assumptions, and what is out of scope.",
  },
  {
    step: "03",
    title: "Build / launch",
    description:
      "Design, development, campaigns, or automation executed in checkpoints you can review. We flag blockers early instead of surprising you at the end.",
  },
  {
    step: "04",
    title: "Review & reporting",
    description:
      "Readable updates on what shipped, what is next, and how performance is trending — in language your team can act on.",
  },
  {
    step: "05",
    title: "Ongoing support",
    description:
      "Retainer, ad-hoc hours, or a clean handover with documentation. You choose whether we stay involved after launch.",
  },
] as const;

export const howWeWorkExpectations = [
  {
    title: "Communication",
    description:
      "Named contact, WhatsApp for day-to-day, and a cadence that matches your timezone — Lahore, Pakistan, or clients abroad.",
  },
  {
    title: "Ownership",
    description:
      "You receive accounts, code, designs, and exports. We do not hold your property hostage when the project ends.",
  },
  {
    title: "Reporting",
    description:
      "Marketing and engineering updates that explain what changed and what we recommend next — not vanity metrics alone.",
  },
  {
    title: "Transparency",
    description:
      "Scope changes are discussed before extra work starts. If something is risky or out of depth, we say so upfront.",
  },
] as const;

export const howWeWorkFaqs: ServiceFAQ[] = [
  {
    question: "Do you publish fixed prices on the website?",
    answer:
      "No. Every brief is different, so we quote after discovery. You receive a custom proposal with deliverables and timeline — share your goal on WhatsApp or the contact form and we will reply with clear next steps.",
  },
  {
    question: "How do we start working together?",
    answer:
      "Message us on WhatsApp or use the contact form. We schedule a short discovery call, ask about goals and constraints, then send a written scope and quote you can approve or adjust.",
  },
  {
    question: "Which engagement model should I choose?",
    answer:
      "Fixed-scope fits launches and one-off builds. Retainers suit ongoing SEO, social, ads, or site care. A dedicated team model works when you need extra dev, QA, or marketing capacity for a quarter or longer. We help you pick during discovery.",
  },
  {
    question: "Can you work with clients outside Pakistan?",
    answer:
      "Yes. We work with businesses in Lahore and across Pakistan, and with remote clients worldwide. Overlap hours and reporting rhythm are agreed in the proposal.",
  },
  {
    question: "Who owns the code, designs, and ad accounts?",
    answer:
      "You do. We build in your accounts where possible and hand over repositories, design files, and documentation at the end of the engagement unless we agree a retainer for maintenance.",
  },
  {
    question: "How do you handle scope changes?",
    answer:
      "We document the original scope in writing. If requirements grow, we explain the impact on timeline and quote before extra work begins so you stay in control of budget and priorities.",
  },
];