/**
 * Crop the supplied wordmark (drops the soft shadow) and the gear badge used for icons.
 * Source: assets/brand/logo-transparent.png
 */
import sharp from "sharp";
import path from "path";
import { fileURLToPath } from "url";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
export const BRAND_SOURCE = path.join(ROOT, "assets/brand/logo-transparent.png");

async function rawSource() {
  const { data, info } = await sharp(BRAND_SOURCE).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  return { data, width: info.width, height: info.height };
}

/** Solid logo pixels. The drop shadow under the mark stays below alpha 160. */
function contentBounds(data, width, height) {
  let minX = width;
  let minY = height;
  let maxX = 0;
  let maxY = 0;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (data[(y * width + x) * 4 + 3] <= 200) continue;
      if (x < minX) minX = x;
      if (y < minY) minY = y;
      if (x > maxX) maxX = x;
      if (y > maxY) maxY = y;
    }
  }
  return { minX, minY, maxX, maxY };
}

function isShadow(r, g, b, a) {
  if (a >= 180) return false;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  return min > 165 && max - min < 30;
}

async function pngFromRaw(data, width, height) {
  return sharp(data, { raw: { width, height, channels: 4 } }).png().toBuffer();
}

/**
 * The tagline sits in a gap under SOLUTIONS and left of the icon.
 * Clearing only that gray type leaves Digitech, SOLUTIONS and the icon untouched.
 */
function clearTagline(data, width, height) {
  const out = Buffer.from(data);
  for (let y = 310; y <= 365; y++) {
    if (y < 0 || y >= height) continue;
    const maxX = Math.min(width - 1, 552);
    for (let x = 0; x <= maxX; x++) {
      const i = (y * width + x) * 4;
      if (out[i + 3] < 12) continue;
      const max = Math.max(out[i], out[i + 1], out[i + 2]);
      const min = Math.min(out[i], out[i + 1], out[i + 2]);
      if (max - min < 42) out[i + 3] = 0;
    }
  }
  return out;
}

function cropContent(data, width, height) {
  const box = contentBounds(data, width, height);
  const padX = 4;
  const padTop = 4;
  const padBottom = 2;
  const left = Math.max(0, box.minX - padX);
  const top = Math.max(0, box.minY - padTop);
  const right = Math.min(width - 1, box.maxX + padX);
  const bottom = Math.min(height - 1, box.maxY + padBottom);
  const w = right - left + 1;
  const h = bottom - top + 1;
  const out = Buffer.alloc(w * h * 4);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const src = ((top + y) * width + (left + x)) * 4;
      const dst = (y * w + x) * 4;
      const a = data[src + 3];
      if (isShadow(data[src], data[src + 1], data[src + 2], a)) continue;
      out[dst] = data[src];
      out[dst + 1] = data[src + 1];
      out[dst + 2] = data[src + 2];
      out[dst + 3] = a;
    }
  }
  return { raw: out, width: w, height: h };
}

/** Horizontal wordmark, shadow removed. Keeps the tagline for share images and schema. */
export async function colorLogoPng() {
  const { data, width, height } = await rawSource();
  const cropped = cropContent(data, width, height);
  return { png: await pngFromRaw(cropped.raw, cropped.width, cropped.height), width: cropped.width, height: cropped.height };
}

/** Header/footer lockup: same artwork with the small tagline removed, not scaled up. */
export async function headerLogoPng() {
  const { data, width, height } = await rawSource();
  const cropped = cropContent(clearTagline(data, width, height), width, height);
  return { png: await pngFromRaw(cropped.raw, cropped.width, cropped.height), width: cropped.width, height: cropped.height };
}

/** Navy wordmark and gray type become white so the logo reads on a dark background. */
async function recolorForDark(png) {
  const { data, info } = await sharp(png).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const out = Buffer.from(data);
  for (let i = 0; i < out.length; i += 4) {
    const a = out[i + 3];
    if (a < 8) continue;
    const r = out[i];
    const g = out[i + 1];
    const b = out[i + 2];
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const lum = 0.299 * r + 0.587 * g + 0.114 * b;
    if (max - min < 32) {
      const lifted = Math.round(255 - (255 - lum) * 0.12);
      out[i] = out[i + 1] = out[i + 2] = lifted;
    } else if (lum < 110 && b >= r && b >= g - 10) {
      out[i] = out[i + 1] = out[i + 2] = 255;
    } else {
      out[i] = Math.min(255, Math.round(r * 1.08));
      out[i + 1] = Math.min(255, Math.round(g * 1.08));
      out[i + 2] = Math.min(255, Math.round(b * 1.08 + 6));
    }
  }
  return pngFromRaw(out, info.width, info.height);
}

/**
 * Same lockup, recolored so the navy wordmark reads on the dark footer and the share image.
 * Blues in the gear and swoosh stay; navy and gray type become white.
 */
export async function onDarkLogoPng() {
  const { png } = await colorLogoPng();
  return recolorForDark(png);
}

export async function headerOnDarkLogoPng() {
  const { png } = await headerLogoPng();
  return recolorForDark(png);
}

/** Gear-and-circuit badge, the part of the mark that still reads at 16–32px. */
export async function iconMarkPng() {
  const { data, width, height } = await rawSource();
  const box = contentBounds(data, width, height);
  let minX = width;
  let minY = height;
  let maxX = 0;
  let maxY = 0;
  let n = 0;
  for (let y = box.minY; y <= box.maxY; y++) {
    for (let x = box.minX; x <= box.maxX; x++) {
      const i = (y * width + x) * 4;
      if (data[i + 3] < 200) continue;
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      const max = Math.max(r, g, b);
      const min = Math.min(r, g, b);
      if (min > 160 && max < 250 && max - min < 40) {
        n++;
        if (x < minX) minX = x;
        if (y < minY) minY = y;
        if (x > maxX) maxX = x;
        if (y > maxY) maxY = y;
      }
    }
  }
  if (n < 1000) throw new Error("Could not find the logo icon badge in the source file");
  const pad = 12;
  const left = Math.max(0, minX - pad);
  const top = Math.max(0, minY - pad);
  const right = Math.min(width - 1, maxX + pad);
  const bottom = Math.min(box.maxY, maxY + pad);
  return sharp(BRAND_SOURCE)
    .extract({ left, top, width: right - left + 1, height: bottom - top + 1 })
    .png()
    .toBuffer();
}
