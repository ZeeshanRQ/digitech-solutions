"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { GlassCard } from "@/components/glass-card";
import { Reveal } from "@/components/motion/reveal";
import { SiteImage } from "@/components/ui/site-image";
import { formatBlogDate, getLatestBlogPosts } from "@/lib/blog-posts";
import { getIndustryNews } from "@/lib/industry-news";
import { IndustryNewsCard } from "@/components/industry-news-card";
import { blogCovers } from "@/lib/media";
import { uniqueNewsFallbackImagesForItems } from "@/lib/news-fallback-images";

type InsightsTab = "blog" | "news";

export function HomeInsightsSection() {
  const [tab, setTab] = useState<InsightsTab>("blog");
  const posts = getLatestBlogPosts(3);
  const industryItems = getIndustryNews(3);
  const fallbackImages = uniqueNewsFallbackImagesForItems(industryItems);

  return (
    <section id="home-insights" className="border-y border-brand-100 bg-gradient-to-b from-white to-brand-50/80">
      <div className="section-pad mx-auto max-w-6xl">
        <Reveal>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent-600">Insights</p>
              <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-brand-900 sm:text-4xl">
                Guides on marketing, web apps and automation
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Insights content">
              {(
                [
                  { id: "blog" as const, label: "Blog" },
                  { id: "news" as const, label: "Industry news" },
                ] as const
              ).map(({ id, label }) => (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={tab === id}
                  onClick={() => setTab(id)}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                    tab === id
                      ? "bg-accent-500 text-brand-950 shadow-sm"
                      : "border border-brand-200 bg-white text-brand-700 hover:border-accent-400"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        {tab === "blog" ? (
          <>
            <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {posts.map((post, i) => {
                const cover = blogCovers[post.slug];
                return (
                  <Reveal as="li" key={post.slug} delay={i * 0.05} className="h-full list-none">
                    
                      <InsightBlogCard post={post} cover={cover} />
                    
                  </Reveal>
                );
              })}
            </ul>
            <div className="mt-8 text-center">
              <Link
                href="/blog"
                className="-my-1 inline-flex items-center gap-2 py-1 text-sm font-semibold text-accent-600 hover:underline"
              >
                View all articles
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          </>
        ) : (
          <>
            <ul className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {industryItems.map((item, i) => (
                <Reveal as="li" key={item.id} delay={i * 0.05} className="list-none h-full">
                  
                    <IndustryNewsCard item={item} compact fallbackImage={fallbackImages.get(item.id)} />
                  
                </Reveal>
              ))}
            </ul>
            <div className="mt-8 text-center">
              <Link
                href="/news/"
                className="inline-flex items-center gap-2 text-sm font-semibold text-accent-600 hover:underline"
              >
                View all industry news
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          </>
        )}
      </div>
    </section>
  );
}

function InsightBlogCard({
  post,
  cover,
}: {
  post: ReturnType<typeof getLatestBlogPosts>[number];
  cover?: (typeof blogCovers)[string];
}) {
  return (
    <GlassCard
      hover={false}
      className="flex h-full flex-col overflow-hidden !bg-white/95 !p-0 transition duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-accent-500/10"
    >
      {cover ? (
        <Link href={`/blog/${post.slug}`} className="relative block aspect-[1.91/1] w-full overflow-hidden bg-brand-100">
          <SiteImage image={cover} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" />
        </Link>
      ) : null}
      <div className="flex flex-1 flex-col p-5">
        <time dateTime={post.publishedAt} className="mt-1 block text-xs text-brand-500">
          {formatBlogDate(post.publishedAt)}
        </time>
        <h3 className="font-display mt-2 text-lg font-bold text-brand-900">
          <Link href={`/blog/${post.slug}`} className="hover:text-accent-700">
            {post.title}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-2 flex-1 text-sm text-brand-600">{post.excerpt}</p>
        <Link
          href={`/blog/${post.slug}`}
          className="mt-3 -mb-1 inline-flex items-center gap-1 py-1 text-sm font-semibold text-accent-600 hover:underline"
        >
          Read more<span className="sr-only"> about {post.title}</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden />
        </Link>
      </div>
    </GlassCard>
  );
}
