import { siteConfig } from "./site-config";
import { postalAddressSchema } from "./postal-address";
import { absoluteUrl } from "./site-url";
import { getSameAsSocialUrls } from "./social-same-as";
import type { BlogPost } from "./blog-posts";
import type { ServiceFAQ } from "./types";
import { defaultBlogAuthor, teamMembers } from "./team";

const ORG_ID = () => `${siteConfig.url}/#organization`;
const WEBSITE_ID = () => `${siteConfig.url}/#website`;

export function organizationJsonLd() {
  const sameAs = getSameAsSocialUrls();
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORG_ID(),
    name: siteConfig.legalName,
    alternateName: "Digitech Solutions PK",
    url: siteConfig.url,
    logo: {
      "@type": "ImageObject",
      url: absoluteUrl("/images/brand/logo.png"),
    },
    description: siteConfig.seo.defaultDescription,
    email: siteConfig.contact.email,
    telephone: siteConfig.contact.phone,
    address: postalAddressSchema(),
    areaServed: "Worldwide",
    contactPoint: {
      "@type": "ContactPoint",
      telephone: siteConfig.contact.phone,
      email: siteConfig.contact.email,
      contactType: "customer service",
      areaServed: ["PK", "Worldwide"],
    },
    ...(sameAs.length ? { sameAs } : {}),
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID(),
    url: siteConfig.url,
    name: siteConfig.name,
    description: siteConfig.seo.defaultDescription,
    inLanguage: "en-PK",
    publisher: { "@id": ORG_ID() },
  };
}

export function localBusinessJsonLd() {
  const sameAs = getSameAsSocialUrls();
  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "ProfessionalService"],
    "@id": `${siteConfig.url}/#localbusiness`,
    name: siteConfig.name,
    description: siteConfig.seo.defaultDescription,
    url: siteConfig.url,
    image: absoluteUrl("/images/og/default-og.webp"),
    email: siteConfig.contact.email,
    telephone: siteConfig.contact.phone,
    address: postalAddressSchema(),
    areaServed: [
      { "@type": "City", name: "Lahore" },
      { "@type": "Country", name: "Pakistan" },
      { "@type": "Place", name: "Worldwide" },
    ],
    ...(sameAs.length ? { sameAs } : {}),
    parentOrganization: { "@id": ORG_ID() },
  };
}

export function serviceJsonLd(name: string, description: string, url: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    provider: {
      "@type": "Organization",
      "@id": ORG_ID(),
      name: siteConfig.name,
      url: siteConfig.url,
    },
    areaServed: [
      { "@type": "Country", name: "Pakistan" },
      { "@type": "Place", name: "Worldwide" },
    ],
    url,
  };
}

export function breadcrumbJsonLd(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function articleJsonLd(post: BlogPost, imageUrl?: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.metaTitle,
    description: post.metaDescription,
    datePublished: post.publishedAt,
    dateModified: post.publishedAt,
    timeRequired: `PT${post.readMinutes}M`,
    author: {
      "@type": "Person",
      name: defaultBlogAuthor.name,
      jobTitle: defaultBlogAuthor.role,
      url: absoluteUrl("/about"),
      worksFor: {
        "@type": "Organization",
        "@id": ORG_ID(),
        name: siteConfig.legalName,
        url: siteConfig.url,
      },
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.legalName,
      url: siteConfig.url,
      logo: {
        "@type": "ImageObject",
        url: absoluteUrl("/images/brand/logo.png"),
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": absoluteUrl(`/blog/${post.slug}`),
    },
    ...(imageUrl ? { image: [imageUrl] } : {}),
    url: absoluteUrl(`/blog/${post.slug}`),
  };
}

export function buildContactPageJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: `Contact ${siteConfig.name}`,
    url: absoluteUrl("/contact"),
    mainEntity: { "@id": `${siteConfig.url}/#localbusiness` },
  };
}

/** @deprecated use buildContactPageJsonLd */
export const contactPageJsonLd = buildContactPageJsonLd;

export function teamJsonLd() {
  return teamMembers.map((member) => ({
    "@context": "https://schema.org",
    "@type": "Person",
    name: member.name,
    jobTitle: member.role,
    description: member.bio,
    url: absoluteUrl("/about"),
    worksFor: {
      "@type": "Organization",
      "@id": ORG_ID(),
      name: siteConfig.legalName,
      url: siteConfig.url,
    },
    ...(member.linkedinUrl ? { sameAs: [member.linkedinUrl] } : {}),
    ...(member.photoSrc ? { image: absoluteUrl(member.photoSrc) } : {}),
  }));
}

export function faqJsonLd(faqs: ServiceFAQ[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer,
      },
    })),
  };
}