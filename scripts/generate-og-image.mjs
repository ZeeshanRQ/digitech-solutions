#!/usr/bin/env node
/** Default Open Graph / Twitter image: wordmark on the brand blue background. */
import { mkdir } from "fs/promises";
import sharp from "sharp";
import path from "path";
import { fileURLToPath } from "url";
import { onDarkLogoPng } from "./brand-logo.mjs";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, "public/images/og/default-og.webp");

const background = Buffer.from(`<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#0b2a52"/>
      <stop offset="100%" stop-color="#2a6db5"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#g)"/>
</svg>`);

const logo = await sharp(await onDarkLogoPng()).resize(820, 420, { fit: "inside" }).png().toBuffer();
const meta = await sharp(logo).metadata();

await mkdir(path.dirname(OUT), { recursive: true });
await sharp(background)
  .composite([
    {
      input: logo,
      left: Math.round((1200 - meta.width) / 2),
      top: Math.round((630 - meta.height) / 2),
    },
  ])
  .webp({ quality: 90 })
  .toFile(OUT);

console.log("wrote", OUT);
