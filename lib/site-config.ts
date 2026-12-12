/**
 * Central contact & business config — edit values here before launch.
 */

import { getSiteUrl } from "./site-url";

/** Single public contact email for UI, mailto, and JSON-LD (future: info@digitechsolutionspk.com). */
export const publicContactEmail = "info@digitechsolutionspk.com";

export const siteConfig = {
  name: "Digitech Solutions",
  legalName: "Digitech Solutions",
  tagline: "Web and AI agency",
  /** Display / email domain (business identity) */
  domain: "digitechsolutions.pk",
  /** Canonical public URL — set NEXT_PUBLIC_SITE_URL at build (default .com) */
  url: getSiteUrl(),

  contact: {
    phone: "+92 324 4495957",
    phoneHref: "tel:+923244495957",
    email: publicContactEmail,
    address: {
      /** JSON-LD street address — matches the Google Business Profile wording */
      streetAddress: "29 C, PGECHS Phase 2, College Road",
      addressLocality: "Lahore",
      addressRegion: "Punjab",
      postalCode: "54000",
      addressCountry: "PK",
      /** Visible UI: contact card, footer, top bar (no long society name) */
      short: "29 C, PGECHS Phase 2, College Road, Lahore, Pakistan",
      /** Legacy one-line alias — same as short for templates */
      full: "29 C, PGECHS Phase 2, College Road, Lahore, Pakistan",
    },
    /** Contact-page embed query. Resolves to the Digitech Solutions Google listing. */
    mapEmbedQuery: "Digitech Solutions, 29 C College Rd, PGECHS Phase 2, Lahore",
    /** Contact-page "Open in Maps" query for that same listing. */
    mapSearchQuery: "Digitech Solutions 29 C College Rd PGECHS Lahore",
    get mapSearchUrl() {
      return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(this.mapSearchQuery)}`;
    },
    get mapEmbedUrl() {
      return `https://www.google.com/maps?q=${encodeURIComponent(this.mapEmbedQuery)}&hl=en&z=17&output=embed`;
    },
    whatsapp: {
      number: "923244495957",
      display: "+92 324 4495957",
      defaultMessage:
        "Hi Digitech Solutions — I'd like a free quote for your services.",
    },
  },

  /** Web3Forms public access key (safe to expose). Empty falls back to mailto. */
  form: {
    web3formsKey: "f31e083c-4f90-4d95-8d35-7b71bca7c014",
  },

  social: {
    facebook: "https://www.facebook.com/profile.php?id=61596928989746",
    instagram: "https://www.instagram.com/digitech.sols",
    linkedin: "https://www.linkedin.com/company/digitech-solutions-pk",
    x: "https://x.com/digitech_sols",
    youtube: "",
    tiktok: "https://www.tiktok.com/@digitech.sols",
    pinterest: "https://www.pinterest.com/digitechsolspk/",
  },

  /** Directory profiles. Also added to Organization sameAs. */
  profiles: {
    clutch: "https://clutch.co/profile/digitech-solutions-3",
    goodfirms: "https://www.goodfirms.co/company/digitech-solutions",
  },

  founder: {
    title: "Founded by a software engineer",
    bio: "Background in QA automation and backend development — Selenium, Playwright, Postman, Python, Node.js, and SQL. We blend campaign execution with dependable engineering.",
  },

  seo: {
    defaultTitle: "Digitech Solutions | Web & AI Agency",
    defaultDescription:
      "Digitech Solutions is a web and AI agency. We design and build websites, digital products, and practical AI tools for businesses around the world.",
    keywords: [
      "digital marketing agency Lahore",
      "website development Lahore",
      "software house Lahore",
      "SEO Lahore",
      "web design Pakistan",
      "Next.js development agency",
      "hire dedicated developers",
    ],
  },
} as const;

export function whatsappUrl(message?: string): string {
  const text = encodeURIComponent(
    message ?? siteConfig.contact.whatsapp.defaultMessage,
  );
  return `https://wa.me/${siteConfig.contact.whatsapp.number}?text=${text}`;
}