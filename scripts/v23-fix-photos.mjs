#!/usr/bin/env node
/** v23 — replace irrelevant images with verified Unsplash IDs (HTTP 200 checked). */
import { mkdir } from "fs/promises";
import sharp from "sharp";
import path from "path";
import { fileURLToPath } from "url";

const IMG = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "public/images");

/** [relativePath, unsplashPhotoId, width, height] */
const fixes = [
  ["hero/collage/designer.webp", "photo-1573496359142-b8d87734a5a2", 800, 1000],
  ["hero/collage/developer.webp", "photo-1516321318423-f06f85e504b3", 800, 1000],
  ["hero/collage/handshake.webp", "photo-1521791136064-7986c2920216", 800, 1000],
  ["services/hub/ai-chatbots-whatsapp-automation.webp", "photo-1600880292203-757bb62b4baf", 1200, 750],
  ["services/hub/social-media-management.webp", "photo-1553877522-43269d4ea984", 1200, 750],
  ["services/hub/branding-business-naming.webp", "photo-1542744173-8e7e53415bb0", 1200, 750],
  ["services/hub/qa-test-automation.webp", "photo-1581091226825-a6a2a5aee158", 1200, 750],
  ["services/hub/graphic-design-3d-modelling.webp", "photo-1498050108023-c5249f4df085", 1200, 750],
  ["services/ai-chatbots.webp", "photo-1555949963-aa79dcee981c", 1200, 750],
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

for (const row of fixes) await fetchWebp(...row);