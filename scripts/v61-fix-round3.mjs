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
  if (!res.ok) throw new Error(`${rel} ${id} ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  const dest = path.join(IMG, rel);
  await mkdir(path.dirname(dest), { recursive: true });
  await sharp(buf).resize(w, h, { fit: "cover" }).webp({ quality: 82 }).toFile(dest);
  return { sourceId, from: "v61-fix-round3.mjs" };
}

const rows = [
  ["blog/website-essentials-cover.webp", 196644, 1200, 630, "pexels-196644-v61c-blog-web"],
  ["news-fallback/ai-2.webp", 8386445, 800, 450, "pexels-8386445-v61c-news-ai2"],
  ["news-fallback/ai-4.webp", 8439126, 800, 450, "pexels-8439126-v61c-news-ai4"],
  ["news-fallback/social-3.webp", 267350, 800, 450, "pexels-267350-v61c-news-social3"],
  ["services/content-writing/inline-2.webp", 8511933, 640, 400, "pexels-8511933-v61c-cw2"],
  ["services/content-writing/inline-3.webp", 7191162, 640, 400, "pexels-7191162-v61c-cw3"],
  ["services/qa-test-automation/inline-1.webp", 34804018, 640, 400, "pexels-34804018-v61c-qa1"],
];

for (const [rel, id, w, h, sid] of rows) {
  sources[rel] = await pexels(rel, id, w, h, sid);
  console.log("ok", rel);
}

await writeFile(path.join(ROOT, "scripts/image-sources.json"), `${JSON.stringify(sources, null, 2)}\n`);
const inline = JSON.parse(await readFile(path.join(IMG, "services/inline-sources.json"), "utf8"));
for (const [rel] of rows) {
  if (rel.includes("/inline-")) inline[rel] = { ...inline[rel], sourceId: sources[rel].sourceId };
}
await writeFile(path.join(IMG, "services/inline-sources.json"), `${JSON.stringify(inline, null, 2)}\n`);