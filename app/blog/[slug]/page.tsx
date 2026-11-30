import Link from "next/link";
import { notFound } from "next/navigation";
import { blogPosts, getPostBySlug } from "@/lib/blog-posts";
import { buildMetadata } from "@/lib/metadata";
import { CtaButton } from "@/components/cta-button";

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  return buildMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${slug}`,
  });
}

function renderParagraph(text: string, key: number) {
  if (text.startsWith("## ")) {
    return (
      <h2 key={key} className="text-xl font-bold text-brand-900 mt-8 mb-3">
        {text.replace("## ", "")}
      </h2>
    );
  }
  return (
    <p key={key} className="text-brand-700 leading-relaxed">
      {text}
    </p>
  );
}

export default async function BlogPostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  return (
    <>
      <section className="bg-brand-50 border-b border-brand-100">
        <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
          <Link href="/blog" className="text-sm text-accent-600 font-medium hover:underline">
            ← Blog
          </Link>
          <time dateTime={post.publishedAt} className="block mt-4 text-sm text-brand-500">
            {post.publishedAt} · {post.readMinutes} min read
          </time>
          <h1 className="mt-2 text-3xl font-bold text-brand-900 tracking-tight">{post.title}</h1>
          <p className="mt-3 text-lg text-brand-600">{post.excerpt}</p>
        </div>
      </section>
      <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6 space-y-4">
        {post.body.map((block, i) => renderParagraph(block, i))}
        <div className="pt-8 border-t border-brand-100">
          <CtaButton />
        </div>
      </article>
    </>
  );
}