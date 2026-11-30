import {
  localSeoBody,
  websiteCostPakistanBody,
  websiteEssentialsBody,
  whatsappAutomationBody,
} from "./blog-article-bodies";

export type BlogPost = {
  slug: string;
  title: string;
  /** SEO title — defaults to title when omitted */
  metaTitle: string;
  metaDescription: string;
  excerpt: string;
  category: string;
  publishedAt: string;
  readMinutes: number;
  body: string[];
};

function estimateReadMinutes(body: string[]): number {
  const words = body.join(" ").split(/\s+/).filter(Boolean).length;
  return Math.max(5, Math.round(words / 200));
}

export const blogPosts: BlogPost[] = [
  {
    slug: "whatsapp-automation-lahore-businesses",
    title: "WhatsApp Automation for Lahore Businesses: Start With Routing, Not Spam",
    metaTitle: "WhatsApp Automation in Lahore (2026) — Practical Guide for SMBs",
    metaDescription:
      "How Lahore businesses can use WhatsApp routing, FAQs, and light automation without hurting trust—plus when to involve APIs and engineering.",
    excerpt:
      "Unify your WhatsApp line, set business hours, and automate FAQs before broadcasts—patterns we see work for Lahore SMBs.",
    category: "Automation",
    publishedAt: "2025-11-30",
    readMinutes: estimateReadMinutes(whatsappAutomationBody),
    body: whatsappAutomationBody,
  },
  {
    slug: "website-cost-pakistan-2026",
    title: "How Much Does a Website Cost in Pakistan in 2026?",
    metaTitle: "Website Cost in Pakistan (2026) — PKR Planning Bands for Lahore",
    metaDescription:
      "Honest PKR ranges for marketing sites, e‑commerce, and custom builds in Pakistan—what drives price and how to scope a quote without fake stats.",
    excerpt:
      "Brochure sites, stores, and custom portals sit in different PKR bands. Here is how to budget and what to include in a written scope.",
    category: "Web development",
    publishedAt: "2025-11-28",
    readMinutes: estimateReadMinutes(websiteCostPakistanBody),
    body: websiteCostPakistanBody,
  },
  {
    slug: "website-essentials-lahore-2025",
    title: "Website Essentials for Lahore Companies in 2025",
    metaTitle: "Lahore Website Essentials — Speed, WhatsApp, and Trust",
    metaDescription:
      "What Lahore buyers expect from a vendor website: fast mobile pages, WhatsApp CTAs, clear services, and proof—without fake metrics.",
    excerpt:
      "What buyers expect from a Lahore vendor site: speed, WhatsApp, trust signals, and clarity on services.",
    category: "Web design",
    publishedAt: "2025-11-22",
    readMinutes: estimateReadMinutes(websiteEssentialsBody),
    body: websiteEssentialsBody,
  },
  {
    slug: "local-seo-lahore-businesses",
    title: "Local SEO for Lahore Businesses: What Actually Moves the Needle",
    metaTitle: "Local SEO Lahore — GBP, Citations & Mobile Tips",
    metaDescription:
      "Practical local SEO for Lahore SMBs: Google Business Profile, neighbourhood pages, citations, reviews, and WhatsApp tracking.",
    excerpt:
      "Google Business Profile, neighbourhood keywords, and fast pages — a practical local SEO checklist for Lahore SMBs.",
    category: "SEO",
    publishedAt: "2025-11-15",
    readMinutes: estimateReadMinutes(localSeoBody),
    body: localSeoBody,
  },
];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}

export function getLatestBlogPosts(limit = 3): BlogPost[] {
  return [...blogPosts].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)).slice(0, limit);
}

export function formatBlogDate(iso: string): string {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(iso));
}