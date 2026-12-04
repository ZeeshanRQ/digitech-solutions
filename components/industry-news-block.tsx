import Link from "next/link";
import { ArrowRight, Newspaper } from "lucide-react";
import { IndustryNewsCard } from "@/components/industry-news-card";
import { Reveal } from "@/components/motion/reveal";
import { getIndustryNews, getIndustryNewsFetchedAt } from "@/lib/industry-news";
import { formatBlogDate } from "@/lib/blog-posts";
import { uniqueNewsFallbackImagesForItems } from "@/lib/news-fallback-images";

type IndustryNewsBlockProps = {
  limit?: number;
  showHeading?: boolean;
  className?: string;
};

export function IndustryNewsBlock({ limit = 6, showHeading = true, className = "" }: IndustryNewsBlockProps) {
  const items = getIndustryNews(limit);
  const fetchedAt = getIndustryNewsFetchedAt();
  const fallbackImages = uniqueNewsFallbackImagesForItems(items);

  if (!items.length) return null;

  return (
    <section className={`${className}`} aria-labelledby={showHeading ? "industry-news-heading" : undefined}>
      {showHeading ? (
        <Reveal>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-accent-600">
                <Newspaper className="h-4 w-4" aria-hidden />
                Industry news
              </p>
              <h2 id="industry-news-heading" className="font-display mt-2 text-2xl font-bold text-brand-900 sm:text-3xl">
                Latest industry news
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-brand-600">
                Headlines on SEO, ads, social, web and AI — refreshed when the site rebuilds (
                {formatBlogDate(fetchedAt.slice(0, 10))}).
              </p>
            </div>
            <Link
              href="/news/"
              className="-my-1 inline-flex items-center gap-2 py-1 text-sm font-semibold text-accent-600 hover:underline"
            >
              View all
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </Reveal>
      ) : null}
      <ul className={`grid gap-4 sm:grid-cols-2 lg:grid-cols-3 ${showHeading ? "mt-8" : "mt-0"}`}>
        {items.map((item, i) => (
          <Reveal as="li" key={item.id} delay={i * 0.03} className="h-full list-none">
            
              <IndustryNewsCard item={item} compact fallbackImage={fallbackImages.get(item.id)} />
            
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
