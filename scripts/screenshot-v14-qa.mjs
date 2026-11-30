import { chromium } from "playwright";

const base = process.env.URL ?? "http://127.0.0.1:43123/";
const browser = await chromium.launch();

async function shot(page, file, prep) {
  if (prep) await prep(page);
  await page.screenshot({ path: file });
  console.log(file);
}

const page = await browser.newPage({ viewport: { width: 1366, height: 900 } });
await page.goto(base, { waitUntil: "networkidle" });

await page.locator("#home-testimonials").scrollIntoViewIfNeeded();
await page.waitForTimeout(1000);
await shot(page, "/opt/cursor/artifacts/digitech-v14-testimonials-carousel-1366-a.png");

// Capture Imran + Rehan avatar cards (hi-res LinkedIn photos)
await page.locator("#home-testimonials").scrollIntoViewIfNeeded();
await page.waitForTimeout(400);
const imranCard = page
  .locator("#home-testimonials li")
  .filter({ has: page.getByText("Imran Adnan Qureshi", { exact: true }) });
const rehanCard = page
  .locator("#home-testimonials li")
  .filter({ has: page.getByText("Rehan Adnan Qureshi", { exact: true }) });
await imranCard.scrollIntoViewIfNeeded();
await rehanCard.scrollIntoViewIfNeeded();
await page.waitForTimeout(300);
await page.locator("#home-testimonials").screenshot({
  path: "/opt/cursor/artifacts/digitech-v14-testimonials-carousel-1366-b.png",
});
console.log("/opt/cursor/artifacts/digitech-v14-testimonials-carousel-1366-b.png");

await page.setViewportSize({ width: 1366, height: 900 });
await page.goto(base, { waitUntil: "networkidle" });
await page.waitForTimeout(800);
const hero = page.locator("section").filter({ has: page.getByText("Websites · SEO · Apps") }).first();
if ((await hero.count()) === 0) {
  await page.locator("main").first().screenshot({
    path: "/opt/cursor/artifacts/digitech-v14-hero-ahmed-1366.png",
    clip: { x: 0, y: 0, width: 1366, height: 820 },
  });
} else {
  await hero.screenshot({ path: "/opt/cursor/artifacts/digitech-v14-hero-ahmed-1366.png" });
}
console.log("/opt/cursor/artifacts/digitech-v14-hero-ahmed-1366.png");

await browser.close();