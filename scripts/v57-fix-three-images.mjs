#!/usr/bin/env node
/** Swap 3 service images only (v57 review fix). */
import { mkdir, readFile, writeFile } from "fs/promises";
import sharp from "sharp";
import path from "path";
import { fileURLToPath } from "url";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const IMG = path.join(ROOT, "public/images");

async function fromPexels(rel, id, w, h) {
  const url = `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}&h=${h}&fit=crop`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${rel}: ${res.status} pexels-${id}`);
  const buf = Buffer.from(await res.arrayBuffer());
  const out = path.join(IMG, rel);
  await mkdir(path.dirname(out), { recursive: true });
  await sharp(buf).resize(w, h, { fit: "cover" }).webp({ quality: 82 }).toFile(out);
  console.log("ok", rel, id);
}

async function fromUnsplash(rel, photoId, w, h) {
  const url = `https://images.unsplash.com/${photoId}?w=${w}&h=${h}&fit=crop&q=85&fm=jpg`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${rel}: ${res.status} ${photoId}`);
  const buf = Buffer.from(await res.arrayBuffer());
  const out = path.join(IMG, rel);
  await mkdir(path.dirname(out), { recursive: true });
  await sharp(buf).resize(w, h, { fit: "cover" }).webp({ quality: 82 }).toFile(out);
  console.log("ok", rel, photoId);
}

await fromPexels("services/hub/content-writing.webp", 5905836, 1200, 750);
await fromPexels("services/hub/social-media-management.webp", 19826629, 1200, 750);
await fromUnsplash(
  "services/website-ecommerce-design/inline-1.webp",
  "photo-1498050108023-c5249f4df085",
  640,
  400,
);

const imgSources = JSON.parse(
  await readFile(path.join(ROOT, "scripts/image-sources.json"), "utf8"),
);
imgSources["services/hub/content-writing.webp"] = {
  sourceId: "pexels-5905836-hub-v57b",
  from: "v57-fix-three-images.mjs",
};
imgSources["services/hub/social-media-management.webp"] = {
  sourceId: "pexels-19826629-hub-v57b",
  from: "v57-fix-three-images.mjs",
};
imgSources["services/website-ecommerce-design/inline-1.webp"] = {
  sourceId: "photo-1498050108023-inline-v57b",
  from: "v57-fix-three-images.mjs",
};
await writeFile(
  path.join(ROOT, "scripts/image-sources.json"),
  `${JSON.stringify(imgSources, null, 2)}\n`,
);

const inlinePath = path.join(IMG, "services/inline-sources.json");
const inline = JSON.parse(await readFile(inlinePath, "utf8"));
inline["services/website-ecommerce-design/inline-1.webp"] = {
  sourceId: "photo-1498050108023-inline-v57b",
  sourceUrl: "https://unsplash.com/photos/photo-1498050108023-c5249f4df085",
  alt: "Laptop and monitor on a desk showing a website build workspace",
};
await writeFile(inlinePath, `${JSON.stringify(inline, null, 2)}\n`);

const metaPath = path.join(ROOT, "lib/service-inline-images.json");
const meta = JSON.parse(await readFile(metaPath, "utf8"));
const row = meta["website-ecommerce-design"].find((i) => i.file === "inline-1.webp");
if (row) row.alt = inline["services/website-ecommerce-design/inline-1.webp"].alt;
await writeFile(metaPath, `${JSON.stringify(meta, null, 2)}\n`);