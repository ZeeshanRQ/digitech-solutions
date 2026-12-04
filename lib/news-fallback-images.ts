import { newsTopicFromTitle, type NewsTopic } from "@/lib/news-topic";

function hashString(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/** License-free Pexels assets — see scripts/seed-news-fallback-images.mjs */
export const NEWS_FALLBACK_BY_TOPIC: Record<NewsTopic, string[]> = {
  seo: [
    "/images/news-fallback/seo-1.webp",
    "/images/news-fallback/seo-2.webp",
    "/images/news-fallback/seo-3.webp",
    "/images/news-fallback/seo-4.webp",
    "/images/news-fallback/seo-5.webp",
  ],
  social: [
    "/images/news-fallback/social-1.webp",
    "/images/news-fallback/social-2.webp",
    "/images/news-fallback/social-3.webp",
    "/images/news-fallback/social-4.webp",
    "/images/news-fallback/social-5.webp",
  ],
  google: [
    "/images/news-fallback/google-1.webp",
    "/images/news-fallback/google-2.webp",
    "/images/news-fallback/google-3.webp",
    "/images/news-fallback/google-4.webp",
    "/images/news-fallback/google-5.webp",
  ],
  ai: [
    "/images/news-fallback/ai-1.webp",
    "/images/news-fallback/ai-2.webp",
    "/images/news-fallback/ai-3.webp",
    "/images/news-fallback/ai-4.webp",
    "/images/news-fallback/ai-5.webp",
  ],
  web: [
    "/images/news-fallback/web-1.webp",
    "/images/news-fallback/web-2.webp",
    "/images/news-fallback/web-3.webp",
    "/images/news-fallback/web-4.webp",
    "/images/news-fallback/web-5.webp",
  ],
  marketing: [
    "/images/news-fallback/marketing-1.webp",
    "/images/news-fallback/marketing-2.webp",
    "/images/news-fallback/marketing-3.webp",
    "/images/news-fallback/marketing-4.webp",
    "/images/news-fallback/marketing-5.webp",
  ],
};

const ALL_NEWS_FALLBACKS = Object.values(NEWS_FALLBACK_BY_TOPIC).flat();

type NewsFallbackItem = {
  id: string;
  title: string;
  url: string;
  topic?: NewsTopic;
};

const TOPIC_LABEL: Record<NewsTopic, string> = {
  seo: "SEO",
  social: "Social",
  google: "Google",
  ai: "AI",
  web: "Web",
  marketing: "Marketing",
};

export function newsFallbackTopicLabel(topic: NewsTopic): string {
  return TOPIC_LABEL[topic] ?? "News";
}

export function newsFallbackImageForItem(articleUrl: string, topic: NewsTopic): string {
  const pool = NEWS_FALLBACK_BY_TOPIC[topic] ?? NEWS_FALLBACK_BY_TOPIC.marketing;
  const idx = hashString(articleUrl) % pool.length;
  return pool[idx]!;
}

/** Assigns each card a different fallback on the same page whenever the pool allows it. */
export function uniqueNewsFallbackImagesForItems(items: NewsFallbackItem[]): Map<string, string> {
  const assigned = new Map<string, string>();
  const used = new Set<string>();

  for (const item of items) {
    const topic = item.topic ?? newsTopicFromTitle(item.title);
    const preferred = NEWS_FALLBACK_BY_TOPIC[topic] ?? NEWS_FALLBACK_BY_TOPIC.marketing;
    const start = hashString(item.url) % preferred.length;
    let image = Array.from({ length: preferred.length }, (_, offset) => preferred[(start + offset) % preferred.length]!)
      .find((candidate) => !used.has(candidate));

    image ??= ALL_NEWS_FALLBACKS.find((candidate) => !used.has(candidate));
    image ??= ALL_NEWS_FALLBACKS[hashString(`${item.id}:${item.url}`) % ALL_NEWS_FALLBACKS.length]!;

    used.add(image);
    assigned.set(item.id, image);
  }

  return assigned;
}
