#!/usr/bin/env node
/** v62 — clear remaining phash/orb dup pairs from audit. */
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
  const dest = path.join(IMG, rel);
  await mkdir(path.dirname(dest), { recursive: true });
  await sharp(buf).resize(w, h, { fit: "cover" }).webp({ quality: 82 }).toFile(dest);
  console.log("ok", rel, `pexels-${id}`);
  return { sourceId, from: "v62-audit-final-fix.mjs" };
}

async function unsplash(rel, photoId, w, h, sourceId) {
  const url = `https://images.unsplash.com/${photoId}?w=${w}&h=${h}&fit=crop&q=85&fm=jpg`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${rel} ${photoId} HTTP ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  const dest = path.join(IMG, rel);
  await mkdir(path.dirname(dest), { recursive: true });
  await sharp(buf).resize(w, h, { fit: "cover" }).webp({ quality: 82 }).toFile(dest);
  console.log("ok", rel, photoId);
  return { sourceId, from: "v62-audit-final-fix.mjs" };
}

const JOBS = [
  ["blog/building-agents-n8n-cover.webp", "pexels", 7567537, 1200, 630, "pexels-7567537-v62-blog-n8n-agents"],
  ["blog/what-are-ai-agents-cover.webp", "unsplash", "photo-1677442136019-21780ecad995", 1200, 630, "photo-1677442136019-v62-blog-ai-agents"],
  ["blog/website-essentials-cover.webp", "pexels", 1181467, 1200, 630, "pexels-1181467-v62-blog-web"],
  ["cases/placeholder-saas.webp", "pexels", 2656678, 800, 500, "pexels-2656678-v62-case-saas"],
  ["services/ai-chatbots-whatsapp-automation/inline-2.webp", "pexels", 7567444, 900, 600, "pexels-7567444-v62-wa-inline2"],
  ["services/custom-apps.webp", "pexels", 1779487, 800, 533, "pexels-1779487-v62-card-apps"],
  ["services/website-ecommerce-design/inline-1.webp", "pexels", 3184465, 900, 600, "pexels-3184465-v62-ecom-inline1"],
  ["services/digital-marketing.webp", "unsplash", "photo-1551288049-bebda4e38f71", 800, 533, "photo-1551288049-v62-card-dm"],
  ["services/social-media.webp", "unsplash", "photo-1563986768609-322da13575f3", 800, 533, "photo-1563986768609-v62-card-social"],
  ["services/gohighlevel-crm/inline-2.webp", "pexels", 7688336, 900, 600, "pexels-7688336-v62-ghl-inline2"],
  ["services/graphic-design.webp", "pexels", 196644, 800, 533, "pexels-196644-v62-card-graphic"],
];

for (const job of JOBS) {
  const [rel, kind, idOrPhoto, w, h, sid] = job;
  sources[rel] =
    kind === "pexels"
      ? await pexels(rel, idOrPhoto, w, h, sid)
      : await unsplash(rel, idOrPhoto, w, h, sid);
}

await writeFile(sourcesPath, `${JSON.stringify(sources, null, 2)}\n`);
console.log("wrote", sourcesPath);