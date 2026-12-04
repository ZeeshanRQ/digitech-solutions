import { chromium } from "playwright";

const base = process.env.SCREENSHOT_BASE ?? "http://127.0.0.1:43130";
const out = "/opt/cursor/artifacts/digitech-v55-portfolio-grid.png";

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
await page.goto(`${base}/portfolio/`, { waitUntil: "networkidle" });
const grid = page.locator("ul.mt-8.grid").first();
await grid.scrollIntoViewIfNeeded();
await page.waitForTimeout(500);
await grid.screenshot({ path: out });
await browser.close();
console.log("wrote", out);