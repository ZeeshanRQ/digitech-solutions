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
      "Named contact, WhatsApp for day-to-day, and a cadence that matches your timezone.",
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
    question: "Do you publish starting prices on the website?",
    answer:
      "Yes. Hourly work starts from $25/hr and projects start from $1,000. A paid discovery or pilot is available when the brief needs a first step. The final quote is written after a call.",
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
    question: "Do you work with clients internationally?",
    answer:
      "Yes. We work with clients around the world. Overlap hours and reporting rhythm are agreed in the proposal.",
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
  {
    question: "How do I choose a web development agency for a small business?",
    answer:
      "Ask for a written scope, who owns the code and accounts, and how you will review work before launch. A small business usually needs a clear page list, a named contact, and a quote that says what is out of scope. Compare agencies on that document, not on a public price list.",
  },
  {
    question: "How to choose a reliable web development agency for a startup?",
    answer:
      "Look for a team that can separate a marketing site from a product with sign-in, show previous work, and give a staged quote. A startup should own the repository, see checkpoints, and know what happens after launch. We start with a discovery call, then a written scope and quote you can approve or adjust.",
  },
];