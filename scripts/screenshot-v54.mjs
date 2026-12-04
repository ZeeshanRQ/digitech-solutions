import { chromium } from "playwright";

const base = process.env.SCREENSHOT_BASE ?? "http://127.0.0.1:43130";
const out = "/opt/cursor/artifacts";

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });

await page.goto(`${base}/contact/`, { waitUntil: "networkidle" });
const mapSection = page.locator("section.border-y.border-brand-100.bg-brand-50").first();
await mapSection.scrollIntoViewIfNeeded();
await page.waitForTimeout(800);
await mapSection.screenshot({ path: `${out}/digitech-v54-contact-map.png` });

await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
await page.waitForTimeout(400);
const footer = page.locator("footer").first();
await footer.screenshot({ path: `${out}/digitech-v54-footer.png` });

await browser.close();
console.log("saved v54 contact map + footer screenshots");