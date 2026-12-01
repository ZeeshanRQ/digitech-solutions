#!/usr/bin/env node
/**
 * Fail build if any image under public/images is duplicated by:
 * - identical file bytes
 * - perceptual hash (dHash, Hamming distance 0)
 * Also warn on duplicate creditId in lib/media.ts when parsable.
 */
import { createHash } from "crypto";
import { readFile, readdir } from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";
import sharp from "sharp";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const IMG_DIR = path.join(ROOT, "public/images");
const EXT = new Set([".webp", ".jpg", ".jpeg", ".png", ".gif"]);

async function walk(dir) {
  const out = [];
  for (const ent of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) {
      if (ent.name === "news-fallback") continue;
      out.push(...(await walk(p)));
    } else if (EXT.has(path.extname(ent.name).toLowerCase())) out.push(p);
  }
  return out;
}

async function dHash(filePath) {
  const { data, info } = await sharp(filePath)
    .resize(9, 8, { fit: "fill" })
    .grayscale()
    .raw()
    .toBuffer({ resolveWithObject: true });
  let bits = "";
  for (let y = 0; y < info.height; y++) {
    for (let x = 0; x < info.width - 1; x++) {
      const i = y * info.width + x;
      bits += data[i] < data[i + 1] ? "1" : "0";
    }
  }
  let hex = "";
  for (let i = 0; i < bits.length; i += 4) {
    hex += parseInt(bits.slice(i, i + 4), 2).toString(16);
  }
  return hex;
}

async function fileMd5(filePath) {
  const buf = await readFile(filePath);
  return createHash("md5").update(buf).digest("hex");
}

const files = await walk(IMG_DIR);
const byMd5 = new Map();
const byDhash = new Map();
let failed = false;

for (const f of files) {
  const rel = path.relative(IMG_DIR, f);
  const md5 = await fileMd5(f);
  const dh = await dHash(f);
  if (byMd5.has(md5)) {
    console.error(`DUPLICATE bytes: ${rel} === ${byMd5.get(md5)}`);
    failed = true;
  } else byMd5.set(md5, rel);

  if (byDhash.has(dh)) {
    console.error(`DUPLICATE perceptual hash: ${rel} ~= ${byDhash.get(dh)}`);
    failed = true;
  } else byDhash.set(dh, rel);
}

// creditId scan (best-effort)
try {
  const media = await readFile(path.join(ROOT, "lib/media.ts"), "utf8");
  const ids = [...media.matchAll(/creditId:\s*"([^"]+)"/g)].map((m) => m[1]);
  const seen = new Map();
  for (const id of ids) {
    if (seen.has(id)) {
      console.error(`DUPLICATE creditId in media.ts: "${id}" (also at earlier entry)`);
      failed = true;
    }
    seen.set(id, true);
  }
} catch {
  // ignore
}

// stock sourceId scan (scripts/image-sources.json)
try {
  const raw = await readFile(path.join(ROOT, "scripts/image-sources.json"), "utf8");
  const sources = JSON.parse(raw);
  const bySource = new Map();
  for (const [rel, meta] of Object.entries(sources)) {
    const sid = meta.sourceId ?? meta;
    const id = typeof sid === "string" ? sid : sid.sourceId;
    if (!bySource.has(id)) bySource.set(id, []);
    bySource.get(id).push(rel);
  }
  for (const [id, paths] of bySource) {
    if (paths.length > 1) {
      console.error(`DUPLICATE sourceId ${id}:\n  ${paths.join("\n  ")}`);
      failed = true;
    }
  }
} catch (e) {
  console.error("Missing or invalid scripts/image-sources.json — run node scripts/build-image-sources.mjs");
  failed = true;
}

console.log(`Checked ${files.length} images under public/images`);
if (failed) {
  console.error("Image uniqueness check FAILED");
  process.exit(1);
}
console.log("Image uniqueness check passed");