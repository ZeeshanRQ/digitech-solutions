import { chromium } from "playwright";

const base = process.env.URL ?? "http://localhost:43126/";
const out = "/opt/cursor/artifacts";

const browser = await chromium.launch();
const desktop = await browser.newPage({ viewport: { width: 1366, height: 900 } });
await desktop.goto(base, { waitUntil: "networkidle" });
await desktop.getByRole("button", { name: /Services/i }).hover();
await desktop.waitForTimeout(400);
await desktop.screenshot({
  path: `${out}/digitech-v26-menu.png`,
  clip: { x: 0, y: 0, width: 1366, height: 780 },
});
console.log(`${out}/digitech-v26-menu.png`);
await desktop.close();

const ghl = await browser.newPage({ viewport: { width: 1366, height: 900 } });
await ghl.goto(`${base}services/gohighlevel-crm`, { waitUntil: "networkidle" });
await ghl.waitForTimeout(500);
await ghl.screenshot({
  path: `${out}/digitech-v26-ghl.png`,
  clip: { x: 0, y: 0, width: 1366, height: 720 },
});
console.log(`${out}/digitech-v26-ghl.png`);
await ghl.close();
await browser.close();