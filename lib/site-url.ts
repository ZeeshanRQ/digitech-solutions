/** Canonical site origin — override with NEXT_PUBLIC_SITE_URL at build time. */
const DEFAULT_SITE_URL = "https://digitechsolutionspk.com";

/** Paths that point at a real file (image, xml, txt, ico, etc.) must not get a trailing slash. */
const FILE_PATH = /\.[a-zA-Z0-9]{1,8}$/;

export function getSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  const base = raw && raw.length > 0 ? raw : DEFAULT_SITE_URL;
  return base.replace(/\/+$/, "");
}

/**
 * Build an absolute URL.
 * Page routes keep a trailing slash (matches next.config trailingSlash).
 * File assets — icons, images, sitemap.xml, llms.txt — stay unsuffixed.
 */
export function absoluteUrl(path = ""): string {
  if (!path || path === "/") return `${getSiteUrl()}/`;
  const clean = path.startsWith("/") ? path : `/${path}`;
  if (FILE_PATH.test(clean)) {
    return `${getSiteUrl()}${clean}`;
  }
  return `${getSiteUrl()}${clean.endsWith("/") ? clean : `${clean}/`}`;
}
