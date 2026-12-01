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

export function getIndustryNews(limit?: number): IndustryNewsItem[] {
  const items = [...file.items].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  return limit ? items.slice(0, limit) : items;
}

export function getIndustryNewsFetchedAt(): string {
  return file.fetchedAt;
}