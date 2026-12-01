import { buildMetadata } from "@/lib/metadata";
import { BlogHub } from "@/components/blog-hub";

export const metadata = buildMetadata({
  title: "Blog — SEO, AI & web tips",
  description:
    "Guides on SEO, websites, WhatsApp automation, and AI for Lahore businesses and teams serving clients in Pakistan and abroad — written by our in-house team.",
  path: "/blog",
});

export default function BlogIndexPage() {
  return <BlogHub />;
}