import { chromium } from "playwright";

const base = process.env.URL ?? "http://localhost:43126/";
const out = "/opt/cursor/artifacts";

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
await page.emulateMedia({ reducedMotion: "reduce" });

await page.goto(`${base}how-we-work/`, { waitUntil: "networkidle" });
await page.waitForTimeout(1200);
await page.screenshot({ path: `${out}/digitech-v29-howwework.png`, clip: { x: 0, y: 0, width: 1280, height: 900 } });
console.log(`${out}/digitech-v29-howwework.png`);

await page.locator("#how-we-work-process").scrollIntoViewIfNeeded();
await page.waitForTimeout(600);
await page.screenshot({
  path: `${out}/digitech-v29-howwework-steps.png`,
  clip: { x: 0, y: 120, width: 1280, height: 900 },
});
console.log(`${out}/digitech-v29-howwework-steps.png`);

await page.goto(`${base}services/digital-marketing-paid-ads/`, { waitUntil: "networkidle" });
await page.waitForTimeout(800);
await page.locator("#faq-section").scrollIntoViewIfNeeded();
await page.waitForTimeout(600);
await page.screenshot({
  path: `${out}/digitech-v29-faq.png`,
  clip: { x: 0, y: 80, width: 1280, height: 900 },
});
console.log(`${out}/digitech-v29-faq.png`);

await browser.close();