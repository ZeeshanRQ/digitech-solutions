#!/usr/bin/env node
import { mkdir } from "fs/promises";
import sharp from "sharp";
import path from "path";
import { fileURLToPath } from "url";

const IMG = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "public/images");

/** [relPath, unsplashPhotoId, w, h] */
const jobs = [
  ["sections/about-page-hero.webp", "photo-1600880292203-757bb62b4baf", 1200, 900],
  ["sections/blog-page-hero.webp", "photo-1498050108023-c5249f4df085", 1200, 900],
  ["sections/contact-page-hero.webp", "photo-1556761175-b413da4baf72", 1200, 900],
  ["blog/gohighlevel-vs-hubspot-cover.webp", "photo-1551836022-deb4988cc6c0", 1200, 630],
  ["blog/n8n-ideas-pakistan-cover.webp", "photo-1555949963-aa79dcee981c", 1200, 630],
  ["blog/qa-launch-cover.webp", "photo-1581092160562-40aa08e78837", 1200, 630],
  ["blog/ai-chatbots-pakistan-cover.webp", "photo-1677442136019-21780ecad995", 1200, 630],
  ["blog/ai-marketing-cover.webp", "photo-1460925895917-afdab827c52f", 1200, 630],
  ["blog/ai-n8n-whatsapp-cover.webp", "photo-1518432031374-f6bf46155137", 1200, 630],
  ["blog/chatgpt-vs-custom-cover.webp", "photo-1676299081847-c1a69934ffea", 1200, 630],
  ["blog/what-are-ai-agents-cover.webp", "photo-1620712943543-bcc4688e7485", 1200, 630],
  ["blog/agents-vs-automation-cover.webp", "photo-1558494949-ef010cbdcc31", 1200, 630],
  ["blog/building-agents-n8n-cover.webp", "photo-1504639725590-34d0984388bd", 1200, 630],
];

async function fetchWebp(rel, photoId, w, h) {
  const out = path.join(IMG, rel);
  await mkdir(path.dirname(out), { recursive: true });
  const url = `https://images.unsplash.com/${photoId}?w=${w}&h=${h}&fit=crop&q=85&auto=format`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${rel}: ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  await sharp(buf).resize(w, h, { fit: "cover" }).webp({ quality: 82 }).toFile(out);
  console.log("ok", rel);
}

for (const row of jobs) {
  try {
    await fetchWebp(...row);
  } catch (e) {
    console.error(e.message);
  }
}