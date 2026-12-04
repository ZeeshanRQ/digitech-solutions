#!/usr/bin/env node
import sharp from "sharp";
import { readFile, readdir } from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = process.argv[2] || path.join("/opt/cursor/artifacts", "portfolio-images-contact-sheet.png");
const PORT = path.join(ROOT, "public/images/portfolio");

const dirs = (await readdir(PORT, { withFileTypes: true }))
  .filter((d) => d.isDirectory())
  .map((d) => d.name)
  .sort();

const labels = {
  "taaq-solutions": "TAAQ Solutions (case study)",
  "placeholder-retail-brand": "Placeholder retail (case study)",
  "placeholder-b2b-saas": "Placeholder B2B SaaS (case study)",
  "smart-printers-website": "Smart Printers website",
  "ask-my-documents": "Ask My Documents API",
  "eyecarex-test-automation": "EyeCare X web QA",
  "eyecare-x-mobile": "EyeCare X mobile QA",
};

let sources = {};
try {
  sources = JSON.parse(await readFile(path.join(PORT, "sources.json"), "utf8"));
} catch {}

const tileW = 640;
const tileH = 460;
const cols = 2;
const rows = Math.ceil(dirs.length / cols);
const sheetW = cols * tileW;
const sheetH = rows * tileH;

const composites = [];
for (let i = 0; i < dirs.length; i++) {
  const slug = dirs[i];
  const cover = path.join(PORT, slug, "cover.webp");
  const meta = sources[`portfolio/${slug}/cover.webp`];
  const kind = meta?.kind === "screenshot" ? "REAL" : "PREVIEW";
  const label = `${labels[slug] || slug} · ${kind}`;
  const img = await sharp(cover).resize(tileW - 32, 320, { fit: "cover" }).toBuffer();
  const col = i % cols;
  const row = Math.floor(i / cols);
  const x = col * tileW + 16;
  const y = row * tileH + 16;
  const caption = Buffer.from(
    `<svg width="${tileW - 32}" height="100"><text x="0" y="24" font-family="system-ui" font-size="18" font-weight="700" fill="#0f172a">${escapeXml(label)}</text><text x="0" y="48" font-family="system-ui" font-size="13" fill="#64748b">${escapeXml(slug)}</text></svg>`,
  );
  composites.push({ input: img, left: x, top: y });
  composites.push({ input: caption, left: x, top: y + 328 });
}

await sharp({
  create: { width: sheetW, height: sheetH, channels: 3, background: "#f8fafc" },
})
  .composite(composites)
  .png()
  .toFile(OUT);

console.log("Wrote", OUT);

function escapeXml(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}