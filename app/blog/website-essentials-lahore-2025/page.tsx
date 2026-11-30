import type { Metadata } from "next";
import { LegacyBlogRedirect } from "@/components/legacy-blog-redirect";

export const metadata: Metadata = {
  title: "Redirecting…",
  robots: { index: false, follow: true },
};

export default function WebsiteEssentialsLegacySlug() {
  return (
    <LegacyBlogRedirect href="/blog/website-essentials-lahore-2026/" />
  );
}