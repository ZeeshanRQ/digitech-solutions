/** Canonical site origin — override with NEXT_PUBLIC_SITE_URL at build time. */
const DEFAULT_SITE_URL = "https://digitechsolutionspk.com";

export function getSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  const base = raw && raw.length > 0 ? raw : DEFAULT_SITE_URL;
  return base.replace(/\/+$/, "");
}

/** Build absolute URL with trailing slash (matches next.config trailingSlash). */
export function absoluteUrl(path = ""): string {
  if (!path || path === "/") return `${getSiteUrl()}/`;
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${getSiteUrl()}${clean.endsWith("/") ? clean : `${clean}/`}`;
}