#!/usr/bin/env node
/**
 * Fetches public RSS feeds at build time → data/news.json
 * On failure, keeps the previous file so static export never breaks.
 */
import { createHash } from "crypto";
import { mkdir, readFile, writeFile } from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, "data/news.json");
const MAX_AGE_DAYS = 14;
const MAX_ITEMS = 12;
const COLLECT_LIMIT = 80;

const FEEDS = [
  {
    source: "Google News",
    url: "https://news.google.com/rss/search?q=digital+marketing+Pakistan&hl=en-PK&gl=PK&ceid=PK:en",
  },
  {
    source: "Google News",
    url: "https://news.google.com/rss/search?q=SEO+Google+search+algorithm+update&hl=en-US&gl=US&ceid=US:en",
  },
  {
    source: "Google News",
    url: "https://news.google.com/rss/search?q=social+media+marketing&hl=en-US&gl=US&ceid=US:en",
  },
  {
    source: "Google News",
    url: "https://news.google.com/rss/search?q=web+development+website&hl=en-US&gl=US&ceid=US:en",
  },
  {
    source: "Google News",
    url: "https://news.google.com/rss/search?q=AI+marketing+automation+business&hl=en-US&gl=US&ceid=US:en",
  },
  {
    source: "Google News",
    url: "https://news.google.com/rss/search?q=Lahore+digital+marketing&hl=en-PK&gl=PK&ceid=PK:en",
  },
  { source: "Search Engine Journal", url: "https://www.searchenginejournal.com/feed/" },
  { source: "Search Engine Land", url: "https://searchengineland.com/feed" },
];

const FINANCE_RE =
  /\b(buy call|sell rating|wall street|stock price|stocks?|shares?|earnings|nasdaq|nyse|ipo|dividend|equity market|investors? bullish|trading at|analyst upgrade|analyst downgrade|market cap)\b/i;

const RELEVANCE_RE =
  /\b(seo|search engine|google search|algorithm update|core update|ranking|serp|digital marketing|content marketing|social media|ppc|paid ads|google ads|meta ads|web dev|web development|website|e-?commerce|wordpress|cms|chatbot|whatsapp|automation|martech|analytics|conversion|local seo|link building|copywriting|branding|saas|crm|n8n|lahore|pakistan)\b/i;

function decodeHtmlEntities(raw) {
  if (!raw) return "";
  let s = raw;
  s = s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/gi, "$1");
  s = s.replace(/&(#x?[0-9a-f]+|amp|lt|gt|quot|apos|nbsp);/gi, (match, code) => {
    const lower = code.toLowerCase();
    if (lower === "amp") return "&";
    if (lower === "lt") return "<";
    if (lower === "gt") return ">";
    if (lower === "quot") return '"';
    if (lower === "apos") return "'";
    if (lower === "nbsp") return " ";
    if (lower.startsWith("#x")) return String.fromCodePoint(parseInt(lower.slice(2), 16));
    if (lower.startsWith("#")) return String.fromCodePoint(parseInt(lower.slice(1), 10));
    return match;
  });
  return s;
}

