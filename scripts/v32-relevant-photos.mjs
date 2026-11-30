#!/usr/bin/env node
/** v32 — replace irrelevant stock photos (beach, fashion, nature, travel). */
import { mkdir } from "fs/promises";
import sharp from "sharp";
import path from "path";
import { fileURLToPath } from "url";

const IMG = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "public/images");

const unsplashJobs = [
  ["blog/local-seo-cover.webp", "photo-1561070791-2526d30994b5", 1200, 630],
  ["blog/ai-chatbots-pakistan-cover.webp", "photo-1677442136019-21780ecad995", 1200, 630],
];

const jobs = [
  [
    "blog/agents-vs-automation-cover.webp",
    "https://images.pexels.com/photos/6476582/pexels-photo-6476582.jpeg",
    1200,
    630,
  ],
  [
    "services/branding.webp",
    "https://images.pexels.com/photos/6801874/pexels-photo-6801874.jpeg",
    800,
    533,
  ],
  [
    "cases/placeholder-saas.webp",
    "https://images.pexels.com/photos/7375666/pexels-photo-7375666.jpeg",
    1200,
    675,
  ],
  [
    "cases/placeholder-retail.webp",
    "https://images.pexels.com/photos/5632402/pexels-photo-5632402.jpeg",
    1200,
    675,
  ],
  [
    "blog/gohighlevel-vs-hubspot-cover.webp",
    "https://images.pexels.com/photos/6476359/pexels-photo-6476359.jpeg",
    1200,
    630,
  ],
];

async function fetchUnsplash(rel, photoId, w, h) {
  const out = path.join(IMG, rel);
  await mkdir(path.dirname(out), { recursive: true });
  const url = `https://images.unsplash.com/${photoId}?w=${w}&h=${h}&fit=crop&q=85&fm=jpg`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${rel}: ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  await sharp(buf).resize(w, h, { fit: "cover" }).webp({ quality: 82 }).toFile(out);
  console.log("ok", rel);
}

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

for (const row of unsplashJobs) await fetchUnsplash(...row);
for (const row of jobs) await fetchWebp(...row);