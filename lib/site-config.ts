/**
 * Central contact & business config — edit values here before launch.
 */

export const siteConfig = {
  name: "Digitech Solutions",
  legalName: "Digitech Solutions",
  tagline: "Digital marketing & software engineering in Lahore",
  domain: "digitechsolutions.pk",
  url: "https://digitechsolutions.pk",

  contact: {
    phone: "+92 3XX XXXXXXX",
    phoneHref: "tel:+923XXXXXXXXX",
    email: "info@digitechsolutions.pk",
    address: {
      line1: "Lahore",
      region: "Punjab",
      country: "Pakistan",
      full: "Lahore, Pakistan",
    },
    whatsapp: {
      number: "923XXXXXXXXX",
      display: "+92 3XX XXXXXXX",
      defaultMessage:
        "Hi Digitech Solutions — I'd like a free quote for your services.",
    },
    mapEmbedUrl: "", // Paste Google Maps embed URL when ready
  },

  /** Swap to Formspree (or similar) — set action URL and remove mailto fallback */
  form: {
    provider: "mailto" as "mailto" | "formspree",
    formspreeEndpoint: "https://formspree.io/f/YOUR_FORM_ID",
    contactEmail: "info@digitechsolutions.pk",
  },

  social: {
    facebook: "",
    instagram: "",
    linkedin: "",
  },

  founder: {
    title: "Founded by a software engineer",
    bio: "Background in QA automation and backend development — Selenium, Playwright, Postman, Python, Node.js, and SQL. We blend campaign execution with dependable engineering.",
  },

  seo: {
    defaultTitle: "Digitech Solutions | Digital Marketing & Software House Lahore",
    defaultDescription:
      "Lahore-based digital marketing agency and software house: SEO, paid ads, web design, custom apps, QA automation, and WhatsApp AI. Get a free quote.",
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