#!/usr/bin/env node
import { chromium } from "playwright";

const base = "http://localhost:43126";
const out = "/opt/cursor/artifacts";

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
await page.emulateMedia({ reducedMotion: "reduce" });

await page.goto(`${base}/contact/`, { waitUntil: "networkidle", timeout: 120000 });
await page.waitForTimeout(2000);
await page.screenshot({ path: `${out}/digitech-v32-contact.png`, clip: { x: 0, y: 0, width: 1280, height: 900 } });
console.log("saved digitech-v32-contact.png");

await page.goto(`${base}/blog/`, { waitUntil: "networkidle", timeout: 120000 });
await page.waitForTimeout(1500);
await page.locator("ul.grid.gap-8").scrollIntoViewIfNeeded();
await page.waitForTimeout(800);
await page.locator("ul.grid.gap-8").screenshot({ path: `${out}/digitech-v32-blog-grid.png` });
console.log("saved digitech-v32-blog-grid.png");

await page.goto(`${base}/`, { waitUntil: "networkidle", timeout: 120000 });
await page.locator("#how-we-work-with-you").scrollIntoViewIfNeeded();
await page.waitForTimeout(1200);
await page.locator("#how-we-work-with-you").screenshot({ path: `${out}/digitech-v32-home-howwework.png` });
console.log("saved digitech-v32-home-howwework.png");

await browser.close();