#!/usr/bin/env node
/**
 * Portfolio cover images — real captures + optional Smart Printers README crop.
 * Preview covers: node scripts/render-portfolio-preview-covers.mjs (HTML @ 2×)
 * TAAQ live: node scripts/capture-portfolio-screenshots.mjs
 */
import sharp from "sharp";
import { mkdir, readFile, writeFile } from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT_W = 1280;
const OUT_H = 800;

async function writeWebp(slug, input) {
  const dir = path.join(ROOT, "public/images/portfolio", slug);
  await mkdir(dir, { recursive: true });
  const dest = path.join(dir, "cover.webp");
  await sharp(input).resize(OUT_W, OUT_H, { fit: "cover", position: "top" }).webp({ quality: 82 }).toFile(dest);
  return dest;
}

async function main() {
  const manifestPath = path.join(ROOT, "public/images/portfolio/sources.json");
  let sources = {};
  try {
    sources = JSON.parse(await readFile(manifestPath, "utf8"));
  } catch {}

  const spHome = "/tmp/smart-printers-home.png";
  try {
    await import("fs/promises").then((fs) => fs.access(spHome));
    await writeWebp("smart-printers-website", spHome);
    sources["portfolio/smart-printers-website/cover.webp"] = {
      sourceId: "portfolio-smart-printers-readme-home-v52",
      kind: "screenshot",
      note: "Cropped from project README homepage capture",
    };
    console.log("screenshot smart-printers-website");
  } catch {
    console.warn("Missing /tmp/smart-printers-home.png — run curl README screenshot first");
  }

  await writeFile(manifestPath, JSON.stringify(sources, null, 2) + "\n");
  console.log("wrote", manifestPath);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});