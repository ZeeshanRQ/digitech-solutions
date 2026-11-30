import { chromium } from "playwright";
import sharp from "sharp";

const base = process.env.URL ?? "http://127.0.0.1:43125/";
const browser = await chromium.launch();

async function assertCarousel(width) {
  const page = await browser.newPage({ viewport: { width, height: 900 } });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(base, { waitUntil: "networkidle" });
  await page.locator("#home-testimonials").scrollIntoViewIfNeeded();
  await page.waitForTimeout(800);
  const live = page.locator("#home-testimonials [aria-live]");
  for (let i = 0; i < 3; i++) {
    await page.locator("#home-testimonials button[aria-label='Next testimonial']").click();
    await page.waitForTimeout(450);
  }
  const text = await live.textContent();
  const rehan = await page.getByText("Rehan Adnan Qureshi", { exact: true }).isVisible();
  await page.close();
  return { width, text, rehan, errors };
}

const r1024 = await assertCarousel(1024);
const r1366 = await assertCarousel(1366);
console.log(JSON.stringify({ r1024, r1366 }, null, 2));
if (!r1024.rehan || !r1366.rehan) process.exit(1);

const page = await browser.newPage({ viewport: { width: 1366, height: 900 } });
await page.goto(base, { waitUntil: "networkidle" });
await page.locator("#home-testimonials").scrollIntoViewIfNeeded();
await page.waitForTimeout(500);
await page.locator("#home-testimonials button[aria-label='Next testimonial']").click();
await page.waitForTimeout(600);
await page.getByText("Rehan Adnan Qureshi", { exact: true }).waitFor({ state: "visible", timeout: 8000 });
await page.locator("#home-testimonials").screenshot({
  path: "/opt/cursor/artifacts/digitech-v15-testimonials-carousel-1366-next-rehan.png",
});
console.log("/opt/cursor/artifacts/digitech-v15-testimonials-carousel-1366-next-rehan.png");

const parts = [];
for (let i = 0; i < 4; i++) {
  await page.getByRole("tab", { name: new RegExp(`Go to testimonial ${i + 1}`) }).click();
  await page.waitForTimeout(400);
  parts.push(await page.locator("#home-testimonials li").nth(i).locator("footer").screenshot({ type: "png" }));
}
const resized = await Promise.all(parts.map((buf) => sharp(buf).resize({ height: 80 }).png().toBuffer()));
const meta = await Promise.all(resized.map((b) => sharp(b).metadata()));
let x = 0;
const cols = [];
for (let i = 0; i < resized.length; i++) {
  cols.push({ input: resized[i], left: x, top: 0 });
  x += meta[i].width ?? 0;
}
await sharp({
  create: {
    width: x,
    height: meta[0]?.height ?? 80,
    channels: 4,
    background: { r: 248, g: 250, b: 252, alpha: 1 },
  },
})
  .composite(cols)
  .png()
  .toFile("/opt/cursor/artifacts/digitech-v15-testimonial-logos-closeup.png");
console.log("/opt/cursor/artifacts/digitech-v15-testimonial-logos-closeup.png");

await browser.close();