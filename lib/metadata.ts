import type { Metadata } from "next";
import { siteConfig } from "./site-config";

type PageMeta = {
  title: string;
  description: string;
  path?: string;
};

export function buildMetadata({ title, description, path = "" }: PageMeta): Metadata {
  const fullTitle =
    title === siteConfig.name ? siteConfig.seo.defaultTitle : `${title} | ${siteConfig.name}`;
  const url = `${siteConfig.url}${path}`;

  return {
    title: fullTitle,
    description,
    keywords: [...siteConfig.seo.keywords],
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: siteConfig.name,
      locale: "en_PK",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
  };
}