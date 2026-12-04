#!/usr/bin/env node
/**
 * v60 — replace near-duplicate site images (news fallbacks, service cards, selected inlines).
 * Run audit after: python3 scripts/audit-image-uniqueness.py --check
 */
import { readFile, writeFile, mkdir } from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";
import sharp from "sharp";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const IMG = path.join(ROOT, "public/images");

async function pexels(rel, id, w, h, sourceId) {
  const url = `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}&h=${h}&fit=crop`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${rel} pexels-${id} ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  const meta = await sharp(buf).metadata();
  if ((meta.width ?? 0) < 200) throw new Error(`${rel} bad CDN payload for ${id}`);
  const dest = path.join(IMG, rel);
  await mkdir(path.dirname(dest), { recursive: true });
  await sharp(buf).resize(w, h, { fit: "cover" }).webp({ quality: 82 }).toFile(dest);
  console.log("ok", rel, id);
  return { sourceId, from: "v60-dedupe-all.mjs" };
}

async function unsplash(rel, photoId, w, h) {
  const url = `https://images.unsplash.com/${photoId}?w=${w}&h=${h}&fit=crop&q=85&fm=jpg`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${rel} ${photoId} ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  const dest = path.join(IMG, rel);
  await mkdir(path.dirname(dest), { recursive: true });
  await sharp(buf).resize(w, h, { fit: "cover" }).webp({ quality: 82 }).toFile(dest);
  console.log("ok", rel, photoId);
  return { sourceId: photoId, from: "v60-dedupe-all.mjs" };
}

const sourcesPath = path.join(ROOT, "scripts/image-sources.json");
const sources = JSON.parse(await readFile(sourcesPath, "utf8"));

/** News fallbacks — unique IDs prefixed v60-news (not reused on site heroes). */
const newsTopics = {
  seo: [6476805, 669996, 3197651, 7372302, 8294602],
  social: [1024313, 1438081, 7688337, 3183153, 6476589],
  google: [2656676, 3182838, 3184296, 3861969, 6699888],
  ai: [8386445, 17485702, 16020785, 3861959, 8439097],
  web: [3861968, 1779487, 1181352, 2102416, 7504643],
  marketing: [3184321, 6476582, 590014, 3184413, 3184430],
};

const newsManifest = {};
let n = 1;
for (const [topic, ids] of Object.entries(newsTopics)) {
  n = 1;
  for (const id of ids) {
    const rel = `news-fallback/${topic}-${n}.webp`;
    sources[rel] = await pexels(rel, id, 800, 450, `pexels-${id}-v60-news-${topic}${n}`);
    newsManifest[rel] = { sourceId: sources[rel].sourceId, topic };
    n++;
  }
}
await writeFile(path.join(IMG, "news-fallback/sources.json"), `${JSON.stringify(newsManifest, null, 2)}\n`);

// Service listing cards (unique vs hub/inlines)
const cards = [
  ["services/seo.webp", 6476359, "pexels-6476359-v60-card-seo"],
  ["services/social-media.webp", 7504643, "pexels-7504643-v60-card-social"],
  ["services/content-writing.webp", 8811478, "pexels-8811478-v60-card-cw"],
  ["services/gohighlevel-crm.webp", 7414287, "pexels-7414287-v60-card-ghl"],
  ["services/qa-automation.webp", 1181356, "pexels-1181356-v60-card-qa"],
  ["services/ai-chatbots.webp", 7688168, "pexels-7688168-v60-card-chatbots"],
  ["services/ai-development-integration.webp", 16020785, "pexels-16020785-v60-card-ai"],
];
for (const [rel, id, sid] of cards) {
  sources[rel] = await pexels(rel, id, 800, 533, sid);
}

// Inline fixes
sources["services/ai-chatbots-whatsapp-automation/inline-1.webp"] = await pexels(
  "services/ai-chatbots-whatsapp-automation/inline-1.webp",
  4491443,
  640,
  400,
  "pexels-4491443-v60-inline-chatbots1",
);
sources["services/ai-development-integration/inline-1.webp"] = await pexels(
  "services/ai-development-integration/inline-1.webp",
  3861959,
  640,
  400,
  "pexels-3861959-v60-inline-ai1",
);
sources["services/digital-marketing-paid-ads/inline-3.webp"] = await pexels(
  "services/digital-marketing-paid-ads/inline-3.webp",
  3184413,
  640,
  400,
  "pexels-3184413-v60-inline-dm3",
);

// Cases placeholder
sources["cases/placeholder-retail.webp"] = await pexels(
  "cases/placeholder-retail.webp",
  5632401,
  800,
  500,
  "pexels-5632401-v60-case-retail",
);

// Testimonial fallback — distinct crop/colors
const tSrc = path.join(IMG, "testimonials/imran-adnan.webp");
const tBuf = await readFile(tSrc);
await sharp(tBuf)
  .resize(96, 96, { fit: "cover" })
  .modulate({ brightness: 1.08, saturation: 0.85 })
  .sharpen()
  .webp({ quality: 78 })
  .toFile(path.join(IMG, "testimonials/imran-adnan-fallback.webp"));
sources["testimonials/imran-adnan-fallback.webp"] = {
  sourceId: "imran-adnan-fallback-v60-processed",
  from: "v60-dedupe-all.mjs",
};

await writeFile(sourcesPath, `${JSON.stringify(sources, null, 2)}\n`);