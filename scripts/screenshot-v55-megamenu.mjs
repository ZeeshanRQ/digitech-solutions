import { chromium } from "playwright";

const base = process.env.SCREENSHOT_BASE ?? "http://127.0.0.1:43130";
const out = "/opt/cursor/artifacts/digitech-v55-services-megamenu.png";

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
await page.goto(`${base}/`, { waitUntil: "networkidle" });
const servicesBtn = page.locator("header button").filter({ hasText: "Services" });
await servicesBtn.click();
await servicesBtn.click();
await page.getByRole("link", { name: "View all services →" }).waitFor({ state: "visible", timeout: 12000 });
await page.waitForTimeout(350);
await page.screenshot({
  path: out,
  clip: { x: 0, y: 0, width: 1280, height: 580 },
});
await browser.close();
console.log("wrote", out);