#!/usr/bin/env node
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
  await sharp(buf).resize(w, h, { fit: "cover" }).webp({ quality: 82 }).toFile(path.join(IMG, rel));
  console.log("ok", rel, id);
}

await pexels("services/social-media-management/inline-2.webp", 7567444, 640, 400);
await pexels("services/website-ecommerce-design/inline-1.webp", 7191162, 640, 400);

const manifestPath = path.join(IMG, "services/inline-sources.json");
const manifest = JSON.parse(await readFile(manifestPath, "utf8"));
manifest["services/social-media-management/inline-2.webp"] = {
  sourceId: "pexels-7567444-service-inline",
  sourceUrl: "https://www.pexels.com/photo/7567444/",
  alt: "Keyboard and planner with social media marketing notes beside a tablet",
};
manifest["services/website-ecommerce-design/inline-1.webp"] = {
    sourceId: "pexels-7191162-service-inline",
    sourceUrl: "https://www.pexels.com/photo/7191162/",
  alt: "Designer working on an e-commerce layout on a laptop",
};
await writeFile(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);

const sourcesPath = path.join(ROOT, "scripts/image-sources.json");
const sources = JSON.parse(await readFile(sourcesPath, "utf8"));
sources["services/social-media-management/inline-2.webp"] = {
  sourceId: "pexels-7567444-service-inline-v58",
  from: "v58-fix-inline-dupes.mjs",
};
sources["services/website-ecommerce-design/inline-1.webp"] = {
  sourceId: "pexels-7191162-service-inline-v58",
  from: "v58-fix-inline-dupes.mjs",
};
await writeFile(sourcesPath, `${JSON.stringify(sources, null, 2)}\n`);