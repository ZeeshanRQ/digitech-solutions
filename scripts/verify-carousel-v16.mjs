import { chromium } from "playwright";

async function run(url, label) {
  const browser = await chromium.launch();
  const errors = [];
  const hydration = [];

  for (const width of [1024, 1366]) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    page.on("pageerror", (e) => errors.push(`${label} ${width}: ${e.message}`));
    page.on("console", (msg) => {
      const t = msg.text();
      if (msg.type() === "error") errors.push(`${label} ${width}: ${t}`);
      if (/hydration|did not match/i.test(t)) hydration.push(`${label} ${width}: ${t}`);
    });

    await page.goto(url, { waitUntil: "networkidle" });
    await page.locator("#home-testimonials").scrollIntoViewIfNeeded();
    await page.waitForTimeout(1200);
    await page.locator("[data-testid=testimonials-track]").waitFor({ state: "attached", timeout: 15000 });

    const before = await page.locator("[data-testid=testimonials-track]").evaluate((el) => el.style.transform);
    await page.locator("#home-testimonials button[aria-label='Next testimonial']").click();
    await page.waitForTimeout(400);
    const after = await page.locator("[data-testid=testimonials-track]").evaluate((el) => el.style.transform);
    const live = await page.locator("#home-testimonials [aria-live]").textContent();
    const rehan = await page.getByText("Rehan Adnan Qureshi", { exact: true }).isVisible();

    for (let i = 0; i < 2; i++) {
      await page.locator("#home-testimonials button[aria-label='Next testimonial']").click();
      await page.waitForTimeout(350);
    }
    const rehanAtEnd = await page.getByText("Rehan Adnan Qureshi", { exact: true }).isVisible();
    const finalLive = await page.locator("#home-testimonials [aria-live]").textContent();

    console.log(
      JSON.stringify({
        label,
        width,
        transformChanged: before !== after,
        before,
        after,
        afterOneNext: live,
        afterThreeNext: finalLive,
        rehanAfterOne: rehan,
        rehanAfterThree: rehanAtEnd,
      }),
    );

    if (before === after) {
      errors.push(`${label} ${width}: transform did not change after Next click`);
    }
    if (!rehanAtEnd) {
      errors.push(`${label} ${width}: Rehan not visible after 3× Next`);
    }

    if (label === "dev" && width === 1024) {
      await page.locator("#home-testimonials").screenshot({
        path: "/opt/cursor/artifacts/digitech-v16-testimonials-1024-after-next.png",
      });
      console.log("/opt/cursor/artifacts/digitech-v16-testimonials-1024-after-next.png");
    }

    await page.close();
  }

  await browser.close();
  return { errors, hydration };
}

const devUrl = process.env.DEV_URL ?? "http://127.0.0.1:43126/";
const staticUrl = process.env.STATIC_URL ?? "http://127.0.0.1:43125/";

const dev = await run(devUrl, "dev");
const stat = await run(staticUrl, "static");

const allErrors = [...dev.errors, ...stat.errors];
const allHydration = [...dev.hydration, ...stat.hydration];

console.log("hydration", allHydration);
console.log("errors", allErrors);

if (allErrors.length) process.exit(1);