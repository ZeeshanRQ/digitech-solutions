#!/usr/bin/env node
import { mkdir, writeFile } from "fs/promises";
import sharp from "sharp";
import path from "path";
import { fileURLToPath } from "url";
import { brandMarkTileSvg } from "./brand-monogram-svg.mjs";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const APP = path.join(ROOT, "app");
const PUBLIC = path.join(ROOT, "public");

async function rasterize(svg, size, out) {
  await mkdir(path.dirname(out), { recursive: true });
  await sharp(Buffer.from(svg))
    .resize(size, size, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toFile(out);
}

const tile = brandMarkTileSvg("icons");

await rasterize(tile, 32, path.join(PUBLIC, "favicon-32.png"));
await rasterize(tile, 16, path.join(PUBLIC, "favicon-16.png"));
const faviconPng = await sharp(Buffer.from(tile)).resize(32, 32).png().toBuffer();
const icoHeader = Buffer.alloc(22);
icoHeader.writeUInt16LE(1, 2);
icoHeader.writeUInt16LE(1, 4);
icoHeader.writeUInt8(32, 6);
icoHeader.writeUInt8(32, 7);
icoHeader.writeUInt16LE(1, 10);
icoHeader.writeUInt16LE(32, 12);
icoHeader.writeUInt32LE(faviconPng.length, 14);
icoHeader.writeUInt32LE(22, 18);
await writeFile(
  path.join(APP, "favicon.ico"),
  Buffer.concat([icoHeader, faviconPng]),
);
await writeFile(
  path.join(APP, "icon.png"),
  await sharp(Buffer.from(tile)).resize(512, 512).png().toBuffer(),
);
await rasterize(tile, 180, path.join(PUBLIC, "apple-touch-icon.png"));
await rasterize(tile, 512, path.join(PUBLIC, "icon-512.png"));

console.log("wrote favicon, apple-touch-icon, 512px app icon");