import { chromium } from "playwright";

const url = process.env.URL ?? "http://127.0.0.1:43123/";
const out = process.env.OUT ?? "/opt/cursor/artifacts/digitech-v14-testimonials-carousel-1366.png";

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1366, height: 900 } });
await page.goto(url, { waitUntil: "networkidle" });
await page.locator("#home-testimonials").scrollIntoViewIfNeeded();
await page.waitForTimeout(1200);
await page.locator("#home-testimonials").screenshot({ path: out });
await browser.close();
console.log(out);