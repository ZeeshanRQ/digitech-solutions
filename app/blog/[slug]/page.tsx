import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { blogPosts, getPostBySlug, type BlogPost } from "@/lib/blog-posts";
import { articleJsonLd } from "@/lib/json-ld";
import { buildMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site-config";
import { CtaButton } from "@/components/cta-button";
import { blogCovers, type SiteImage } from "@/lib/media";
import { SiteImage as SiteImageComponent } from "@/components/ui/site-image";

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  return buildMetadata({
    title: post.metaTitle,
    description: post.metaDescription,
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
  const cover = blogCovers[slug];
  const imageUrl = cover ? `${siteConfig.url}${cover.src}` : undefined;

  return (
    <>
      <JsonLd data={articleJsonLd(post, imageUrl)} />
      {cover && <BlogCoverHero cover={cover} />}
      <section className="border-b border-brand-100 bg-brand-50">
        <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
          <Link href="/blog" className="text-sm font-medium text-accent-600 hover:underline">
            ← Blog
          </Link>
          <ArticleMeta post={post} />
        </div>
      </section>
      <article className="mx-auto max-w-3xl space-y-4 px-4 py-10 sm:px-6">
        {post.body.map((block, i) => renderParagraph(block, i))}
        <div className="border-t border-brand-100 pt-8">
          <CtaButton />
        </div>
      </article>
    </>
  );
}

function BlogCoverHero({ cover }: { cover: SiteImage }) {
  return (
    <div className="relative aspect-[1.91/1] max-h-[22rem] w-full overflow-hidden bg-brand-950">
      <SiteImageComponent image={cover} priority fill sizes="100vw" className="object-cover opacity-90" />
      <div className="absolute inset-0 bg-gradient-to-t from-brand-950/70 to-transparent" aria-hidden />
    </div>
  );
}

function ArticleMeta({ post }: { post: BlogPost }) {
  return (
    <>
      <span className="mt-4 inline-block rounded-full bg-accent-500/10 px-2.5 py-0.5 text-xs font-semibold text-accent-700">
        {post.category}
      </span>
      <time dateTime={post.publishedAt} className="mt-3 block text-sm text-brand-500">
        {post.publishedAt} · {post.readMinutes} min read
      </time>
      <h1 className="font-display mt-2 text-3xl font-bold tracking-tight text-brand-900">{post.title}</h1>
      <p className="mt-3 text-lg text-brand-600">{post.excerpt}</p>
    </>
  );
}