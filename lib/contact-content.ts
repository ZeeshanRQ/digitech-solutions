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
      "We usually reply on WhatsApp the same day during working hours (Pakistan time). Email and the contact form may take slightly longer on busy days.",
  },
  {
    question: "What should I include in my message?",
    answer:
      "Your website or social link, the service you need, any deadline, and what success looks like. Screenshots or doc links help but are optional.",
  },
  {
    question: "Do you provide fixed prices?",
    answer:
      "No. We send a custom quote after discovery. Budget range on the form is optional and helps us suggest a realistic scope.",
  },
  {
    question: "Can I meet in person in Lahore?",
    answer:
      "Video or WhatsApp is the default. In-person meetings can be arranged when schedules align — mention it in your message.",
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

/** Generic Lahore city map — not a specific office pin */
export const lahoreMapEmbedUrl =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d217140.38159672733!2d74.0354559!3d31.582045!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391905825587c7f5%3A0x7edb9668de4b2012!2sLahore%2C%20Pakistan!4v1700000000000!5m2!1sen!2s";