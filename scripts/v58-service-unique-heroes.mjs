#!/usr/bin/env node
/** v58 — unique social + content-writing hub heroes (not shared with inlines). */
import { readFile, writeFile } from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";
import sharp from "sharp";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const IMG = path.join(ROOT, "public/images");

async function pexels(rel, id, w, h) {
  const url = `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}&h=${h}&fit=crop`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${rel} ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  const out = path.join(IMG, rel);
  await sharp(buf).resize(w, h, { fit: "cover" }).webp({ quality: 82 }).toFile(out);
  console.log("ok", rel, id);
}

await pexels("services/hub/content-writing.webp", 8439091, 1200, 750);
await pexels("services/hub/social-media-management.webp", 15595293, 1200, 750);

const sources = JSON.parse(await readFile(path.join(ROOT, "scripts/image-sources.json"), "utf8"));
sources["services/hub/content-writing.webp"] = {
  sourceId: "pexels-8439091-hub-v58",
  from: "v58-service-unique-heroes.mjs",
};
sources["services/hub/social-media-management.webp"] = {
  sourceId: "pexels-15595293-hub-v58",
  from: "v58-service-unique-heroes.mjs",
};
await writeFile(
  path.join(ROOT, "scripts/image-sources.json"),
  `${JSON.stringify(sources, null, 2)}\n`,
);