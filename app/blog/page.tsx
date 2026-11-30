import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { blogPosts } from "@/lib/blog-posts";
import { blogCovers } from "@/lib/media";
import { SiteImage } from "@/components/ui/site-image";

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
          <h1 className="font-display text-3xl font-bold sm:text-4xl">Blog</h1>
          <p className="mt-3 text-brand-200">Practical notes on local SEO and websites for Lahore.</p>
        </div>
      </section>
      <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
        <ul className="space-y-10">
          {blogPosts.map((post) => {
            const cover = blogCovers[post.slug];
            return (
              <li key={post.slug} className="overflow-hidden rounded-2xl border border-brand-100 bg-white shadow-sm">
                {cover && (
                  <Link href={`/blog/${post.slug}`} className="block relative aspect-[1.91/1] w-full overflow-hidden">
                    <SiteImage image={cover} fill sizes="(max-width: 768px) 100vw, 672px" className="transition-transform duration-500 hover:scale-[1.02]" />
                  </Link>
                )}
                <div className="p-6 sm:p-8">
                  <span className="inline-block rounded-full bg-accent-500/10 px-2.5 py-0.5 text-xs font-semibold text-accent-700">
                    {post.category}
                  </span>
                  <time dateTime={post.publishedAt} className="mt-2 block text-sm text-brand-500">
                    {post.publishedAt} · {post.readMinutes} min read
                  </time>
                  <h2 className="font-display mt-2 text-xl font-bold text-brand-900">
                    <Link href={`/blog/${post.slug}`} className="hover:text-accent-600">
                      {post.title}
                    </Link>
                  </h2>
                  <p className="mt-2 text-brand-600">{post.excerpt}</p>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-block mt-3 text-sm font-semibold text-accent-600 hover:underline"
                  >
                    Read article →
                  </Link>
                </div>
              </li>
            );
          })}
        </ul>
      </section>
    </>
  );
}