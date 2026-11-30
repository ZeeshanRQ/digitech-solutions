#!/usr/bin/env node
import { chromium } from "playwright";

const base = "http://localhost:43126";
const out = "/opt/cursor/artifacts";

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
await page.emulateMedia({ reducedMotion: "reduce" });
await page.goto(`${base}/`, { waitUntil: "networkidle", timeout: 120000 });
await page.locator("#home-faq").scrollIntoViewIfNeeded();
await page.waitForTimeout(1500);
await page.locator("#home-faq").screenshot({ path: `${out}/digitech-v33-home-faq.png` });
console.log("saved digitech-v33-home-faq.png");
await browser.close();