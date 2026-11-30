#!/usr/bin/env node
/** v27 — CRM + workflow hub heroes (unique Unsplash IDs, verified 200). */
import { mkdir } from "fs/promises";
import sharp from "sharp";
import path from "path";
import { fileURLToPath } from "url";

const IMG = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "public/images");

const jobs = [
  ["services/hub/gohighlevel-crm.webp", "photo-1504868584819-f8e8b4b6d7e3", 1200, 750],
  ["services/hub/n8n-automation.webp", "photo-1454165804606-c3d57bc86b40", 1200, 750],
  ["services/n8n-automation.webp", "photo-1517077304055-6e89abbf09b0", 800, 533],
];

async function fetchWebp(rel, photoId, w, h) {
  const out = path.join(IMG, rel);
  await mkdir(path.dirname(out), { recursive: true });
  const url = `https://images.unsplash.com/${photoId}?w=${w}&h=${h}&fit=crop&q=85&auto=format`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${rel}: ${res.status} ${photoId}`);
  const buf = Buffer.from(await res.arrayBuffer());
  await sharp(buf).resize(w, h, { fit: "cover" }).webp({ quality: 82 }).toFile(out);
  console.log("ok", rel, photoId);
}

for (const row of jobs) await fetchWebp(...row);