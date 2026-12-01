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
const COLLECT_LIMIT = 48;

const FEEDS = [
  {
    source: "Google News",
    url: "https://news.google.com/rss/search?q=digital+marketing+Pakistan&hl=en-PK&gl=PK&ceid=PK:en",
  },
  {
    source: "Google News",
    url: "https://news.google.com/rss/search?q=Lahore+technology+business&hl=en-PK&gl=PK&ceid=PK:en",
  },
  {
    source: "Google News",
    url: "https://news.google.com/rss/search?q=SEO+Google+update&hl=en-US&gl=US&ceid=US:en",
  },
  {
    source: "Google News",
    url: "https://news.google.com/rss/search?q=social+media+marketing&hl=en-US&gl=US&ceid=US:en",
  },
  {
    source: "Google News",
    url: "https://news.google.com/rss/search?q=web+development+trends&hl=en-US&gl=US&ceid=US:en",
  },
  {
    source: "Google News",
    url: "https://news.google.com/rss/search?q=artificial+intelligence+business&hl=en-US&gl=US&ceid=US:en",
  },
  { source: "Search Engine Journal", url: "https://www.searchenginejournal.com/feed/" },
  { source: "Search Engine Land", url: "https://searchengineland.com/feed" },
];

function stripHtml(raw) {
  if (!raw) return "";
  return raw
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/gi, "$1")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function firstTag(block, tag) {
  const cdata = new RegExp(`<${tag}[^>]*><!\\[CDATA\\[([\\s\\S]*?)\\]\\]></${tag}>`, "i");
  const mC = block.match(cdata);
  if (mC) return stripHtml(mC[1]);
  const plain = new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`, "i");
  const m = block.match(plain);
  return m ? stripHtml(m[1]) : "";
}

function parseRssXml(xml, source) {
  const items = [];
  const re = /<item>([\s\S]*?)<\/item>/gi;
  let m;
  while ((m = re.exec(xml))) {
    const block = m[1];
    const title = firstTag(block, "title");
    const link = firstTag(block, "link");
    const pubDate = firstTag(block, "pubDate");
    const description = firstTag(block, "description") || firstTag(block, "content:encoded");
    if (!title || !link) continue;
    const publishedAt = pubDate ? new Date(pubDate) : new Date();
    if (Number.isNaN(publishedAt.getTime())) continue;
    items.push({
      id: createHash("sha1").update(link).digest("hex").slice(0, 12),
      title,
      source,
      publishedAt: publishedAt.toISOString(),
      snippet: description.slice(0, 220),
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