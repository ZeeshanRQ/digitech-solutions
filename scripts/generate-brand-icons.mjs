#!/usr/bin/env node
import { mkdir, writeFile } from "fs/promises";
import sharp from "sharp";
import path from "path";
import { fileURLToPath } from "url";
import { brandMonogramSvg } from "./brand-monogram-svg.mjs";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const APP = path.join(ROOT, "app");
const PUBLIC = path.join(ROOT, "public");

async function rasterize(svg, size, out) {
  await mkdir(path.dirname(out), { recursive: true });
  await sharp(Buffer.from(svg)).resize(size, size, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toFile(out);
}

const core = brandMonogramSvg(9);
const core16 = brandMonogramSvg(4);
const coreApple = brandMonogramSvg(36);

await rasterize(core, 32, path.join(PUBLIC, "favicon-32.png"));
await rasterize(core16, 16, path.join(PUBLIC, "favicon-16.png"));
await rasterize(core, 32, path.join(APP, "favicon.ico"));
await writeFile(path.join(APP, "icon.png"), await sharp(Buffer.from(core)).resize(32, 32).png().toBuffer());
await rasterize(coreApple, 180, path.join(PUBLIC, "apple-touch-icon.png"));
await rasterize(core, 512, path.join(PUBLIC, "icon-512.png"));

console.log("wrote favicon, apple-touch-icon, app/icon.png");