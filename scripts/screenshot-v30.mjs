import { chromium } from "playwright";

const base = process.env.URL ?? "http://localhost:43126/";
const out = "/opt/cursor/artifacts";

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
await page.emulateMedia({ reducedMotion: "reduce" });

for (const [path, file] of [
  ["/about/", "digitech-v30-about.png"],
  ["/blog/", "digitech-v30-blog.png"],
  ["/contact/", "digitech-v30-contact.png"],
]) {
  await page.goto(`${base}${path.replace(/^\//, "")}`, { waitUntil: "networkidle" });
  await page.waitForTimeout(1000);
  await page.screenshot({ path: `${out}/${file}`, clip: { x: 0, y: 0, width: 1280, height: 900 } });
  console.log(`${out}/${file}`);
}

await browser.close();