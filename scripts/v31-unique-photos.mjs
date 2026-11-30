#!/usr/bin/env node
/**
 * v31 — replace every duplicate stock source site-wide with unique business/tech photos.
 */
import { mkdir } from "fs/promises";
import sharp from "sharp";
import path from "path";
import { fileURLToPath } from "url";

const IMG = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "public/images");

/** [relPath, url, width, height] */
const jobs = [
  [
    "sections/about-page-hero.webp",
    "https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg",
    1200,
    900,
  ],
  [
    "sections/blog-page-hero.webp",
    "https://images.pexels.com/photos/590041/pexels-photo-590041.jpeg",
    1200,
    900,
  ],
  [
    "services/website-design.webp",
    "https://images.pexels.com/photos/6802040/pexels-photo-6802040.jpeg",
    800,
    533,
  ],
  [
    "services/hub/graphic-design-3d-modelling.webp",
    "https://images.pexels.com/photos/5474294/pexels-photo-5474294.jpeg",
    1200,
    750,
  ],
  [
    "services/hub/qa-test-automation.webp",
    "https://images.pexels.com/photos/3861979/pexels-photo-3861979.jpeg",
    1200,
    750,
  ],
  [
    "services/hub/social-media-management.webp",
    "https://images.pexels.com/photos/7567444/pexels-photo-7567444.jpeg",
    1200,
    750,
  ],
  [
    "cases/placeholder-saas.webp",
    "https://images.pexels.com/photos/5473369/pexels-photo-5473369.jpeg",
    1200,
    675,
  ],
  [
    "blog/gohighlevel-vs-hubspot-cover.webp",
    "https://images.pexels.com/photos/8849295/pexels-photo-8849295.jpeg",
    1200,
    630,
  ],
  [
    "blog/n8n-ideas-pakistan-cover.webp",
    "https://images.pexels.com/photos/7567537/pexels-photo-7567537.jpeg",
    1200,
    630,
  ],
  [
    "blog/ai-marketing-cover.webp",
    "https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg",
    1200,
    630,
  ],
  [
    "blog/ai-chatbots-pakistan-cover.webp",
    "https://images.pexels.com/photos/8860519/pexels-photo-8860519.jpeg",
    1200,
    630,
  ],
  [
    "blog/agents-vs-automation-cover.webp",
    "https://images.pexels.com/photos/8692582/pexels-photo-8692582.jpeg",
    1200,
    630,
  ],
];

async function fetchWebp(rel, url, w, h) {
  const out = path.join(IMG, rel);
  await mkdir(path.dirname(out), { recursive: true });
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${rel}: ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  await sharp(buf)
    .resize(w, h, { fit: "cover", withoutEnlargement: true })
    .webp({ quality: 82 })
    .toFile(out);
  console.log("ok", rel);
}

for (const row of jobs) {
  try {
    await fetchWebp(...row);
  } catch (e) {
    console.error(e.message);
    process.exitCode = 1;
  }
}