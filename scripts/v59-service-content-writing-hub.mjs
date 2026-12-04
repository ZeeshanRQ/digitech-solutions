#!/usr/bin/env node
/** v59 — replace content-writing hub hero with writer/typing shot (unique on site). */
import { readFile, writeFile } from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";
import sharp from "sharp";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const IMG = path.join(ROOT, "public/images");
const PEXELS_ID = 6238000;
const REL = "services/hub/content-writing.webp";

async function main() {
  const url = `https://images.pexels.com/photos/${PEXELS_ID}/pexels-photo-${PEXELS_ID}.jpeg?auto=compress&cs=tinysrgb&w=1200&h=750&fit=crop`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`fetch ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  const meta = await sharp(buf).metadata();
  if ((meta.width ?? 0) < 400) throw new Error("unexpected tiny image from CDN");
  await sharp(buf).resize(1200, 750, { fit: "cover" }).webp({ quality: 82 }).toFile(path.join(IMG, REL));
  console.log("ok", REL, PEXELS_ID);

  const sourcesPath = path.join(ROOT, "scripts/image-sources.json");
  const sources = JSON.parse(await readFile(sourcesPath, "utf8"));
  sources[REL] = {
    sourceId: `pexels-${PEXELS_ID}-hub-v59`,
    from: "v59-service-content-writing-hub.mjs",
  };
  await writeFile(sourcesPath, `${JSON.stringify(sources, null, 2)}\n`);
}

await main();