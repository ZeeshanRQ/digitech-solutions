#!/usr/bin/env node
/** v36 — replace nature/food/irrelevant service heroes (Unsplash only — verified subjects). */
import { mkdir } from "fs/promises";
import sharp from "sharp";
import path from "path";
import { fileURLToPath } from "url";

const IMG = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "public/images");

const unsplashJobs = [
  ["services/ai-development-integration.webp", "photo-1677442136019-21780ecad995", 800, 533],
  ["services/hub/ai-development-integration.webp", "photo-1498050108023-c5249f4df085", 1200, 750],
  ["services/website-design.webp", "photo-1551650975-87deedd944c3", 800, 533],
  ["services/full-stack-web-development.webp", "photo-1555066931-4365d14bab8c", 800, 533],
  ["services/branding.webp", "photo-1556761175-5973dc0f32e7", 800, 533],
  ["services/custom-apps.webp", "photo-1559136555-9303baea8ebd", 800, 533],
  ["blog/ai-chatbots-pakistan-cover.webp", "photo-1551836022-deb4988cc6c0", 1200, 630],
];

async function fetchUnsplash(rel, photoId, w, h) {
  const out = path.join(IMG, rel);
  await mkdir(path.dirname(out), { recursive: true });
  const url = `https://images.unsplash.com/${photoId}?w=${w}&h=${h}&fit=crop&q=85&fm=jpg`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${rel}: ${res.status} ${photoId}`);
  const buf = Buffer.from(await res.arrayBuffer());
  await sharp(buf).resize(w, h, { fit: "cover" }).webp({ quality: 82 }).toFile(out);
  console.log("ok", rel);
}

for (const row of unsplashJobs) await fetchUnsplash(...row);