function stripHtml(raw) {
  if (!raw) return "";
  const decoded = decodeHtmlEntities(raw);
  return decoded
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function firstTag(block, tag) {
  const cdata = new RegExp(`<${tag}[^>]*><!\\[CDATA\\[([\\s\\S]*?)\\]\\]></${tag}>`, "i");
  const mC = block.match(cdata);
  if (mC) return mC[1];
  const plain = new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`, "i");
  const m = block.match(plain);
  return m ? m[1] : "";
}

function cleanSnippet(description, title) {
  const text = stripHtml(description);
  if (!text) return "";
  if (/news\.google\.com\/rss/i.test(text)) return "";
  if (/^https?:\/\//i.test(text.trim())) return "";
  if (/^<a\s/i.test(decodeHtmlEntities(description).trim())) return "";
  const normTitle = normalizeTitle(title);
  if (normalizeTitle(text) === normTitle) return "";
  if (text.length < 24) return "";
  return text.slice(0, 220);
}

function isFinanceNoise(title, snippet) {
  const blob = `${title} ${snippet}`;
  return FINANCE_RE.test(blob);
}

function isRelevant(title, snippet, source) {
  if (source === "Search Engine Journal" || source === "Search Engine Land") {
    return !isFinanceNoise(title, snippet);
  }
  const blob = `${title} ${snippet}`;
  return RELEVANCE_RE.test(blob) && !isFinanceNoise(title, snippet);
}

function parseRssXml(xml, source) {
  const items = [];
  const re = /<item>([\s\S]*?)<\/item>/gi;
  let m;
  while ((m = re.exec(xml))) {
    const block = m[1];
    const title = stripHtml(firstTag(block, "title"));
    const link = stripHtml(firstTag(block, "link"));
    const pubDate = stripHtml(firstTag(block, "pubDate"));
    const rawDesc = firstTag(block, "description") || firstTag(block, "content:encoded");
    if (!title || !link) continue;
    const publishedAt = pubDate ? new Date(pubDate) : new Date();
    if (Number.isNaN(publishedAt.getTime())) continue;
    const snippet = cleanSnippet(rawDesc, title);
    if (!isRelevant(title, snippet, source)) continue;
    items.push({
      id: createHash("sha1").update(link).digest("hex").slice(0, 12),
      title,
      source,
      publishedAt: publishedAt.toISOString(),
      snippet,
      url: link,
    });
  }
  return items;
}

function normalizeTitle(t) {
  return t.toLowerCase().replace(/\s+/g, " ").trim();
}

function dedupeSortFilter(items) {
  const cutoff = Date.now() - MAX_AGE_DAYS * 24 * 60 * 60 * 1000;
  const seenUrl = new Set();
  const seenTitle = new Set();
  const fresh = [];

  for (const item of items.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))) {
    const t = new Date(item.publishedAt).getTime();
    if (t < cutoff) continue;
    const urlKey = item.url.replace(/#.*$/, "").toLowerCase();
    const titleKey = normalizeTitle(item.title);
    if (seenUrl.has(urlKey) || seenTitle.has(titleKey)) continue;
    seenUrl.add(urlKey);
    seenTitle.add(titleKey);
    fresh.push(item);
    if (fresh.length >= COLLECT_LIMIT) break;
  }

  return fresh.slice(0, MAX_ITEMS);
}

async function fetchFeed(feed) {
  const res = await fetch(feed.url, {
    headers: { "User-Agent": "DigitechSolutions-NewsBot/1.0 (+https://digitechsolutionspk.com/news)" },
    signal: AbortSignal.timeout(20_000),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const xml = await res.text();
  return parseRssXml(xml, feed.source);
}

async function main() {
  const merged = [];
  for (const feed of FEEDS) {
    try {
      const batch = await fetchFeed(feed);
      merged.push(...batch);
      console.log(`  ${feed.source}: ${batch.length} items`);
    } catch (err) {
      console.warn(`  ${feed.source}: skipped (${err instanceof Error ? err.message : err})`);
    }
  }

  const items = dedupeSortFilter(merged);
  if (!items.length) throw new Error("No items after filter");

  await mkdir(path.dirname(OUT), { recursive: true });
  const payload = { fetchedAt: new Date().toISOString(), items };
  await writeFile(OUT, `${JSON.stringify(payload, null, 2)}\n`);
  console.log(`wrote ${OUT} (${items.length} items)`);
}

try {
  await main();
} catch (err) {
  console.warn("fetch-industry-news:", err instanceof Error ? err.message : err);
  try {
    await readFile(OUT, "utf8");
    console.log("Keeping existing data/news.json");
    process.exit(0);
  } catch {
    console.error("No existing data/news.json to fall back on");
    process.exit(1);
  }
}