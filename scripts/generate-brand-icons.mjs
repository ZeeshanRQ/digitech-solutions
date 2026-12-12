#!/usr/bin/env node
/** Favicon, app icons, and the header/footer logo files from the brand source. */
import { mkdir, writeFile } from "fs/promises";
import sharp from "sharp";
import path from "path";
import { fileURLToPath } from "url";
import { colorLogoPng, headerLogoPng, headerOnDarkLogoPng, iconMarkPng, onDarkLogoPng } from "./brand-logo.mjs";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const APP = path.join(ROOT, "app");
const PUBLIC = path.join(ROOT, "public");
const BRAND = path.join(PUBLIC, "images/brand");

const NAVY = { r: 0x0b, g: 0x2a, b: 0x52, alpha: 1 };

async function squareIcon(mark, size) {
  // Small favicons need the badge to fill the tile or the gear disappears.
  const inner = Math.round(size * (size <= 32 ? 0.92 : 0.8));
  const resized = await sharp(mark)
    .resize(inner, inner, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toBuffer();
  return sharp({
    create: { width: size, height: size, channels: 4, background: NAVY },
  })
    .composite([{ input: resized, gravity: "centre" }])
    .png()
    .toBuffer();
}

function toIco(images) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);
  let offset = 6 + 16 * images.length;
  const entries = [];
  for (const { png, size } of images) {
    const entry = Buffer.alloc(16);
    const dim = size >= 256 ? 0 : size;
    entry.writeUInt8(dim, 0);
    entry.writeUInt8(dim, 1);
    entry.writeUInt16LE(1, 4);
    entry.writeUInt16LE(32, 6);
    entry.writeUInt32LE(png.length, 8);
    entry.writeUInt32LE(offset, 12);
    offset += png.length;
    entries.push(entry);
  }
  return Buffer.concat([header, ...entries, ...images.map((image) => image.png)]);
}

await mkdir(BRAND, { recursive: true });

const color = await colorLogoPng();
await sharp(color.png).webp({ quality: 90, effort: 4 }).toFile(path.join(BRAND, "logo.webp"));
await sharp(color.png).png({ compressionLevel: 9 }).toFile(path.join(BRAND, "logo.png"));

const onDark = await onDarkLogoPng();
await sharp(onDark).webp({ quality: 90, effort: 4 }).toFile(path.join(BRAND, "logo-on-dark.webp"));

const header = await headerLogoPng();
await sharp(header.png).webp({ quality: 92, effort: 4 }).toFile(path.join(BRAND, "logo-header.webp"));
await sharp(await headerOnDarkLogoPng()).webp({ quality: 92, effort: 4 }).toFile(path.join(BRAND, "logo-header-on-dark.webp"));

const mark = await iconMarkPng();
const sizes = [16, 32, 48, 180, 512];
const pngs = {};
for (const size of sizes) pngs[size] = await squareIcon(mark, size);

await writeFile(path.join(PUBLIC, "favicon-16.png"), pngs[16]);
await writeFile(path.join(PUBLIC, "favicon-32.png"), pngs[32]);
await writeFile(path.join(PUBLIC, "favicon-48.png"), pngs[48]);
await writeFile(path.join(PUBLIC, "apple-touch-icon.png"), pngs[180]);
await writeFile(path.join(PUBLIC, "icon-512.png"), pngs[512]);
await writeFile(path.join(APP, "icon.png"), pngs[32]);
await writeFile(
  path.join(APP, "favicon.ico"),
  toIco([
    { png: pngs[16], size: 16 },
    { png: pngs[32], size: 32 },
  ]),
);

console.log(
  `wrote logo ${color.width}x${color.height}, header ${header.width}x${header.height}, favicons, apple-touch-icon, app icons`,
);
