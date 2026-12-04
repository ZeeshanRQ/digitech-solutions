import { siteConfig } from "./site-config";

const PLACEHOLDER_SUFFIXES = [
  "https://facebook.com/",
  "https://instagram.com/",
  "https://linkedin.com/",
  "https://x.com/",
  "https://youtube.com/",
  "https://tiktok.com/",
  "https://www.facebook.com/",
  "https://www.instagram.com/",
];

/** Only include social profile URLs that are not bare placeholder roots. */
export function getSameAsSocialUrls(): string[] {
  const urls = (Object.values(siteConfig.social) as string[]).filter((u) => u.length > 0);
  return urls.filter((u) => !PLACEHOLDER_SUFFIXES.some((p) => u === p || u === p.replace("www.", "")));
}