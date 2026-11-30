import { chromium } from "playwright";

const base = process.env.URL ?? "http://localhost:43126/";
const out = "/opt/cursor/artifacts";

const browser = await chromium.launch();
const desktop = await browser.newPage({ viewport: { width: 1366, height: 900 } });
await desktop.goto(base, { waitUntil: "networkidle" });
await desktop.waitForTimeout(500);
await desktop.screenshot({
  path: `${out}/digitech-v25-header.png`,
  clip: { x: 0, y: 0, width: 1366, height: 520 },
});
console.log(`${out}/digitech-v25-header.png`);

const servicesBtn = desktop.getByRole("button", { name: /Services/i });
await servicesBtn.hover();
await desktop.waitForTimeout(350);
await desktop.screenshot({
  path: `${out}/digitech-v25-header-dropdown.png`,
  clip: { x: 0, y: 0, width: 1366, height: 720 },
});
console.log(`${out}/digitech-v25-header-dropdown.png`);
await desktop.close();

const mobile = await browser.newPage({ viewport: { width: 390, height: 844 } });
await mobile.goto(base, { waitUntil: "networkidle" });
await mobile.getByRole("button", { name: /Open menu/i }).click();
await mobile.waitForTimeout(400);
await mobile.screenshot({
  path: `${out}/digitech-v25-header-mobile.png`,
  fullPage: false,
});
console.log(`${out}/digitech-v25-header-mobile.png`);
await mobile.close();
await browser.close();