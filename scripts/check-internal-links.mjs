#!/usr/bin/env node
/**
 * After `next build` (output: export), scan out/ HTML for internal page hrefs and verify targets exist.
 */
import { readFile, readdir, stat } from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, "out");

async function walkHtml(dir) {
  const files = [];
  for (const ent of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) files.push(...(await walkHtml(p)));
    else if (ent.name.endsWith(".html")) files.push(p);
  }
  return files;
}

/** Map site path to exported HTML file relative to out/ */
function hrefToHtmlRel(href) {
  if (!href.startsWith("/") || href.startsWith("//")) return null;
  if (href.startsWith("/_next") || href.startsWith("/images") || href.startsWith("/api")) return null;
  const noHash = href.split("#")[0];
  if (!noHash) return "index.html";
  const base = noHash.endsWith("/") ? noHash.slice(0, -1) : noHash;
  if (base === "" || base === "/") return "index.html";
  if (path.extname(base)) return null;
  return `${base.slice(1)}/index.html`;
}

try {
  await stat(OUT);
} catch {
  console.error("Missing out/ — run npm run build first");
  process.exit(1);
}

const htmlFiles = await walkHtml(OUT);
const existing = new Set(htmlFiles.map((f) => path.relative(OUT, f).replace(/\\/g, "/")));
const broken = [];

const hrefRe = /href="(\/[^"#?]*)"/g;

for (const file of htmlFiles) {
  const rel = path.relative(OUT, file).replace(/\\/g, "/");
  const text = await readFile(file, "utf8");
  for (const m of text.matchAll(hrefRe)) {
    const targetRel = hrefToHtmlRel(m[1]);
    if (!targetRel) continue;
    if (targetRel === rel) continue;
    if (!existing.has(targetRel)) {
      broken.push({ href: m[1], from: rel, expected: targetRel });
    }
  }
}

if (broken.length) {
  console.error(`Broken internal links: ${broken.length}`);
  for (const b of broken) console.error(`  ${b.href} → ${b.expected} (in ${b.from})`);
  process.exit(1);
}

console.log(`Internal link check passed (${htmlFiles.length} HTML files)`);