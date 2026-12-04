#!/usr/bin/env node
/** One contact sheet: every non-logo raster under public/images, labelled with path. */
import { readdir } from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";
import sharp from "sharp";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const IMG = path.join(ROOT, "public/images");
const OUT =
  process.argv[2] || path.join("/opt/cursor/artifacts", "all-site-images-contact-sheet-v62.png");

const EXT = new Set([".webp", ".jpg", ".jpeg", ".png", ".gif"]);

function skip(rel) {
  if (rel.startsWith("clients/")) return true;
  if (rel.endsWith(".svg")) return true;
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
const thumbW = 180;
const thumbH = 112;
const labelH = 22;
const pad = 5;
const cols = 6;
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
  const label = rel.length > 34 ? `…${rel.slice(-32)}` : rel;
  const labelSvg = Buffer.from(
    `<svg width="${thumbW}" height="${labelH}" xmlns="http://www.w3.org/2000/svg">
      <rect width="100%" height="100%" fill="#f4f4f5"/>
      <text x="3" y="10" font-family="monospace" font-size="7" fill="#18181b">${label.replace(/&/g, "&amp;")}</text>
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

console.log("Wrote", OUT, files.length);