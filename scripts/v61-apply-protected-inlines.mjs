#!/usr/bin/env node
import { readFile, writeFile } from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";
import sharp from "sharp";
import { INLINE_PROTECTED } from "./service-inline-protected.mjs";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const sourcesPath = path.join(ROOT, "scripts/image-sources.json");
const sources = JSON.parse(await readFile(sourcesPath, "utf8"));

async function us(rel, photo, w, h, sourceId) {
  const url = `https://images.unsplash.com/${photo}?w=${w}&h=${h}&fit=crop&q=85&fm=jpg`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${rel} ${res.status}`);
  const dest = path.join(ROOT, "public/images", rel);
  await sharp(Buffer.from(await res.arrayBuffer()))
    .resize(w, h, { fit: "cover" })
    .webp({ quality: 82 })
    .toFile(dest);
  sources[rel] = { sourceId, from: "v61-apply-protected-inlines.mjs" };
  console.log("ok", rel);
}

for (const [slug, files] of Object.entries(INLINE_PROTECTED)) {
  for (const [file, spec] of Object.entries(files)) {
    await us(`services/${slug}/${file}`, spec.unsplash, 640, 400, spec.sourceId);
  }
}

await writeFile(sourcesPath, `${JSON.stringify(sources, null, 2)}\n`);