import type { Metadata } from "next";
import { LegacyBlogRedirect } from "@/components/legacy-blog-redirect";

export const metadata: Metadata = {
  title: "Redirecting…",
  robots: { index: false, follow: true },
};

export default function LegacyCustomWebAppsRedirectPage() {
  return <LegacyBlogRedirect href="/services/full-stack-web-development/" />;
}