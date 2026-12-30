import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { blogPosts, formatBlogDate, getPostBySlug } from "@/lib/blog-posts";
import { articleJsonLd, breadcrumbJsonLd, faqJsonLd } from "@/lib/json-ld";
import { buildMetadata } from "@/lib/metadata";
import { BreadcrumbsNav } from "@/components/breadcrumbs-nav";
import { getServiceBySlug } from "@/lib/services";
import { relatedServicesByBlogSlug } from "@/lib/blog-related-services";
import { generatedRelatedServices } from "@/lib/blog-generated";
import { siteConfig } from "@/lib/site-config";
import { absoluteUrl } from "@/lib/site-url";
import { CtaButton } from "@/components/cta-button";
import { blogCovers } from "@/lib/media";
import { SiteImage } from "@/components/ui/site-image";
import { BlogArticleBody } from "@/components/blog-article-body";
import { FaqSection } from "@/components/faq-section";
import { getRelatedPosts } from "@/lib/blog-utils";
import { defaultBlogAuthor } from "@/lib/team";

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

export default async function BlogPostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();
  const cover = blogCovers[slug];
  const imageUrl = cover ? absoluteUrl(cover.src) : undefined;
  const related = getRelatedPosts(post);
  const relatedServices = (relatedServicesByBlogSlug[slug] ?? generatedRelatedServices[slug] ?? [])
    .map((s) => getServiceBySlug(s))
    .filter((s): s is NonNullable<typeof s> => Boolean(s))
    .slice(0, 2);

  return (
    <>
      <JsonLd
        data={[
          articleJsonLd(post, imageUrl),
          breadcrumbJsonLd([
            { name: "Home", url: absoluteUrl("/") },
            { name: "Blog", url: absoluteUrl("/blog") },
            { name: post.title, url: absoluteUrl(`/blog/${slug}`) },
          ]),
          ...(post.faqs?.length ? [faqJsonLd(post.faqs)] : []),
        ]}
      />
      {cover ? (
        <div className="relative aspect-[1.91/1] max-h-[22rem] w-full overflow-hidden bg-brand-950">
          <SiteImage image={cover} priority fill sizes="100vw" className="object-cover opacity-95" />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-950/60 to-transparent" aria-hidden />
        </div>
      ) : null}

      <section className="border-b border-brand-100 bg-white">
        <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
          <BreadcrumbsNav
            items={[
              { label: "Home", href: "/" },
              { label: "Blog", href: "/blog" },
              { label: post.title },
            ]}
          />
          <div className="mt-4 flex flex-wrap gap-2 text-xs">
            <span className="rounded-full bg-accent-500/10 px-2.5 py-0.5 font-semibold text-accent-700">{post.category}</span>
            {post.tags?.map((t) => (
              <span key={t} className="rounded-full border border-brand-200 px-2 py-0.5 font-medium text-brand-600">
                {t}
              </span>
            ))}
          </div>
          <p className="mt-3 text-sm text-brand-500">
            By{" "}
            <Link href="/about/" className="font-semibold text-brand-700 hover:text-accent-700">
              {defaultBlogAuthor.name}
            </Link>
            {" · "}
            <time dateTime={post.publishedAt}>{formatBlogDate(post.publishedAt)}</time>
          </p>
          <h1 className="font-display mt-3 text-3xl font-bold tracking-tight text-brand-900 sm:text-4xl">{post.title}</h1>
          <p className="mt-3 text-lg text-brand-600">{post.excerpt}</p>
        </div>
      </section>

      <BlogArticleBody post={post} />

      <section className="border-y border-brand-100 bg-brand-50">
        <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
          <div className="rounded-2xl border border-brand-100 bg-white p-6 shadow-sm">
            <p className="text-xs font-bold uppercase tracking-widest text-accent-600">Author</p>
            <p className="font-display mt-2 text-lg font-bold text-brand-900">{defaultBlogAuthor.name}</p>
            <p className="mt-1 text-sm font-semibold text-accent-700">{defaultBlogAuthor.role}</p>
            <p className="mt-2 text-sm text-brand-600">
              {defaultBlogAuthor.bio} Articles are reviewed before we publish.
            </p>
          </div>
        </div>
      </section>

      {relatedServices.length ? (
        <section className="section-pad mx-auto max-w-6xl border-t border-brand-100 bg-brand-50/50">
          <h2 className="font-display text-xl font-bold text-brand-900">Related services</h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {relatedServices.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/services/${s.slug}/`}
                  className="block rounded-2xl border border-brand-100 bg-white p-5 text-sm font-semibold text-brand-800 shadow-sm transition hover:border-accent-300"
                >
                  {s.title}
                  <span className="mt-2 block text-xs font-normal text-brand-500 line-clamp-2">{s.shortDescription}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {related.length ? (
        <section className="section-pad mx-auto max-w-6xl">
          <h2 className="font-display text-xl font-bold text-brand-900">Related articles</h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-3">
            {related.map((r) => (
              <li key={r.slug}>
                <Link
                  href={`/blog/${r.slug}`}
                  className="block rounded-2xl border border-brand-100 bg-white p-5 text-sm font-semibold text-brand-800 shadow-sm transition hover:border-accent-300"
                >
                  {r.title}
                  <span className="mt-2 block text-xs font-normal text-brand-500">{r.excerpt}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {post.faqs?.length ? (
        <section className="border-t border-brand-100 bg-white">
          <FaqSection subject={post.title.toLowerCase()} items={post.faqs} id="blog-post-faq" />
        </section>
      ) : null}

      <section className="border-t border-brand-100 bg-brand-50 py-12">
        <div className="mx-auto flex max-w-3xl flex-wrap justify-center gap-3 px-4">
          <CtaButton variant="whatsapp" />
          <CtaButton href="/contact">Get a quote</CtaButton>
        </div>
      </section>
    </>
  );
}