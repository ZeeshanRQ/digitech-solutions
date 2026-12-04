#!/usr/bin/env node
import { mkdir, readFile, writeFile } from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";
import sharp from "sharp";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const IMG = path.join(ROOT, "public/images");
const sources = JSON.parse(await readFile(path.join(ROOT, "scripts/image-sources.json"), "utf8"));

async function pexels(rel, id, w, h, sourceId) {
  const url = `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}&h=${h}&fit=crop`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`pexels-${id} ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  await mkdir(path.dirname(path.join(IMG, rel)), { recursive: true });
  await sharp(buf).resize(w, h, { fit: "cover" }).webp({ quality: 82 }).toFile(path.join(IMG, rel));
  return { sourceId, from: "v62-audit-final-fix3.mjs" };
}

async function unsplash(rel, photoId, w, h, sourceId) {
  const url = `https://images.unsplash.com/${photoId}?w=${w}&h=${h}&fit=crop&q=85&fm=jpg`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${photoId} ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  await mkdir(path.dirname(path.join(IMG, rel)), { recursive: true });
  await sharp(buf).resize(w, h, { fit: "cover" }).webp({ quality: 82 }).toFile(path.join(IMG, rel));
  return { sourceId, from: "v62-audit-final-fix3.mjs" };
}

const jobs = [
  ["services/ai-chatbots-whatsapp-automation/inline-2.webp", "pexels", 6458062, 900, 600, "pexels-6458062-v62-wa-inline2b"],
  ["blog/building-agents-n8n-cover.webp", "pexels", 6476582, 1200, 630, "pexels-6476582-v62-blog-n8n-build"],
  ["services/gohighlevel-crm/inline-2.webp", "pexels", 7108092, 900, 600, "pexels-7108092-v62-ghl-inline2b"],
  ["services/graphic-design.webp", "pexels", 196644, 800, 533, "pexels-196644-v62-card-graphic2"],
  ["services/website-ecommerce-design/inline-1.webp", "pexels", 3184460, 900, 600, "pexels-3184460-v62-ecom-inline1b"],
  ["blog/ai-marketing-cover.webp", "pexels", 6476805, 1200, 630, "pexels-6476805-v62-blog-ai-mkt"],
];

for (const [rel, k, id, w, h, sid] of jobs) {
  sources[rel] = k === "pexels" ? await pexels(rel, id, w, h, sid) : await unsplash(rel, id, w, h, sid);
}
await writeFile(path.join(ROOT, "scripts/image-sources.json"), `${JSON.stringify(sources, null, 2)}\n`);