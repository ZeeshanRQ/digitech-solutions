"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { blogPosts, formatBlogDate, type BlogPost } from "@/lib/blog-posts";
import { blogCovers } from "@/lib/media";
import { blogFilterCategories, postMatchesCategory, postMatchesTag, type BlogFilterCategory } from "@/lib/blog-utils";
import { SiteImage } from "@/components/ui/site-image";
import { Reveal } from "@/components/motion/reveal";
import { CtaButton } from "@/components/cta-button";
import { PageHeroLight } from "@/components/page-hero-light";
import { sectionPhotos } from "@/lib/media";
import { IndustryNewsBlock } from "@/components/industry-news-block";

export function BlogHub() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<BlogFilterCategory>("All");
  const [aiAgentsOnly, setAiAgentsOnly] = useState(false);

  const sorted = useMemo(
    () => [...blogPosts].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)),
    [],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return sorted.filter((post) => {
      if (!postMatchesCategory(post, category)) return false;
      if (aiAgentsOnly && !postMatchesTag(post, "AI Agents")) return false;
      if (!q) return true;
      return (
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q) ||
        post.tags?.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [sorted, query, category, aiAgentsOnly]);

  const featured = sorted[0];

  return (
    <>
      <PageHeroLight
        eyebrow="Insights"
        title="Blog"
        paragraphs={[
          "Practical guides on SEO, web, automation, AI, and QA for businesses around the world.",
          "Search articles or filter by topic — including AI and agentic automation.",
        ]}
        image={sectionPhotos.blogHero}
      />

      <section className="border-b border-brand-100 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
          <label className="relative block">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-brand-400" aria-hidden />
            <input
              type="search"
              placeholder="Search articles…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full rounded-2xl border border-brand-200 bg-brand-50/50 py-3 pl-12 pr-4 text-sm text-brand-900 placeholder:text-brand-400 focus:border-accent-400 focus:outline-none focus:ring-2 focus:ring-accent-500/20"
            />
          </label>
          <div className="mt-4 flex flex-wrap gap-2">
            {blogFilterCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                  category === cat ? "bg-brand-900 text-white" : "border border-brand-200 bg-white text-brand-700 hover:border-accent-300"
                }`}
              >
                {cat}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setAiAgentsOnly((v) => !v)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                aiAgentsOnly ? "bg-accent-500 text-brand-950" : "border border-accent-200 bg-accent-50 text-accent-800"
              }`}
            >
              AI Agents
            </button>
          </div>
        </div>
      </section>

      {featured && !query && category === "All" && !aiAgentsOnly ? (
        <section className="section-pad mx-auto max-w-6xl">
          <Reveal>
            <p className="text-xs font-bold uppercase tracking-widest text-accent-600">Featured</p>
            <FeaturedPost post={featured} />
          </Reveal>
        </section>
      ) : null}

      <section className="border-t border-brand-100 bg-gradient-to-b from-brand-50 to-white">
        <div className="section-pad mx-auto max-w-6xl">
          <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {filtered
              .filter((post) => !(featured && !query && category === "All" && !aiAgentsOnly && post.slug === featured.slug))
              .map((post, i) => (
              <Reveal as="li" key={post.slug} delay={i * 0.03}>
                
                  <PostCard post={post} />
                
              </Reveal>
            ))}
          </ul>
          {filtered.length === 0 ? (
            <p className="py-12 text-center text-brand-600">No articles match your filters.</p>
          ) : null}
        </div>
      </section>

      <section className="border-y border-accent-200/25 bg-gradient-to-b from-[#eaf8fa] to-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 text-center">
          <h2 className="font-display text-2xl font-bold text-brand-900">Get updates on WhatsApp</h2>
          <p className="mx-auto mt-2 max-w-lg text-sm text-brand-600">
            New articles and service notes — reply anytime for a custom quote.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <CtaButton variant="whatsapp" />
            <CtaButton variant="secondary" href="/contact">
              Contact form
            </CtaButton>
          </div>
        </div>
      </section>

      <section className="border-t border-brand-100 bg-gradient-to-b from-brand-50/80 to-white">
        <div className="section-pad mx-auto max-w-6xl">
          <IndustryNewsBlock limit={6} />
        </div>
      </section>
    </>
  );
}

function FeaturedPost({ post }: { post: BlogPost }) {
  const cover = blogCovers[post.slug];
  return (
    <article className="mt-6 overflow-hidden rounded-3xl border border-brand-100 bg-white shadow-lg lg:grid lg:grid-cols-2">
      {cover ? (
        <Link href={`/blog/${post.slug}`} className="relative block min-h-[220px] lg:min-h-full">
          <SiteImage image={cover} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
        </Link>
      ) : null}
      <div className="flex flex-col justify-center p-8 sm:p-10">
        <PostMeta post={post} />
        <h2 className="font-display mt-3 text-2xl font-bold text-brand-900 sm:text-3xl">
          <Link href={`/blog/${post.slug}`} className="hover:text-accent-700">
            {post.title}
          </Link>
        </h2>
        <p className="mt-3 text-brand-600">{post.excerpt}</p>
        <Link href={`/blog/${post.slug}`} className="mt-4 -mb-1 inline-flex py-1 text-sm font-bold text-accent-600 hover:underline">
          Read article<span className="sr-only"> about {post.title}</span>{" "}→
        </Link>
      </div>
    </article>
  );
}

function PostCard({ post }: { post: BlogPost }) {
  const cover = blogCovers[post.slug];
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-brand-100 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      {cover ? (
        <Link href={`/blog/${post.slug}`} className="relative block aspect-[16/10] w-full overflow-hidden">
          <SiteImage image={cover} fill sizes="(max-width: 768px) 100vw, 360px" className="object-cover transition duration-500 hover:scale-[1.02]" />
        </Link>
      ) : (
        <div className="aspect-[16/10] bg-brand-100" />
      )}
      <div className="flex flex-1 flex-col p-5">
        <PostMeta post={post} />
        <h3 className="font-display mt-2 text-lg font-bold text-brand-900">
          <Link href={`/blog/${post.slug}`} className="hover:text-accent-700">
            {post.title}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-3 flex-1 text-sm text-brand-600">{post.excerpt}</p>
        <Link href={`/blog/${post.slug}`} className="mt-3 -mb-1 inline-block py-1 text-sm font-semibold text-accent-600 hover:underline">
          Read more<span className="sr-only"> about {post.title}</span>{" "}→
        </Link>
      </div>
    </article>
  );
}

function PostMeta({ post }: { post: BlogPost }) {
  return (
    <div className="flex flex-wrap items-center gap-2 text-xs">
      {post.tags?.includes("AI Agents") ? (
        <span className="rounded-full border border-brand-200 px-2 py-0.5 font-medium text-brand-600">AI Agents</span>
      ) : null}
      <time dateTime={post.publishedAt} className="text-brand-500">
        {formatBlogDate(post.publishedAt)} · {post.readMinutes} min
      </time>
    </div>
  );
}