import { chromium } from "playwright";

const base = process.env.URL ?? "http://127.0.0.1:43126/";
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1366, height: 900 } });
await page.goto(base, { waitUntil: "networkidle" });
await page.locator("#home-blog").scrollIntoViewIfNeeded();
await page.waitForTimeout(800);
await page.locator("#home-blog").screenshot({
  path: "/opt/cursor/artifacts/digitech-v16-home-blog-1366.png",
});
console.log("/opt/cursor/artifacts/digitech-v16-home-blog-1366.png");
await browser.close();