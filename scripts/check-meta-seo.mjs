#!/usr/bin/env node
/** Validate rendered <title> and meta description lengths from static export HTML. */
import { readFile, readdir } from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const OUT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "out");

async function walkHtml(dir) {
  const files = [];
  for (const ent of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) files.push(...(await walkHtml(p)));
    else if (ent.name.endsWith(".html")) files.push(p);
  }
  return files;
}

function decodeHtmlEntities(value) {
  return value
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, "&");
}

const files = await walkHtml(OUT);
const errors = [];
const titles = new Map();

for (const file of files) {
  const rel = path.relative(OUT, file).replace(/\\/g, "/");
  if (rel === "404.html" || rel.startsWith("_not-found")) continue;
  const html = await readFile(file, "utf8");
  if (/name="robots" content="[^"]*noindex/i.test(html)) continue;
  const rawTitle = html.match(/<title>([^<]*)<\/title>/)?.[1]?.trim();
  const title = rawTitle ? decodeHtmlEntities(rawTitle) : rawTitle;
  const rawDesc = html.match(/name="description" content="([^"]*)"/)?.[1]?.trim();
  const desc = rawDesc ? decodeHtmlEntities(rawDesc) : rawDesc;
  if (!title) {
    errors.push(`${rel}: missing <title>`);
    continue;
  }
  if (title.length > 60) errors.push(`${rel}: title length ${title.length} > 60`);
  if (titles.has(title)) errors.push(`Duplicate title "${title}" in ${titles.get(title)} and ${rel}`);
  else titles.set(title, rel);
  if (!desc) errors.push(`${rel}: missing meta description`);
  else if (desc.length < 120 || desc.length > 160)
    errors.push(`${rel}: description length ${desc.length} (target 140–160)`);
}

if (errors.length) {
  console.error("Meta SEO check FAILED:\n" + errors.map((e) => `  - ${e}`).join("\n"));
  process.exit(1);
}
console.log(`Meta SEO check passed on ${files.length} HTML files`);