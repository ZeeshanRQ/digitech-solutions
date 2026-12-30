import type { ServiceFAQ } from "@/lib/types";

export const contactNextSteps = [
  {
    step: "01",
    title: "You reach out",
    description: "Form, email, or WhatsApp with a short brief — what you want to improve and by when.",
  },
  {
    step: "02",
    title: "We clarify scope",
    description: "A quick call or message thread to confirm goals, constraints, and which services apply.",
  },
  {
    step: "03",
    title: "Written quote",
    description: "Custom proposal with deliverables and timeline — no obligation until you approve.",
  },
] as const;

export const contactFaqs: ServiceFAQ[] = [
  {
    question: "How fast will you reply?",
    answer:
      "We usually reply on WhatsApp the same day during our working hours. Email and the contact form may take slightly longer on busy days.",
  },
  {
    question: "What should I include in my message?",
    answer:
      "Your website or social link, the service you need, any deadline, and what success looks like. Screenshots or doc links help but are optional.",
  },
  {
    question: "Do you provide fixed prices?",
    answer:
      "We publish starting rates: hourly work from $25/hr and projects from $1,000. The final quote is written after a call. Budget range on the form is optional.",
  },
  {
    question: "Can I visit the office?",
    answer:
      "Video or WhatsApp is the default. In-person visits at our College Road, Lahore office are by appointment — mention it in your message and we will confirm a time.",
  },
  {
    question: "Do you sign NDAs?",
    answer:
      "Yes, when required. Tell us before sharing sensitive documents and we will agree confidentiality in writing.",
  },
];

export const budgetRangeOptions = [
  "Not sure yet",
  "Small scope / pilot",
  "Mid-size project",
  "Larger build or retainer",
] as const;
