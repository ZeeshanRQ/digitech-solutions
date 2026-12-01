#!/usr/bin/env node
import path from "path";
import { fileURLToPath } from "url";
import sharp from "sharp";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const IN = path.join(ROOT, "public/images/news-fallback");
const OUT = process.argv[2] || path.join("/opt/cursor/artifacts", "news-fallback-contact-sheet.png");

const TOPICS = ["seo", "social", "google", "ai", "web", "marketing"];
const thumbW = 320;
const thumbH = 180;
const labelH = 26;
const pad = 10;
const cols = 5;
const rows = 6;
const sheetW = cols * (thumbW + pad) + pad;
const sheetH = rows * (thumbH + labelH + pad) + pad;

const composites = [];
let col = 0;
let row = 0;

for (const topic of TOPICS) {
  for (let n = 1; n <= 5; n++) {
    const label = `${topic}-${n}`;
    const left = pad + col * (thumbW + pad);
    const top = pad + row * (thumbH + labelH + pad);
    const img = await sharp(path.join(IN, `${label}.webp`))
      .resize(thumbW, thumbH, { fit: "cover" })
      .toBuffer();
    const labelSvg = Buffer.from(
      `<svg width="${thumbW}" height="${labelH}" xmlns="http://www.w3.org/2000/svg">
        <rect width="100%" height="100%" fill="#f4f4f5"/>
        <text x="8" y="18" font-family="system-ui,sans-serif" font-size="14" fill="#18181b">${label}</text>
      </svg>`
    );
    composites.push({ input: img, top, left });
    composites.push({ input: labelSvg, top: top + thumbH, left });
    col++;
    if (col === cols) {
      col = 0;
      row++;
    }
  }
}

await sharp({
  create: {
    width: sheetW,
    height: sheetH,
    channels: 3,
    background: { r: 255, g: 255, b: 255 },
  },
})
  .composite(composites)
  .png()
  .toFile(OUT);

console.log("Wrote", OUT);