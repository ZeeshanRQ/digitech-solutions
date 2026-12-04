#!/usr/bin/env node
import { mkdir, readFile, writeFile } from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";
import sharp from "sharp";
import { SERVICE_INLINE_PHOTOS } from "./service-inline-photos.config.mjs";
import { INLINE_PROTECTED } from "./service-inline-protected.mjs";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, "public/images/services");
const MANIFEST = path.join(OUT, "inline-sources.json");
const META = path.join(ROOT, "lib/service-inline-images.json");
const BANNED_PATH = path.join(ROOT, "scripts/banned-image-sources.json");

const W = 640;
const H = 400;

const banned = JSON.parse(await readFile(BANNED_PATH, "utf8")).reasonBySourceId;

function isBannedSourceId(sourceId) {
  if (banned[sourceId]) return banned[sourceId];
  const m = sourceId.match(/pexels-(\d+)/);
  if (m && banned[m[1]]) return banned[m[1]];
  return null;
}

function assertPexelsIdAllowed(pexelsId) {
  const reason =
    isBannedSourceId(String(pexelsId)) ||
    isBannedSourceId(`pexels-${pexelsId}`) ||
    isBannedSourceId(`pexels-${pexelsId}-service-inline`);
  if (reason) {
    throw new Error(`Refusing banned Pexels ID ${pexelsId}: ${reason}`);
  }
}

async function fromUnsplash(rel, photoId, alt, sourceId) {
  const url = `https://images.unsplash.com/${photoId}?w=${W}&h=${H}&fit=crop&q=85&fm=jpg`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${rel}: ${res.status} ${photoId}`);
  const buf = Buffer.from(await res.arrayBuffer());
  const destPath = path.join(ROOT, "public/images", rel);
  await mkdir(path.dirname(destPath), { recursive: true });
  await sharp(buf).resize(W, H, { fit: "cover" }).webp({ quality: 82 }).toFile(destPath);
  return { sourceId, sourceUrl: `https://unsplash.com/photos/${photoId}`, alt };
}

const manifest = {};
const meta = {};

for (const [slug, rows] of Object.entries(SERVICE_INLINE_PHOTOS)) {
  const dir = path.join(OUT, slug);
  await mkdir(dir, { recursive: true });
  meta[slug] = [];

  for (const [filename, pexelsId, alt] of rows) {
    const rel = `services/${slug}/${filename}`;
    const protectedSpec = INLINE_PROTECTED[slug]?.[filename];
    if (protectedSpec) {
      const sid = protectedSpec.sourceId;
      if (isBannedSourceId(sid)) throw new Error(`Protected slot ${rel} uses banned source ${sid}`);
      manifest[rel] = await fromUnsplash(rel, protectedSpec.unsplash, protectedSpec.alt, sid);
      meta[slug].push({ file: filename, alt: protectedSpec.alt, width: W, height: H });
      console.log("ok (protected)", rel);
      continue;
    }

    assertPexelsIdAllowed(pexelsId);
    const url = `https://images.pexels.com/photos/${pexelsId}/pexels-photo-${pexelsId}.jpeg`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`${rel}: ${res.status} pexels-${pexelsId}`);
    const buf = Buffer.from(await res.arrayBuffer());
    const dest = path.join(dir, filename);
    await sharp(buf).resize(W, H, { fit: "cover" }).webp({ quality: 82 }).toFile(dest);
    const sourceId = `pexels-${pexelsId}-service-inline`;
    if (isBannedSourceId(sourceId)) {
      throw new Error(`Download produced banned sourceId for ${rel}: ${sourceId}`);
    }
    manifest[rel] = {
      sourceId,
      sourceUrl: `https://www.pexels.com/photo/${pexelsId}/`,
      alt,
    };
    meta[slug].push({ file: filename, alt, width: W, height: H });
    console.log("ok", rel);
  }
}

await writeFile(MANIFEST, `${JSON.stringify(manifest, null, 2)}\n`);
await writeFile(META, `${JSON.stringify(meta, null, 2)}\n`);
console.log("Wrote", MANIFEST, META);