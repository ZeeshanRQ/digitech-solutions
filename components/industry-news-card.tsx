import { ExternalLink } from "lucide-react";
import type { IndustryNewsItem } from "@/lib/industry-news";
import { formatBlogDate } from "@/lib/blog-posts";
import { newsTopicFromTitle } from "@/lib/news-topic";
import { IndustryNewsCardImage } from "@/components/industry-news-card-image";

type IndustryNewsCardProps = {
  item: IndustryNewsItem;
  compact?: boolean;
  fallbackImage?: string;
};

export function IndustryNewsCard({ item, compact, fallbackImage }: IndustryNewsCardProps) {
  const hasSnippet = Boolean(item.snippet?.trim());
  const topic = item.topic ?? newsTopicFromTitle(item.title);

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-brand-100 bg-white/95 shadow-sm transition duration-300 hover:border-accent-200/80 hover:shadow-md">
      <IndustryNewsCardImage
        imageUrl={item.imageUrl}
        title={item.title}
        topic={topic}
        articleUrl={item.url}
        itemId={item.id}
        fallbackImage={fallbackImage}
      />
      <div className={`flex min-h-0 flex-1 flex-col ${compact ? "p-4" : "p-5 sm:p-6"}`}>
        <time dateTime={item.publishedAt} className="text-xs font-medium text-brand-500">
          {formatBlogDate(item.publishedAt)} ·{" "}
          <span className="text-brand-600">
            {item.source}
            {!hasSnippet ? " · headline via RSS" : ""}
          </span>
        </time>
        <h3 className={`font-display font-bold text-brand-900 ${compact ? "mt-2 text-base" : "mt-2 text-lg"}`}>
          <a
            href={item.url}
            target="_blank"
            rel="nofollow noopener noreferrer"
            className="inline-flex items-start gap-2 hover:text-accent-700"
          >
            <span className="line-clamp-3">{item.title}</span>
            <ExternalLink className="mt-1 h-4 w-4 shrink-0 text-accent-600" aria-hidden />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </h3>
        <div className="mt-2 flex-1">
          {hasSnippet ? (
            <p className={`leading-relaxed text-brand-600 ${compact ? "line-clamp-2 text-xs" : "line-clamp-3 text-sm"}`}>
              {item.snippet}
            </p>
          ) : (
            <p className={`text-brand-500 ${compact ? "text-xs" : "text-sm"}`}>Read the full story on {item.source}.</p>
          )}
        </div>
      </div>
    </article>
  );
}
