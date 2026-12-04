#!/usr/bin/env node
/**
 * v62 — replace mis-mapped stock with Unsplash URLs (HTTP 200 + size check).
 * Visual QA: run scripts/v62-visual-qa.mjs after this.
 */
import { mkdir, readFile, writeFile } from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";
import sharp from "sharp";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const IMG = path.join(ROOT, "public/images");
const sourcesPath = path.join(ROOT, "scripts/image-sources.json");
const sources = JSON.parse(await readFile(sourcesPath, "utf8"));

async function pexels(rel, id, w, h, sourceId) {
  const url = `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}&h=${h}&fit=crop`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${rel} pexels-${id} HTTP ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length < 8000) throw new Error(`${rel} tiny payload`);
  const dest = path.join(IMG, rel);
  await mkdir(path.dirname(dest), { recursive: true });
  await sharp(buf).resize(w, h, { fit: "cover" }).webp({ quality: 82 }).toFile(dest);
  console.log("ok", rel, `pexels-${id}`);
  return { sourceId, from: "v62-replace-verified-images.mjs" };
}

async function unsplash(rel, photoId, w, h, sourceId) {
  const url = `https://images.unsplash.com/${photoId}?w=${w}&h=${h}&fit=crop&q=85&fm=jpg`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${rel} ${photoId} HTTP ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length < 8000) throw new Error(`${rel} tiny payload ${buf.length}`);
  const meta = await sharp(buf).metadata();
  if ((meta.width ?? 0) < 200) throw new Error(`${rel} bad dimensions`);
  const dest = path.join(IMG, rel);
  await mkdir(path.dirname(dest), { recursive: true });
  await sharp(buf).resize(w, h, { fit: "cover" }).webp({ quality: 82 }).toFile(dest);
  console.log("ok", rel, photoId);
  return { sourceId, from: "v62-replace-verified-images.mjs" };
}

/** [rel, kind, idOrPhoto, w, h, sourceId] */
const JOBS = [
  ["blog/ai-chatbots-pakistan-cover.webp", "unsplash", "photo-1677442136019-21780ecad995", 1200, 630, "photo-1677442136019-v62-blog-chatbots-pk"],
  ["blog/ai-marketing-cover.webp", "unsplash", "photo-1551288049-bebda4e38f71", 1200, 630, "photo-1551288049-v62-blog-ai-mkt"],
  ["blog/ai-n8n-whatsapp-cover.webp", "unsplash", "photo-1504639725590-34d0984388bd", 1200, 630, "photo-1504639725590-v62-blog-n8n-wa"],
  ["blog/chatgpt-vs-custom-cover.webp", "unsplash", "photo-1620712943543-bcc4688e7485", 1200, 630, "photo-1620712943543-v62-blog-chatgpt"],
  ["blog/website-essentials-cover.webp", "unsplash", "photo-1498050108023-c5249f4df085", 1200, 630, "photo-1498050108023-v62-blog-web"],
  ["cases/placeholder-saas.webp", "unsplash", "photo-1516321318423-f06f85e504b3", 800, 500, "photo-1516321318423-v62-case-saas"],
  ["services/ai-development-integration.webp", "unsplash", "photo-1555949963-aa79dcee981c", 800, 533, "photo-1555949963-v62-card-aidev"],
  ["services/gohighlevel-crm.webp", "pexels", 5466250, 800, 533, "pexels-5466250-v62-card-ghl"],
  ["services/graphic-design.webp", "pexels", 196644, 800, 533, "pexels-196644-v62-card-graphic"],
  ["services/hub/ai-chatbots-whatsapp-automation.webp", "pexels", 4132538, 1200, 750, "pexels-4132538-v62-hub-wa"],
  ["services/hub/qa-test-automation.webp", "pexels", 6212801, 1200, 750, "pexels-6212801-v62-hub-qa"],
  ["services/social-media.webp", "unsplash", "photo-1563986768609-322da13575f3", 800, 533, "photo-1563986768609-v62-card-social"],
  ["services/custom-apps.webp", "unsplash", "photo-1498050108023-c5249f4df085", 800, 533, "photo-1498050108023-v62-card-apps"],
  ["services/ai-chatbots.webp", "unsplash", "photo-1460925895917-afdab827c52f", 800, 533, "photo-1460925895917-v62-card-chatbots"],
];

for (const job of JOBS) {
  const [rel, kind, idOrPhoto, w, h, sid] = job;
  sources[rel] =
    kind === "pexels"
      ? await pexels(rel, idOrPhoto, w, h, sid)
      : await unsplash(rel, idOrPhoto, w, h, sid);
}

await writeFile(sourcesPath, `${JSON.stringify(sources, null, 2)}\n`);

const v62 = {};
for (const [rel, , , , , sid] of JOBS) {
  v62[rel] = sources[rel];
}
await writeFile(path.join(ROOT, "scripts/v62-image-sources.json"), `${JSON.stringify(v62, null, 2)}\n`);