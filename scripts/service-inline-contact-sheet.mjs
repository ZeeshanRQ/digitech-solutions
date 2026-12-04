#!/usr/bin/env node
import path from "path";
import { fileURLToPath } from "url";
import sharp from "sharp";
import { SERVICE_INLINE_PHOTOS } from "./service-inline-photos.config.mjs";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = process.argv[2] || path.join("/opt/cursor/artifacts", "service-inline-images-contact-sheet.png");

const thumbW = 280;
const thumbH = 175;
const labelH = 36;
const pad = 8;
const cols = 3;
const slugs = Object.keys(SERVICE_INLINE_PHOTOS);
const rows = slugs.length;

const sheetW = cols * (thumbW + pad) + pad;
const sheetH = rows * (thumbH + labelH + pad) + pad;

const composites = [];
let row = 0;
for (const slug of slugs) {
  let col = 0;
  for (const [filename] of SERVICE_INLINE_PHOTOS[slug]) {
    const left = pad + col * (thumbW + pad);
    const top = pad + row * (thumbH + labelH + pad);
    const img = await sharp(path.join(ROOT, "public/images/services", slug, filename))
      .resize(thumbW, thumbH, { fit: "cover" })
      .toBuffer();
    const label = `${slug}/${filename}`;
    const labelSvg = Buffer.from(
      `<svg width="${thumbW}" height="${labelH}" xmlns="http://www.w3.org/2000/svg">
        <rect width="100%" height="100%" fill="#f4f4f5"/>
        <text x="6" y="14" font-family="system-ui,sans-serif" font-size="10" fill="#18181b">${label.replace(/&/g, "&amp;")}</text>
      </svg>`
    );
    composites.push({ input: img, top, left });
    composites.push({ input: labelSvg, top: top + thumbH, left });
    col++;
  }
  row++;
}

await sharp({
  create: { width: sheetW, height: sheetH, channels: 3, background: { r: 255, g: 255, b: 255 } },
})
  .composite(composites)
  .png()
  .toFile(OUT);

console.log("Wrote", OUT);