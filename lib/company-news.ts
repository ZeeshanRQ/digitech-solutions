export type CompanyNewsItem = {
  id: string;
  title: string;
  excerpt: string;
  publishedAt: string;
};

/** Owner: replace placeholder copy and add entries as you publish real updates. */
export const companyNews: CompanyNewsItem[] = [
  {
    id: "launch-website",
    title: "Digitech Solutions launches new website",
    excerpt:
      "Our marketing and software site is live — showcasing services, portfolio, and WhatsApp-first contact for Lahore and remote clients.",
    publishedAt: "2026-10-30",
  },
  {
    id: "lahore-worldwide",
    title: "Now serving clients in Lahore and worldwide",
    excerpt:
      "We work from Lahore with on-site collaboration when needed, and deliver SEO, web, and engineering projects for teams across Pakistan and internationally.",
    publishedAt: "2026-10-25",
  },
  // TODO: Add the next company update here (product launch, hiring, partnership) when ready.
];