import { buildMetadata } from "@/lib/metadata";
import { BlogHub } from "@/components/blog-hub";

export const metadata = buildMetadata({
  title: "Blog — SEO, AI & web tips",
  description:
    "Articles on SEO, web, automation, AI agents, and QA for businesses in Lahore, Pakistan, and worldwide.",
  path: "/blog",
});

export default function BlogIndexPage() {
  return <BlogHub />;
}