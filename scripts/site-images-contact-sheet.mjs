#!/usr/bin/env node
/** Contact sheet: all site rasters except service hub heroes and service inlines. */
import { readFile, readdir } from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";
import sharp from "sharp";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const IMG = path.join(ROOT, "public/images");
const OUT = process.argv[2] || path.join("/opt/cursor/artifacts", "site-images-contact-sheet-v60.png");

const EXT = new Set([".webp", ".jpg", ".jpeg", ".png", ".gif"]);

function skip(rel) {
  if (rel.startsWith("services/hub/")) return true;
  if (/^services\/[^/]+\/inline-\d+\.webp$/.test(rel)) return true;
  return false;
}

async function walk(dir, base = "") {
  const out = [];
  for (const ent of await readdir(dir, { withFileTypes: true })) {
    const rel = base ? `${base}/${ent.name}` : ent.name;
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) out.push(...(await walk(full, rel)));
    else if (EXT.has(path.extname(ent.name).toLowerCase()) && !skip(rel)) out.push(rel);
  }
  return out.sort();
}

const files = await walk(IMG);
const thumbW = 200;
const thumbH = 125;
const labelH = 28;
const pad = 6;
const cols = 5;
const rows = Math.ceil(files.length / cols);
const sheetW = cols * (thumbW + pad) + pad;
const sheetH = rows * (thumbH + labelH + pad) + pad;
const composites = [];

for (let i = 0; i < files.length; i++) {
  const rel = files[i];
  const col = i % cols;
  const row = Math.floor(i / cols);
  const left = pad + col * (thumbW + pad);
  const top = pad + row * (thumbH + labelH + pad);
  const img = await sharp(path.join(IMG, rel))
    .resize(thumbW, thumbH, { fit: "cover" })
    .toBuffer();
  const short = rel.length > 42 ? `…${rel.slice(-40)}` : rel;
  const labelSvg = Buffer.from(
    `<svg width="${thumbW}" height="${labelH}" xmlns="http://www.w3.org/2000/svg">
      <rect width="100%" height="100%" fill="#f4f4f5"/>
      <text x="4" y="12" font-family="monospace" font-size="8" fill="#18181b">${short.replace(/&/g, "&amp;").replace(/</g, "")}</text>
    </svg>`,
  );
  composites.push({ input: img, left, top });
  composites.push({ input: labelSvg, left, top: top + thumbH });
}

await sharp({
  create: { width: sheetW, height: sheetH, channels: 3, background: "#e4e4e7" },
})
  .composite(composites)
  .png()
  .toFile(OUT);

console.log("Wrote", OUT, files.length, "images");