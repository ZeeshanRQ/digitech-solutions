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
  if (!res.ok) throw new Error(`${rel} pexels-${id} HTTP ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  const dest = path.join(IMG, rel);
  await mkdir(path.dirname(dest), { recursive: true });
  await sharp(buf).resize(w, h, { fit: "cover" }).webp({ quality: 82 }).toFile(dest);
  return { sourceId, from: "v62-audit-final-fix2.mjs" };
}

async function unsplash(rel, photoId, w, h, sourceId) {
  const url = `https://images.unsplash.com/${photoId}?w=${w}&h=${h}&fit=crop&q=85&fm=jpg`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${rel} ${photoId} HTTP ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  const dest = path.join(IMG, rel);
  await mkdir(path.dirname(dest), { recursive: true });
  await sharp(buf).resize(w, h, { fit: "cover" }).webp({ quality: 82 }).toFile(dest);
  return { sourceId, from: "v62-audit-final-fix2.mjs" };
}

const JOBS = [
  ["blog/what-are-ai-agents-cover.webp", "pexels", 8439122, 1200, 630, "pexels-8439122-v62-blog-ai-agents"],
  ["blog/building-agents-n8n-cover.webp", "pexels", 8386440, 1200, 630, "pexels-8386440-v62-blog-n8n-build"],
  ["blog/ai-marketing-cover.webp", "unsplash", "photo-1555949963-aa79dcee981c", 1200, 630, "photo-1555949963-v62-blog-ai-mkt"],
  ["services/ai-chatbots.webp", "unsplash", "photo-1460925895917-afdab827c52f", 800, 533, "photo-1460925895917-v62-card-chatbots"],
  ["services/ai-chatbots-whatsapp-automation/inline-2.webp", "pexels", 6476582, 900, 600, "pexels-6476582-v62-wa-inline2"],
  ["services/custom-apps.webp", "pexels", 3861969, 800, 533, "pexels-3861969-v62-card-apps"],
  ["services/gohighlevel-crm/inline-2.webp", "pexels", 4974912, 900, 600, "pexels-4974912-v62-ghl-inline2"],
  ["services/website-ecommerce-design/inline-1.webp", "pexels", 7191162, 900, 600, "pexels-7191162-v62-ecom-inline1"],
  ["services/graphic-design.webp", "pexels", 5474294, 800, 533, "pexels-5474294-v62-card-graphic"],
];

for (const [rel, kind, id, w, h, sid] of JOBS) {
  sources[rel] =
    kind === "pexels"
      ? await pexels(rel, id, w, h, sid)
      : await unsplash(rel, id, w, h, sid);
}
await writeFile(path.join(ROOT, "scripts/image-sources.json"), `${JSON.stringify(sources, null, 2)}\n`);
console.log("done", JOBS.length);