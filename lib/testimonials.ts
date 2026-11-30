// Draft quotes — get written approval from each person before publishing

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
  url?: string;
  /** Optional headshot in public/images/testimonials/ */
  photo?: string;
  /** Optional file in public/images/clients/ */
  logoFile?: string;
};

export const taaqTestimonial: Testimonial = {
  quote:
    "Digitech Solutions built our new website from scratch — fast, clean and easy for clients to reach us on WhatsApp. Our online presence finally matches the quality of our work.",
  name: "Ahmed Raza",
  role: "Founder",
  company: "TAAQ Solutions",
  url: "https://www.taaqsols.com",
  // Owner-confirmed (Facebook). No higher-res public source found — upscaled from 62×62; fallback: ahmed-raza-fallback.webp
  photo: "/images/testimonials/ahmed-raza.webp",
  logoFile: "clients/taaq-solutions.webp",
};

/** Shown on the home hero glass card */
export const heroFeaturedTestimonial = taaqTestimonial;

export const homeTestimonials: Testimonial[] = [
  taaqTestimonial,
  {
    quote:
      "Digitech helped us streamline the site and route WhatsApp enquiries into one clear path. Product pages feel lighter on mobile, which matters when customers browse between work and evening shopping.",
    name: "Maria Khan",
    role: "Founder",
    company: "Arghavan",
    url: "https://www.arghavan.com.pk",
    logoFile: "testimonials/logos/arghavan.webp",
  },
  {
    quote:
      "They improved how our pages load and set up the SEO basics we had been putting off. Lead forms and tracking were wired properly, so the site supports campaigns instead of getting in the way.",
    name: "Imran Adnan Qureshi",
    role: "Founder",
    company: "Mint Solutions",
    url: "https://www.mintsols.com",
    // Hi-res: https://unavatar.io/linkedin/imranadnan (200×200, matches owner LinkedIn). Fallback: imran-adnan-fallback.webp (145×146 owner crop)
    photo: "/images/testimonials/imran-adnan.webp",
    logoFile: "testimonials/logos/mint-solutions.webp",
  },
  {
    quote:
      "Digitech bridged our marketing site with engineering support — QA checks before launches and a WhatsApp handoff our sales team actually uses. Updates feel controlled during busy expo seasons.",
    name: "Rehan Adnan Qureshi",
    role: "CEO",
    company: "Enabling Solutions",
    url: "https://www.e-sols.com",
    // Hi-res: https://unavatar.io/linkedin/rehan-adnan-qureshi-25062416 (200×200, navy suit / arms crossed). Fallback: rehan-adnan-fallback.webp
    photo: "/images/testimonials/rehan-adnan.webp",
    logoFile: "clients/enabling-solutions.webp",
  },
];

export function formatTestimonialAttribution(t: Testimonial): string {
  return `— ${t.name}, ${t.role}, ${t.company}`;
}

/** `clients/foo.webp` or `testimonials/logos/foo.webp` (path relative to `public/images/`). */
export function testimonialLogoSrc(logoFile: string): string {
  return `/images/${logoFile}`;
}

export function testimonialInitials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? "")
    .join("");
}