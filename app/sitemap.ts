import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";
import { absoluteUrl } from "@/lib/site-url";
import { services } from "@/lib/services";
import { caseStudies } from "@/lib/case-studies";
import { blogPosts } from "@/lib/blog-posts";
import { getIndustryNewsFetchedAt } from "@/lib/industry-news";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUpdated = new Date("2027-01-01");
  const staticRoutes = [
    "",
    "/services",
    "/portfolio",
    "/uk",
    "/partnerships",
    "/how-we-work",
    "/about",
    "/blog",
    "/contact",
  ].map((path) => ({
    url: absoluteUrl(path),
    lastModified: siteUpdated,
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.8,
  }));

  const serviceRoutes = services.map((s) => ({
    url: absoluteUrl(`/services/${s.slug}`),
    lastModified: siteUpdated,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const portfolioRoutes = caseStudies.map((c) => ({
    url: absoluteUrl(`/portfolio/${c.slug}`),
    lastModified: siteUpdated,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const blogRoutes = blogPosts.map((p) => ({
    url: absoluteUrl(`/blog/${p.slug}`),
    lastModified: new Date(p.publishedAt < "2027-01-01" ? "2027-01-01" : p.publishedAt),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const newsFetchedAt = new Date(getIndustryNewsFetchedAt());
  const newsUpdated =
    Number.isNaN(newsFetchedAt.getTime()) || newsFetchedAt < siteUpdated ? siteUpdated : newsFetchedAt;
  const newsRoute = {
    url: absoluteUrl("/news"),
    lastModified: newsUpdated,
    changeFrequency: "daily" as const,
    priority: 0.6,
  };

  return [...staticRoutes, newsRoute, ...serviceRoutes, ...portfolioRoutes, ...blogRoutes];
}