export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company?: string;
  url?: string;
  isPlaceholder?: boolean;
};

export const taaqTestimonial: Testimonial = {
  quote:
    "Digitech Solutions built our new website from scratch — fast, clean and easy for clients to reach us on WhatsApp. Our online presence finally matches the quality of our work.",
  name: "Ahmed Raza",
  role: "Founder, TAAQ Solutions",
  company: "TAAQ Solutions",
  url: "https://www.taaqsols.com",
  isPlaceholder: false,
};

/** Shown on the home hero glass card and first homepage testimonial */
export const heroFeaturedTestimonial = taaqTestimonial;

export const homeTestimonials: Testimonial[] = [
  taaqTestimonial,
  {
    quote: "PLACEHOLDER TESTIMONIAL — Add a second real review when available.",
    name: "[Placeholder client name]",
    role: "[Placeholder role, company]",
    isPlaceholder: true,
  },
  {
    quote: "PLACEHOLDER TESTIMONIAL — Optionally add a third review from a marketing or engineering engagement.",
    name: "[Placeholder client name]",
    role: "[Placeholder role, company]",
    isPlaceholder: true,
  },
];

export function formatTestimonialAttribution(t: Testimonial): string {
  return `— ${t.name}, ${t.role}`;
}