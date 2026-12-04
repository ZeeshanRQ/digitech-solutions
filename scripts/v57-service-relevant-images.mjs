#!/usr/bin/env node
/**
 * v57 — service hero + failed inline replacements (verified stock, unique IDs).
 * Run: node scripts/v57-service-relevant-images.mjs
 */
import { mkdir, readFile, writeFile } from "fs/promises";
import sharp from "sharp";
import path from "path";
import { fileURLToPath } from "url";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const IMG = path.join(ROOT, "public/images");
const SOURCES = path.join(ROOT, "scripts/image-sources.json");

/** [relPath, kind, id, w, h, sourceId, from] kind: unsplash | pexels */
const HERO_JOBS = [
  [
    "services/hub/qa-test-automation.webp",
    "unsplash",
    "photo-1551288049-bebda4e38f71",
    1200,
    750,
    "photo-1551288049-bebda4e38f71",
    "v57-service-relevant-images.mjs",
  ],
  [
    "services/qa-automation.webp",
    "unsplash",
    "photo-1555949963-aa79dcee981c",
    800,
    533,
    "photo-1555949963-aa79dcee981c",
    "v57-service-relevant-images.mjs",
  ],
  [
    "services/hub/social-media-management.webp",
    "pexels",
    "7567537",
    1200,
    750,
    "pexels-7567537-v57",
    "v57-service-relevant-images.mjs",
  ],
  [
    "services/hub/content-writing.webp",
    "pexels",
    "3197649",
    1200,
    750,
    "pexels-3197649-v57",
    "v57-service-relevant-images.mjs",
  ],
  [
    "services/content-writing.webp",
    "pexels",
    "7688336",
    800,
    533,
    "pexels-7688336-v57",
    "v57-service-relevant-images.mjs",
  ],
  [
    "services/hub/ai-chatbots-whatsapp-automation.webp",
    "pexels",
    "6458062",
    1200,
    750,
    "pexels-6458062-hub-v57",
    "v57-service-relevant-images.mjs",
  ],
  [
    "services/ai-development-integration.webp",
    "pexels",
    "30530419",
    800,
    533,
    "pexels-30530419-v57",
    "v57-service-relevant-images.mjs",
  ],
  [
    "services/graphic-design.webp",
    "pexels",
    "1703329",
    800,
    533,
    "pexels-1703329-v57",
    "v57-service-relevant-images.mjs",
  ],
];

function photoUrl(kind, id, w, h) {
  if (kind === "unsplash") {
    return `https://images.unsplash.com/${id}?w=${w}&h=${h}&fit=crop&q=85&fm=jpg`;
  }
  return `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}&h=${h}&fit=crop`;
}

async function fetchWebp(rel, kind, id, w, h) {
  const out = path.join(IMG, rel);
  await mkdir(path.dirname(out), { recursive: true });
  const url = photoUrl(kind, id, w, h);
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${rel}: ${res.status} ${id}`);
  const buf = Buffer.from(await res.arrayBuffer());
  await sharp(buf).resize(w, h, { fit: "cover" }).webp({ quality: 82 }).toFile(out);
  console.log("ok", rel);
}

for (const row of HERO_JOBS) {
  await fetchWebp(row[0], row[1], row[2], row[3], row[4]);
}

let sources = {};
try {
  sources = JSON.parse(await readFile(SOURCES, "utf8"));
} catch {
  sources = {};
}
for (const [rel, , , , , sourceId, from] of HERO_JOBS) {
  sources[rel] = { sourceId, from };
}
await writeFile(SOURCES, `${JSON.stringify(sources, null, 2)}\n`);
console.log("updated", SOURCES);