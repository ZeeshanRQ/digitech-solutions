import newsData from "@/data/news.json";
import type { NewsTopic } from "@/lib/news-topic";

export type IndustryNewsItem = {
  id: string;
  title: string;
  source: string;
  publishedAt: string;
  snippet: string; // empty when RSS description is HTML/link junk
  url: string;
  imageUrl?: string;
  topic?: NewsTopic;
};

export type IndustryNewsFile = {
  fetchedAt: string;
  items: IndustryNewsItem[];
};

const file = newsData as IndustryNewsFile;

const OFF_TOPIC_RE =
  /\b(hollywood|celebrity|celebrities|bored panda|hunk|mental health concerns as fans)\b/i;

export function getIndustryNews(limit?: number): IndustryNewsItem[] {
  const items = [...file.items]
    .filter((item) => !OFF_TOPIC_RE.test(item.title))
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  return limit ? items.slice(0, limit) : items;
}

export function getIndustryNewsFetchedAt(): string {
  return file.fetchedAt;
}