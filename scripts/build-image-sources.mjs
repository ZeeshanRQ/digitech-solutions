#!/usr/bin/env node
/**
 * Merge script-defined sources (last writer wins) into scripts/image-sources.json
 */
import { readFile, writeFile, readdir } from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const ORDER = [
  "download-photos.sh",
  "v22-unique-photos.mjs",
  "v23-fix-photos.mjs",
  "v26-service-photos.mjs",
  "v27-service-hero-photos.mjs",
  "v29-how-we-work-hero.mjs",
  "v30-photos.mjs",
  "v31-unique-photos.mjs",
  "v32-relevant-photos.mjs",
  "v35-photos.mjs",
  "v36-service-relevant-photos.mjs",
  "seed-service-inline-images.mjs",
];

const map = new Map();

function set(rel, sourceId, from) {
  map.set(rel.replace(/\\/g, "/"), { sourceId, from });
}

async function parseFile(name) {
  const fp = path.join(ROOT, "scripts", name);
  let t;
  try {
    t = await readFile(fp, "utf8");
  } catch {
    return;
  }
  if (name.endsWith(".sh")) {
    for (const m of t.matchAll(
      /fetch "https:\/\/images\.unsplash\.com\/(photo-[^?]+)[^"]*" "\$IMG\/([^"]+)"/g
    )) {
      set(m[2], m[1], name);
    }
    return;
  }
  if (name === "v29-how-we-work-hero.mjs") {
    const m = t.match(/photo-[0-9]+-[a-f0-9]+/);
    if (m) set("sections/how-we-work-hero.webp", m[0], name);
  }
  for (const m of t.matchAll(/\["([^"]+\.webp)",\s*"(photo-[^"]+)"/g)) {
    set(m[1], m[2], name);
  }
  for (const m of t.matchAll(
    /"([^"]+\.webp)"[\s\S]*?"https:\/\/images\.pexels\.com\/photos\/(\d+)\/pexels-photo-\d+\.[^"]+"/g
  )) {
    set(m[1], `pexels-${m[2]}`, name);
  }
  for (const m of t.matchAll(
    /\["([^"]+\.webp)",\s*"https:\/\/images\.pexels\.com\/photos\/(\d+)\/pexels-photo-\d+\.[^"]+"/g
  )) {
    set(m[1], `pexels-${m[2]}`, name);
  }
  for (const m of t.matchAll(
    /\["([^"]+\.webp)",\s*"https:\/\/images\.pexels\.com\/photos\/\d+\/([^"]+)"/g
  )) {
    const id = m[2].replace(/\.jpg$/, "");
    if (!id.startsWith("pexels-photo")) set(m[1], `pexels-${id}`, name);
  }
}

for (const name of ORDER) await parseFile(name);

const inlineManifest = path.join(ROOT, "public/images/services/inline-sources.json");
try {
  const inline = JSON.parse(await readFile(inlineManifest, "utf8"));
  for (const [rel, meta] of Object.entries(inline)) {
    set(rel, meta.sourceId, "inline-sources.json");
  }
} catch {
  /* manifest written by seed-service-inline-images.mjs */
}

const portfolioManifest = path.join(ROOT, "public/images/portfolio/sources.json");
try {
  const portfolio = JSON.parse(await readFile(portfolioManifest, "utf8"));
  for (const [rel, meta] of Object.entries(portfolio)) {
    set(rel, meta.sourceId, "portfolio-sources.json");
  }
} catch {
  /* run seed-portfolio-images.mjs */
}

const newsFallback = path.join(ROOT, "public/images/news-fallback/sources.json");
try {
  const news = JSON.parse(await readFile(newsFallback, "utf8"));
  for (const [rel, meta] of Object.entries(news)) {
    set(rel, meta.sourceId, "news-fallback/sources.json");
  }
} catch {
  /* v60+ news fallbacks */
}

for (const name of ["v60-image-sources.json", "v61-image-sources.json", "v62-image-sources.json", "v63-image-sources.json"]) {
  const fp = path.join(ROOT, "scripts", name);
  try {
    const data = JSON.parse(await readFile(fp, "utf8"));
    for (const [rel, meta] of Object.entries(data)) {
      set(rel, meta.sourceId, meta.from ?? name);
    }
  } catch {
    /* optional overrides */
  }
}

const out = Object.fromEntries(
  [...map.entries()].sort(([a], [b]) => a.localeCompare(b))
);
await writeFile(
  path.join(ROOT, "scripts/image-sources.json"),
  JSON.stringify(out, null, 2) + "\n"
);
console.log(`Wrote ${Object.keys(out).length} entries to scripts/image-sources.json`);