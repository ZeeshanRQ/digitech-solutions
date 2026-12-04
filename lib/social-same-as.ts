import { siteConfig } from "./site-config";

/** Bare platform roots — not real business profiles. */
export const SOCIAL_PLACEHOLDER_URLS = [
  "https://facebook.com/",
  "https://www.facebook.com/",
  "https://instagram.com/",
  "https://www.instagram.com/",
  "https://linkedin.com/",
  "https://www.linkedin.com/",
  "https://x.com/",
  "https://www.x.com/",
  "https://twitter.com/",
  "https://www.twitter.com/",
  "https://youtube.com/",
  "https://www.youtube.com/",
  "https://tiktok.com/",
  "https://www.tiktok.com/",
  "https://pinterest.com/",
  "https://www.pinterest.com/",
] as const;

export function isPlaceholderSocialUrl(url: string): boolean {
  const u = url.trim();
  if (!u) return true;
  return SOCIAL_PLACEHOLDER_URLS.some((p) => u === p);
}

/** Only include social profile URLs that are not bare placeholder roots. */
export function getSameAsSocialUrls(): string[] {
  const urls = (Object.values(siteConfig.social) as string[]).filter((u) => u.trim().length > 0);
  return urls.filter((u) => !isPlaceholderSocialUrl(u));
}