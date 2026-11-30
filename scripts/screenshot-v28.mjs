import { chromium } from "playwright";

const base = process.env.URL ?? "http://localhost:43126/";
const out = "/opt/cursor/artifacts";

const browser = await chromium.launch();

for (const [slug, file] of [
  ["qa-test-automation", "digitech-v28-qa.png"],
  ["seo", "digitech-v28-seo.png"],
]) {
  const page = await browser.newPage({ viewport: { width: 1366, height: 900 } });
  await page.goto(`${base}services/${slug}`, { waitUntil: "networkidle" });
  await page.waitForTimeout(800);
  await page.screenshot({ path: `${out}/${file}`, fullPage: true });
  console.log(`${out}/${file}`);
  await page.close();
}

await browser.close();