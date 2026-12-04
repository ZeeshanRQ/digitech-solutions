#!/usr/bin/env node
/**
 * Legacy: flat HTML/CSS portfolio previews @ 2× → WebP.
 * Photorealistic covers: use scripts/render-portfolio-photo-mockups.mjs instead.
 */
import { chromium } from "playwright";
import sharp from "sharp";
import { mkdir, readFile, writeFile } from "fs/promises";
import path from "path";
import { fileURLToPath, pathToFileURL } from "url";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const HTML_DIR = path.join(ROOT, "scripts/portfolio-preview-covers");
const OUT_W = 1280;
const OUT_H = 800;

const SLUGS = [
  "placeholder-retail-brand",
  "placeholder-b2b-saas",
  "ask-my-documents",
  "eyecarex-test-automation",
  "eyecare-x-mobile",
];

async function writeWebp(slug, pngBuffer) {
  const dir = path.join(ROOT, "public/images/portfolio", slug);
  await mkdir(dir, { recursive: true });
  const dest = path.join(dir, "cover.webp");
  await sharp(pngBuffer).resize(OUT_W, OUT_H, { fit: "cover" }).webp({ quality: 86 }).toFile(dest);
  return dest;
}

const browser = await chromium.launch();
const context = await browser.newContext({
  viewport: { width: OUT_W, height: OUT_H },
  deviceScaleFactor: 2,
});
const page = await context.newPage();

for (const slug of SLUGS) {
  const htmlPath = path.join(HTML_DIR, `${slug}.html`);
  const url = pathToFileURL(htmlPath).href;
  await page.goto(url, { waitUntil: "networkidle", timeout: 60000 });
  await page.waitForTimeout(300);
  const png = await page.screenshot({ type: "png", animations: "disabled" });
  await writeWebp(slug, png);
  console.log("rendered", slug);
}

await browser.close();

const manifestPath = path.join(ROOT, "public/images/portfolio/sources.json");
let sources = {};
try {
  sources = JSON.parse(await readFile(manifestPath, "utf8"));
} catch {}
for (const slug of SLUGS) {
  sources[`portfolio/${slug}/cover.webp`] = {
    ...sources[`portfolio/${slug}/cover.webp`],
    sourceId: `portfolio-${slug}-preview-v53`,
    kind: "preview",
    renderer: "playwright-html-v53",
  };
}
await writeFile(manifestPath, JSON.stringify(sources, null, 2) + "\n");
console.log("updated sources.json");