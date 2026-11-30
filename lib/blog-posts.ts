export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  publishedAt: string;
  readMinutes: number;
  body: string[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "local-seo-lahore-businesses",
    title: "Local SEO for Lahore Businesses: What Actually Moves the Needle",
    excerpt:
      "Google Business Profile, neighbourhood keywords, and fast pages — a practical local SEO checklist for Lahore SMBs.",
    publishedAt: "2025-11-15",
    readMinutes: 7,
    body: [
      "If you serve customers in Lahore, local SEO is how you show up when people search “near me” or add neighbourhood names to their queries. National tactics alone won’t cut it.",
      "## Claim and complete Google Business Profile",
      "Use your real Lahore address or service area, add categories that match what you sell, and upload photos that look like your actual business — not stock imagery.",
      "## Build location-aware pages",
      "Service pages should mention areas you cover (DHA, Gulberg, Johar Town, etc.) only where it’s truthful. One strong city page plus service pages beats ten thin doorway pages.",
      "## Get consistent citations",
      "Match your business name, phone, and address everywhere — directories, Facebook, and your website footer. Inconsistent NAP data confuses Google.",
      "## Speed and mobile experience",
      "Most Lahore searches happen on mobile data. Compress images, avoid heavy WordPress plugins, and test on a mid-range Android phone.",
      "## Reviews (real ones)",
      "Ask satisfied customers for Google reviews after delivery. Never buy fake reviews — penalties aren’t worth it.",
      "## Measure",
      "Track calls, WhatsApp taps, and form fills — not just rankings. Digitech Solutions sets up this tracking on every site we ship.",
    ],
  },
  {
    slug: "website-essentials-lahore-2025",
    title: "Website Essentials for Lahore Companies in 2025",
    excerpt:
      "What buyers expect from a Lahore vendor site: speed, WhatsApp, trust signals, and clarity on services.",
    publishedAt: "2025-11-22",
    readMinutes: 6,
    body: [
      "Your website is often the second impression after a referral or ad. For Lahore B2B and local services, a few essentials separate credible vendors from template clutter.",
      "## WhatsApp-first contact",
      "Prominent WhatsApp buttons outperform generic contact forms for many local buyers. Keep message prefills short and professional.",
      "## Service clarity above the fold",
      "Visitors should understand what you sell in five seconds. A hero line, three service pillars, and proof (case study or client logos when you have permission) work better than carousels.",
      "## Performance",
      "Aim for Lighthouse 90+ on mobile. Static or edge-hosted sites beat bloated themes for both SEO and conversion.",
      "## Trust without fiction",
      "Use real projects, real team photos, and labelled testimonials. Placeholder stats erode trust — we mark placeholders clearly until you approve real copy.",
      "## Engineering when you outgrow templates",
      "Portals, automation, and integrations belong in a proper stack. That’s where a software-minded agency earns its keep alongside marketing.",
      "Need a rebuild? Message us on WhatsApp for a free scope review.",
    ],
  },
];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}