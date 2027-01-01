import { buildMetadata } from "@/lib/metadata";
import { BlogHub } from "@/components/blog-hub";
import { JsonLd } from "@/components/json-ld";
import { blogPosts } from "@/lib/blog-posts";
import { breadcrumbJsonLd, itemListJsonLd } from "@/lib/json-ld";
import { absoluteUrl } from "@/lib/site-url";

export const metadata = buildMetadata({
  title: "Blog — SEO, AI & web tips",
  description:
    "Practical guides on SEO, websites, WhatsApp automation and AI, written by our in-house team for businesses in Pakistan and worldwide.",
  path: "/blog",
});

const sortedPosts = [...blogPosts].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

export default function BlogIndexPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", url: absoluteUrl("/") },
            { name: "Blog", url: absoluteUrl("/blog") },
          ]),
          itemListJsonLd(
            "Digitech Solutions blog articles",
            sortedPosts.map((post) => ({
              name: post.title,
              url: absoluteUrl(`/blog/${post.slug}`),
            })),
          ),
        ]}
      />
      <BlogHub />
    </>
  );
}