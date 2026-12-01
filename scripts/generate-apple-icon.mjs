#!/usr/bin/env node
import { mkdir } from "fs/promises";
import sharp from "sharp";
import path from "path";
import { fileURLToPath } from "url";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const svg = `
<svg width="180" height="180" xmlns="http://www.w3.org/2000/svg">
  <rect width="180" height="180" rx="36" fill="#0f172a"/>
  <rect x="24" y="24" width="132" height="132" rx="28" fill="#0891b2"/>
  <text x="90" y="108" text-anchor="middle" font-family="system-ui,sans-serif" font-size="64" font-weight="800" fill="#fff">D</text>
</svg>`;

await mkdir(path.join(ROOT, "public"), { recursive: true });
await sharp(Buffer.from(svg)).png().toFile(path.join(ROOT, "public/apple-touch-icon.png"));
console.log("wrote public/apple-touch-icon.png");