import type { Metadata } from "next";
import { siteConfig } from "./site-config";
import { absoluteUrl } from "./site-url";

const DEFAULT_OG_IMAGE = "/images/og/default-og.webp";

type PageMeta = {
  title: string;
  description: string;
  path?: string;
  robots?: Metadata["robots"];
};

export function buildMetadata({ title, description, path = "", robots }: PageMeta): Metadata {
  const fullTitle =
    title === siteConfig.name ? siteConfig.seo.defaultTitle : `${title} | ${siteConfig.name}`;
  const url = absoluteUrl(path);
  const ogImageUrl = absoluteUrl(DEFAULT_OG_IMAGE);

  return {
    title: fullTitle,
    description,
    keywords: [...siteConfig.seo.keywords],
    metadataBase: new URL(siteConfig.url),
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: siteConfig.name,
      locale: "en_PK",
      type: "website",
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: `${siteConfig.name} — web and AI agency`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImageUrl],
    },
    ...(robots ? { robots } : {}),
  };
}