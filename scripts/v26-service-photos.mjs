#!/usr/bin/env node
import { mkdir } from "fs/promises";
import sharp from "sharp";
import path from "path";
import { fileURLToPath } from "url";

const IMG = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "public/images");

/** [relativePath, unsplashPhotoId, width, height] */
const jobs = [
  ["services/gohighlevel-crm.webp", "photo-1551288049-bebda4e38f71", 800, 533],
  ["services/hub/gohighlevel-crm.webp", "photo-1551836022-deb4988cc6c0", 1200, 750],
  ["services/n8n-automation.webp", "photo-1563986768609-322da13575f3", 800, 533],
  ["services/hub/n8n-automation.webp", "photo-1517077304055-6e89abbf09b0", 1200, 750],
];

async function fetchWebp(rel, photoId, w, h) {
  const out = path.join(IMG, rel);
  await mkdir(path.dirname(out), { recursive: true });
  const url = `https://images.unsplash.com/${photoId}?w=${w}&h=${h}&fit=crop&q=85&auto=format`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${rel}: ${res.status} ${photoId}`);
  const buf = Buffer.from(await res.arrayBuffer());
  await sharp(buf).resize(w, h, { fit: "cover" }).webp({ quality: 82 }).toFile(out);
  console.log("ok", rel);
}

for (const row of jobs) await fetchWebp(...row);