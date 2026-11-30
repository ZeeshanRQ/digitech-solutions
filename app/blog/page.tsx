import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { blogPosts } from "@/lib/blog-posts";

export const metadata = buildMetadata({
  title: "Blog",
  description: "SEO and web tips for Lahore businesses from Digitech Solutions.",
  path: "/blog",
});

export default function BlogIndexPage() {
  return (
    <>
      <section className="bg-brand-900 text-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h1 className="text-3xl sm:text-4xl font-bold">Blog</h1>
          <p className="mt-3 text-brand-200">Practical notes on local SEO and websites for Lahore.</p>
        </div>
      </section>
      <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
        <ul className="space-y-8">
          {blogPosts.map((post) => (
            <li key={post.slug} className="border-b border-brand-100 pb-8">
              <time dateTime={post.publishedAt} className="text-sm text-brand-500">
                {post.publishedAt} · {post.readMinutes} min read
              </time>
              <h2 className="mt-2 text-xl font-bold text-brand-900">
                <Link href={`/blog/${post.slug}`} className="hover:text-accent-600">
                  {post.title}
                </Link>
              </h2>
              <p className="mt-2 text-brand-600">{post.excerpt}</p>
              <Link href={`/blog/${post.slug}`} className="inline-block mt-3 text-accent-600 font-semibold text-sm hover:underline">
                Read article →
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}