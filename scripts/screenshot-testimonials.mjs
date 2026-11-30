import { chromium } from "playwright";

const url = process.env.URL ?? "http://127.0.0.1:43123/";
const out = process.env.OUT ?? "/opt/cursor/artifacts/digitech-v14-testimonials-carousel-1366.png";

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1366, height: 900 } });
await page.goto(url, { waitUntil: "networkidle" });
const section = page.locator("#home-testimonials");
await section.scrollIntoViewIfNeeded();
// Advance carousel until Rehan (4th) is active for v14 QA
const next = page.locator("#home-testimonials").getByRole("button", { name: "Next testimonial" });
for (let i = 0; i < 3; i++) {
  await next.click();
  await page.waitForTimeout(400);
}
await page.screenshot({ path: out, fullPage: false });
await browser.close();
console.log(out);