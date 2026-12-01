export type NewsTopic = "seo" | "social" | "google" | "ai" | "web" | "marketing";

export function newsTopicFromTitle(title: string): NewsTopic {
  const t = title.toLowerCase();
  if (/\b(seo|serp|search engine|local seo|link building)\b/.test(t)) return "seo";
  if (/\b(social media|instagram|facebook|tiktok|linkedin)\b/.test(t)) return "social";
  if (/\b(google search|google ads|google discover|core update|algorithm)\b/.test(t)) return "google";
  if (/\b(\bai\b|chatgpt|automation|agent)\b/.test(t)) return "ai";
  if (/\b(web dev|website|wordpress|e-?commerce|saas|cms)\b/.test(t)) return "web";
  return "marketing";
}