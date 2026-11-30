#!/usr/bin/env node
import { chromium } from "playwright";

const base = "http://localhost:43126";
const out = "/opt/cursor/artifacts";

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
await page.emulateMedia({ reducedMotion: "reduce" });
await page.goto(`${base}/`, { waitUntil: "networkidle", timeout: 120000 });
await page.locator("#home-how-we-work").scrollIntoViewIfNeeded();
await page.waitForTimeout(2000);
await page.locator("#home-how-we-work").screenshot({ path: `${out}/digitech-v34-home-how.png` });
console.log("saved digitech-v34-home-how.png");
await browser.close();