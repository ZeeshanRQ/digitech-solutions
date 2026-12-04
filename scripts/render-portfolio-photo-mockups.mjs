#!/usr/bin/env node
/**
 * Photorealistic portfolio covers: stock photo + perspective UI composite → 1280×800 WebP
 * Run: node scripts/render-portfolio-photo-mockups.mjs
 */
import { chromium } from "playwright";
import sharp from "sharp";
import { mkdir, readFile, writeFile } from "fs/promises";
import { spawn } from "child_process";
import path from "path";
import { fileURLToPath, pathToFileURL } from "url";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const CONFIG_PATH = path.join(ROOT, "scripts/portfolio-photo-mockups.json");
const HTML_DIR = path.join(ROOT, "scripts/portfolio-preview-covers");
const CACHE = path.join(ROOT, "scripts/portfolio-photo-mockups/cache");
const UI_OUT = path.join(CACHE, "ui-png");
const OUT_W = 1280;
const OUT_H = 800;
const PY = path.join(ROOT, "scripts/composite-portfolio-mockup.py");

const compositeOnly = process.argv.includes("--composite-only");
const config = JSON.parse(await readFile(CONFIG_PATH, "utf8"));

async function fetchPhoto(slug, photo) {
  const dest = path.join(CACHE, "photos", `${slug}.jpg`);
  await mkdir(path.dirname(dest), { recursive: true });
  const res = await fetch(photo.url);
  if (!res.ok) throw new Error(`fetch ${slug}: ${res.status}`);
  await writeFile(dest, Buffer.from(await res.arrayBuffer()));
  return dest;
}

function runPython(args) {
  return new Promise((resolve, reject) => {
    const p = spawn("python3", [PY, ...args], { stdio: "inherit" });
    p.on("exit", (code) => (code === 0 ? resolve() : reject(new Error(`python exit ${code}`))));
  });
}

async function captureUiPngs(page, slug, screens) {
  const htmlPath = path.join(HTML_DIR, `${slug}.html`);
  await page.goto(pathToFileURL(htmlPath).href, { waitUntil: "networkidle", timeout: 60000 });
  await page.waitForTimeout(200);
  if (slug === "eyecare-x-mobile") {
    await page.addStyleTag({
      content: `
        .laptop, .chip, .disclaimer, .blob, .grid { display: none !important; }
        .stage { padding: 0 !important; align-items: stretch !important; justify-content: stretch !important; }
        .layout { width: 320px !important; height: 640px !important; }
        .phone { position: static !important; transform: none !important; width: 320px !important; height: 640px !important;
          border: none !important; box-shadow: none !important; background: #fff !important; padding: 0 !important; }
        .phone-notch { display: none !important; }
        .phone-screen { height: 100% !important; min-height: 100% !important; border-radius: 0 !important; }
      `,
    });
  }
  await page.addStyleTag({
    content: `
      .laptop-ui, .phone-screen, .dash-mini, .dash { border-radius: 0 !important; }
      .laptop-ui { min-height: 520px !important; height: 520px !important; }
      .laptop-ui .dash, .laptop-ui .dash-mini { min-height: 100% !important; height: 100% !important; }
      .phone-screen { border-radius: 0 !important; min-height: 396px !important; height: 396px !important; }
      .app-ui { min-height: 100% !important; height: 100% !important; border-radius: 0 !important; }
    `,
  });
  const dir = path.join(UI_OUT, slug);
  await mkdir(dir, { recursive: true });
  for (let i = 0; i < screens.length; i++) {
    const sel = screens[i].selector;
    const loc = page.locator(sel).first();
    await loc.waitFor({ state: "visible", timeout: 15000 });
    const png = await loc.screenshot({ type: "png", animations: "disabled" });
    await writeFile(path.join(dir, `screen-${i}.png`), png);
  }
}

let browser;
let page;
if (!compositeOnly) {
  browser = await chromium.launch();
  page = await browser.newPage({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 2 });
}

for (const slug of config.slugOrder) {
  const project = config.projects[slug];
  const photoPath = await fetchPhoto(slug, project.photo);
  if (!compositeOnly) {
    await captureUiPngs(page, slug, project.screens);
  }
  const pngOut = path.join(CACHE, "renders", `${slug}.png`);
  await mkdir(path.dirname(pngOut), { recursive: true });
  const debugQuad = `/opt/cursor/artifacts/v56-quad-${slug}.png`;
  await runPython([
    slug,
    "--config",
    CONFIG_PATH,
    "--photo",
    photoPath,
    "--ui-dir",
    UI_OUT,
    "--out",
    pngOut,
    "--debug-quad",
    debugQuad,
  ]);
  const webpDest = path.join(ROOT, "public/images/portfolio", slug, "cover.webp");
  await mkdir(path.dirname(webpDest), { recursive: true });
  await sharp(pngOut).resize(OUT_W, OUT_H, { fit: "cover" }).webp({ quality: 88 }).toFile(webpDest);
  console.log("cover", slug, "→", webpDest);
}

if (browser) await browser.close();

const manifestPath = path.join(ROOT, "public/images/portfolio/sources.json");
const sources = JSON.parse(await readFile(manifestPath, "utf8"));
for (const slug of config.slugOrder) {
  const p = config.projects[slug].photo;
  sources[`portfolio/${slug}/cover.webp`] = {
    sourceId: `portfolio-${slug}-photo-mockup-v59`,
    kind: "preview",
    renderer: "photo-composite-v59",
    stockPhoto: p.sourceId,
    stockCredit: p.credit,
    stockLicense: p.license,
    stockUrl: p.url.split("?")[0],
  };
}
await writeFile(manifestPath, JSON.stringify(sources, null, 2) + "\n");

// Merge into scripts/image-sources.json via inline update
const imgSourcesPath = path.join(ROOT, "scripts/image-sources.json");
let imgSources = {};
try {
  imgSources = JSON.parse(await readFile(imgSourcesPath, "utf8"));
} catch {}
for (const slug of config.slugOrder) {
  const p = config.projects[slug].photo;
  imgSources[`portfolio/${slug}/cover.webp`] = {
    sourceId: p.sourceId,
    from: "render-portfolio-photo-mockups.mjs",
    renderer: "photo-composite-v59",
  };
}
await writeFile(imgSourcesPath, JSON.stringify(imgSources, null, 2) + "\n");
console.log("updated sources");