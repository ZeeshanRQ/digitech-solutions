import { buildMetadata } from "@/lib/metadata";
import { BlogHub } from "@/components/blog-hub";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbJsonLd } from "@/lib/json-ld";
import { absoluteUrl } from "@/lib/site-url";

export const metadata = buildMetadata({
  title: "Blog — SEO, AI & web tips",
  description:
    "Practical guides on SEO, websites, WhatsApp automation and AI, written by our in-house team for businesses around the world.",
  path: "/blog",
});

export default function BlogIndexPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([
            { name: "Home", url: absoluteUrl("/") },
            { name: "Blog", url: absoluteUrl("/blog") },
          ])} />
      <BlogHub />
    </>
  );
}