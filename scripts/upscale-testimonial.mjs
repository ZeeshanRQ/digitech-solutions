#!/usr/bin/env node
/** Face-centred upscale to 256×256 WebP. Usage: upscale-testimonial.mjs <in> <out> */
import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const [input, output] = process.argv.slice(2);
if (!input || !output) {
  console.error("Usage: node scripts/upscale-testimonial.mjs <input> <output>");
  process.exit(1);
}

await mkdir(path.dirname(output), { recursive: true });

const meta = await sharp(input).metadata();
const w = meta.width ?? 256;
const h = meta.height ?? 256;
const side = Math.min(w, h);
const left = Math.max(0, Math.floor((w - side) / 2));
const top =
  meta.height && meta.width && h > w
    ? Math.max(0, Math.floor((h - side) * 0.1))
    : Math.max(0, Math.floor((h - side) / 2));

await sharp(input)
  .extract({ left, top, width: side, height: side })
  .resize(256, 256, { kernel: sharp.kernel.lanczos3 })
  .sharpen({ sigma: 0.4, m1: 0.5, m2: 0.2 })
  .webp({ quality: 88 })
  .toFile(output);

const outMeta = await sharp(output).metadata();
console.log(JSON.stringify({ input, output, sourcePx: { w, h }, outPx: { w: outMeta.width, h: outMeta.height } }));