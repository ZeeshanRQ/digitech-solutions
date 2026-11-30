#!/usr/bin/env node
/** v22 unique assets — Pexels + validated Unsplash URLs */
import { mkdir } from "fs/promises";
import sharp from "sharp";
import path from "path";
import { fileURLToPath } from "url";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const IMG = path.join(ROOT, "public/images");

/** [relativePath, url] */
const jobs = [
  ["sections/services-hero.webp", "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg"],
  ["home/intro-workspace.webp", "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg"],
  ["home/intro-branding.webp", "https://images.pexels.com/photos/6224/hands-people-woman-working.jpg"],
  ["hero/collage/devices.webp", "https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg"],
  ["hero/collage/developer.webp", "https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg"],
  ["services/social-media.webp", "https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg"],
  ["services/hub/social-media-management.webp", "https://images.pexels.com/photos/3265153/pexels-photo-3265153.jpeg"],
  ["services/hub/seo.webp", "https://images.pexels.com/photos/6476589/pexels-photo-6476589.jpeg"],
  ["services/hub/website-ecommerce-design.webp", "https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg"],
  ["services/hub/branding-business-naming.webp", "https://images.pexels.com/photos/15135060/pexels-photo-15135060.jpeg"],
  ["services/hub/graphic-design-3d-modelling.webp", "https://images.pexels.com/photos/102127/pexels-photo-102127.jpeg"],
  ["services/hub/content-writing.webp", "https://images.pexels.com/photos/261763/pexels-photo-261763.jpeg"],
  ["services/hub/custom-web-apps-saas.webp", "https://images.pexels.com/photos/1181677/pexels-photo-1181677.jpeg"],
  ["services/hub/qa-test-automation.webp", "https://images.pexels.com/photos/7376/startup-photos.jpg"],
  ["services/hub/ai-chatbots-whatsapp-automation.webp", "https://images.pexels.com/photos/4968391/pexels-photo-4968391.jpeg"],
  ["services/hub/api-backend-development.webp", "https://images.pexels.com/photos/60504/security-protection-anti-virus-software-60504.jpeg"],
  ["services/hub/digital-marketing-paid-ads.webp", "https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg"],
  ["blog/website-cost-pakistan-cover.webp", "https://images.pexels.com/photos/39284/macbook-apple-imac-computer-39284.jpeg"],
  ["blog/whatsapp-automation-cover.webp", "https://images.pexels.com/photos/147413/twitter-facebook-together-exchange-of-information-147413.jpeg"],
  ["about/team-meeting.webp", "https://images.pexels.com/photos/7688336/pexels-photo-7688336.jpeg"],
  ["about/workspace.webp", "https://images.pexels.com/photos/1438081/pexels-photo-1438081.jpeg"],
  ["hero/collage/boardroom.webp", "https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg"],
  ["hero/collage/handshake.webp", "https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg"],
  ["hero/collage/designer.webp", "https://images.pexels.com/photos/3926125/pexels-photo-3926125.jpeg"],
  ["hero/collage/whiteboard.webp", "https://images.pexels.com/photos/7376/startup-photos.jpg"], // duplicate - fix below
];

// Fix whiteboard duplicate with qa - use different
jobs[jobs.length - 1] = ["hero/collage/whiteboard.webp", "https://images.pexels.com/photos/1181533/pexels-photo-1181533.jpeg"];

// Fix hub qa duplicate with whiteboard - hub qa already uses 7376 - change hub qa
const qaIdx = jobs.findIndex((j) => j[0].includes("qa-test"));
if (qaIdx >= 0) jobs[qaIdx] = ["services/hub/qa-test-automation.webp", "https://images.pexels.com/photos/3861979/pexels-photo-3861979.jpeg"];

async function toWebp(rel, url, w = 1200, h = 750) {
  const out = path.join(IMG, rel);
  await mkdir(path.dirname(out), { recursive: true });
  const res = await fetch(`${url}?auto=compress&cs=tinysrgb&w=${w}&h=${h}&fit=crop`);
  if (!res.ok) throw new Error(`${rel} ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  await sharp(buf).resize(w, h, { fit: "cover", withoutEnlargement: true }).webp({ quality: 82 }).toFile(out);
  console.log("ok", rel);
}

const failed = [];
for (const [rel, url] of jobs) {
  const isBlog = rel.includes("blog/");
  const isCollage = rel.includes("collage/");
  const isIntro = rel.includes("home/intro");
  const isServicesHero = rel.includes("services-hero");
  const w = isBlog ? 1200 : isCollage ? 800 : 1200;
  const h = isBlog ? 630 : isCollage ? 1000 : isIntro ? 667 : isServicesHero ? 900 : 750;
  try {
    await toWebp(rel, url, w, h);
  } catch (e) {
    failed.push([rel, e.message]);
  }
}
if (failed.length) {
  console.error("failed:", failed);
  process.exit(1);
}