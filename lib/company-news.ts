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
      "Our marketing and software site is live — showcasing services, portfolio, and WhatsApp-first contact for clients around the world.",
    publishedAt: "2026-10-30",
  },
  {
    id: "lahore-worldwide",
    title: "Working with clients around the world",
    excerpt:
      "We deliver SEO, web, and engineering projects for teams around the world, with remote collaboration as the standard and on-site visits by appointment.",
    publishedAt: "2026-10-25",
  },
  // TODO: Add the next company update here (product launch, hiring, partnership) when ready.
];