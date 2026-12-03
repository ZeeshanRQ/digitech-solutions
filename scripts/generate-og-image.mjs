#!/usr/bin/env node
/** Branded default Open Graph image — 1200×630 with DS mark */
import { mkdir } from "fs/promises";
import sharp from "sharp";
import path from "path";
import { fileURLToPath } from "url";
import { brandMarkTileSvg } from "./brand-monogram-svg.mjs";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, "public/images/og/default-og.webp");

const gradientSvg = `
<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0f2940"/>
      <stop offset="55%" stop-color="#164e63"/>
      <stop offset="100%" stop-color="#0891b2"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#g)"/>
  <text x="200" y="115" font-family="DejaVu Sans, sans-serif" font-size="28" font-weight="700" fill="#67e8f9" letter-spacing="4">DIGITECH SOLUTIONS</text>
  <text x="80" y="290" font-family="DejaVu Sans, sans-serif" font-size="52" font-weight="800" fill="#ffffff">Web design &amp; AI</text>
  <text x="80" y="360" font-family="DejaVu Sans, sans-serif" font-size="52" font-weight="800" fill="#ffffff">for businesses worldwide</text>
  <text x="80" y="450" font-family="DejaVu Sans, sans-serif" font-size="26" fill="#cbd5e1">SEO · Websites · Apps · WhatsApp automation</text>
  <rect x="80" y="500" width="320" height="6" rx="3" fill="#22d3ee"/>
</svg>`;

const markBuf = await sharp(Buffer.from(brandMarkTileSvg("og"))).resize(96, 96).png().toBuffer();

await mkdir(path.dirname(OUT), { recursive: true });
await sharp(Buffer.from(gradientSvg))
  .composite([{ input: markBuf, left: 72, top: 52 }])
  .webp({ quality: 88 })
  .toFile(OUT);
console.log("wrote", OUT);