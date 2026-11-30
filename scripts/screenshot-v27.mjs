import { chromium } from "playwright";

const base = process.env.URL ?? "http://localhost:43126/";
const out = "/opt/cursor/artifacts";

const browser = await chromium.launch();

for (const [slug, file] of [
  ["gohighlevel-crm", "digitech-v27-ghl.png"],
  ["n8n-automation", "digitech-v27-n8n.png"],
]) {
  const page = await browser.newPage({ viewport: { width: 1366, height: 900 } });
  await page.goto(`${base}services/${slug}`, { waitUntil: "networkidle" });
  await page.waitForTimeout(500);
  await page.screenshot({
    path: `${out}/${file}`,
    clip: { x: 0, y: 0, width: 1366, height: 560 },
  });
  console.log(`${out}/${file}`);
  await page.close();
}

await browser.close();