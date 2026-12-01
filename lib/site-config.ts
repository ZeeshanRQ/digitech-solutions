/**
 * Central contact & business config — edit values here before launch.
 */

import { getSiteUrl } from "./site-url";

/** Single public contact email for UI, mailto, and JSON-LD (future: info@digitechsolutionspk.com). */
export const publicContactEmail = "digitechsolspk@gmail.com";

export const siteConfig = {
  name: "Digitech Solutions",
  legalName: "Digitech Solutions",
  tagline: "Digital marketing & software engineering in Lahore",
  /** Display / email domain (business identity) */
  domain: "digitechsolutions.pk",
  /** Canonical public URL — set NEXT_PUBLIC_SITE_URL at build (default .com) */
  url: getSiteUrl(),

  contact: {
    phone: "+92 324 4495957",
    phoneHref: "tel:+923244495957",
    email: publicContactEmail,
    address: {
      line1: "Lahore",
      region: "Punjab",
      country: "Pakistan",
      full: "Lahore, Pakistan",
    },
    whatsapp: {
      number: "923244495957",
      display: "+92 324 4495957",
      defaultMessage:
        "Hi Digitech Solutions — I'd like a free quote for your services.",
    },
    mapEmbedUrl: "", // Paste Google Maps embed URL when ready
  },

  /** Swap to Formspree (or similar) — set action URL and remove mailto fallback */
  form: {
    provider: "mailto" as "mailto" | "formspree",
    formspreeEndpoint: "https://formspree.io/f/YOUR_FORM_ID",
  },

  social: {
    // TODO: replace with Digitech Facebook page URL
    facebook: "https://facebook.com/",
    // TODO: replace with Digitech Instagram profile
    instagram: "https://instagram.com/",
    // TODO: replace with Digitech LinkedIn company page
    linkedin: "https://linkedin.com/",
    // TODO: replace with Digitech X profile
    x: "https://x.com/",
    // TODO: replace with Digitech YouTube channel
    youtube: "https://youtube.com/",
    // TODO: replace with Digitech TikTok profile (leave "" to hide)
    tiktok: "https://tiktok.com/",
    // TODO: optional Pinterest — empty string hides the icon
    pinterest: "",
  },

  founder: {
    title: "Founded by a software engineer",
    bio: "Background in QA automation and backend development — Selenium, Playwright, Postman, Python, Node.js, and SQL. We blend campaign execution with dependable engineering.",
  },

  seo: {
    defaultTitle: "Digitech Solutions | Lahore Marketing & Web Apps",
    defaultDescription:
      "Lahore digital marketing and software studio — SEO, paid ads, fast websites, custom apps, and WhatsApp automation. Built by engineers. Free quote.",
    keywords: [
      "digital marketing agency Lahore",
      "website development Lahore",
      "software house Lahore",
      "SEO Lahore",
      "web design Pakistan",
    ],
  },
} as const;

export function whatsappUrl(message?: string): string {
  const text = encodeURIComponent(
    message ?? siteConfig.contact.whatsapp.defaultMessage,
  );
  return `https://wa.me/${siteConfig.contact.whatsapp.number}?text=${text}`;
}