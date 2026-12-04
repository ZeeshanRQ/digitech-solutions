#!/usr/bin/env node
/** 13 service hub hero images with slug labels */
import path from "path";
import { fileURLToPath } from "url";
import sharp from "sharp";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const HUB = path.join(ROOT, "public/images/services/hub");
const OUT = process.argv[2] || path.join("/opt/cursor/artifacts", "service-heroes-contact-sheet-v57.png");

const sorted = [
  "digital-marketing-paid-ads",
  "social-media-management",
  "seo",
  "website-ecommerce-design",
  "branding-business-naming",
  "graphic-design-3d-modelling",
  "content-writing",
  "full-stack-web-development",
  "qa-test-automation",
  "ai-chatbots-whatsapp-automation",
  "ai-development-integration",
  "gohighlevel-crm",
  "n8n-automation",
];

const thumbW = 520;
const thumbH = 325;
const labelH = 44;
const pad = 12;
const cols = 2;
const rows = Math.ceil(sorted.length / cols);
const sheetW = cols * (thumbW + pad) + pad;
const sheetH = rows * (thumbH + labelH + pad) + pad;

const composites = [];
for (let i = 0; i < sorted.length; i++) {
  const slug = sorted[i];
  const file = path.join(HUB, `${slug}.webp`);
  const col = i % cols;
  const row = Math.floor(i / cols);
  const left = pad + col * (thumbW + pad);
  const top = pad + row * (thumbH + labelH + pad);
  const img = await sharp(file).resize(thumbW, thumbH, { fit: "cover" }).toBuffer();
  const labelSvg = Buffer.from(
    `<svg width="${thumbW}" height="${labelH}" xmlns="http://www.w3.org/2000/svg">
      <rect width="100%" height="100%" fill="#18181b"/>
      <text x="12" y="28" font-family="system-ui,sans-serif" font-size="15" font-weight="600" fill="#fafafa">${slug}</text>
    </svg>`,
  );
  composites.push({ input: img, left, top });
  composites.push({ input: labelSvg, left, top: top + thumbH });
}

await sharp({
  create: { width: sheetW, height: sheetH, channels: 3, background: { r: 250, g: 250, b: 250 } },
})
  .composite(composites)
  .png()
  .toFile(OUT);

console.log("Wrote", OUT, sorted.length, "heroes");