#!/usr/bin/env node
import { chromium } from "playwright";
import sharp from "sharp";
import { mkdir } from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";
import { writeFile } from "fs/promises";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const W = 1280;
const H = 800;

async function saveCover(slug, buffer) {
  const dir = path.join(ROOT, "public/images/portfolio", slug);
  await mkdir(dir, { recursive: true });
  const dest = path.join(dir, "cover.webp");
  await sharp(buffer).resize(W, H, { fit: "cover", position: "top" }).webp({ quality: 82 }).toFile(dest);
  return dest;
}

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: W, height: H } });
await page.emulateMedia({ reducedMotion: "reduce" });

await page.goto("https://www.taaqsols.com/", { waitUntil: "networkidle", timeout: 120000 });
await page.waitForTimeout(2000);
const taaqPng = await page.screenshot({ fullPage: false });
await saveCover("taaq-solutions", taaqPng);
console.log("captured taaq-solutions");

await browser.close();

const sourcesPath = path.join(ROOT, "public/images/portfolio/sources.json");
let sources = {};
try {
  sources = JSON.parse(await readFile(sourcesPath, "utf8"));
} catch {}
sources["portfolio/taaq-solutions/cover.webp"] = {
  sourceId: "portfolio-taaq-live-site-v52",
  kind: "screenshot",
  sourceUrl: "https://www.taaqsols.com/",
};
await writeFile(sourcesPath, JSON.stringify(sources, null, 2) + "\n");