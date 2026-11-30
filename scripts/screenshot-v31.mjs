#!/usr/bin/env node
import { chromium } from "playwright";

const base = "http://localhost:43126";
const out = "/opt/cursor/artifacts";

const pages = [
  ["/about/", "digitech-v31-about.png"],
  ["/contact/", "digitech-v31-contact.png"],
];

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
await page.emulateMedia({ reducedMotion: "reduce" });

for (const [path, file] of pages) {
  await page.goto(`${base}${path}`, { waitUntil: "networkidle", timeout: 120000 });
  await page.waitForTimeout(1500);
  await page.screenshot({ path: `${out}/${file}`, clip: { x: 0, y: 0, width: 1280, height: 900 } });
  console.log("saved", file);
}

await page.goto(`${base}/blog/`, { waitUntil: "networkidle", timeout: 120000 });
await page.waitForTimeout(1500);
const grid = page.locator("ul.grid.gap-8");
if ((await grid.count()) > 0) {
  await grid.scrollIntoViewIfNeeded();
  await page.waitForTimeout(800);
  await grid.screenshot({ path: `${out}/digitech-v31-blog-grid.png` });
} else {
  await page.locator("main article").first().scrollIntoViewIfNeeded();
  await page.waitForTimeout(800);
  await page.screenshot({
    path: `${out}/digitech-v31-blog-grid.png`,
    clip: { x: 0, y: 280, width: 1280, height: 620 },
  });
}
console.log("saved digitech-v31-blog-grid.png");
await browser.close();