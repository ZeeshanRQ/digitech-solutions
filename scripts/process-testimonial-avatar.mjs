#!/usr/bin/env node
/**
 * Square-crop testimonial headshots to 256×256 WebP.
 * Usage: node scripts/process-testimonial-avatar.mjs <input> <output>
 */
import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const [input, output] = process.argv.slice(2);
if (!input || !output) {
  console.error("Usage: node scripts/process-testimonial-avatar.mjs <input> <output>");
  process.exit(1);
}

await mkdir(path.dirname(output), { recursive: true });

const meta = await sharp(input).metadata();
const size = Math.min(meta.width ?? 256, meta.height ?? 256);
const left = Math.max(0, Math.floor(((meta.width ?? size) - size) / 2));
const top = Math.max(0, Math.floor(((meta.height ?? size) - size) / 2));

await sharp(input)
  .extract({ left, top, width: size, height: size })
  .resize(256, 256, { fit: "cover", position: "centre" })
  .webp({ quality: 82 })
  .toFile(output);

console.log(`Wrote ${output}`);