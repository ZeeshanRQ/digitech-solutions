#!/usr/bin/env node
/** v60b — disjoint news IDs + inline fixes + testimonial. */
import { readFile, writeFile, mkdir } from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";
import sharp from "sharp";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const IMG = path.join(ROOT, "public/images");
const sourcesPath = path.join(ROOT, "scripts/image-sources.json");
const sources = JSON.parse(await readFile(sourcesPath, "utf8"));

async function pexels(rel, id, w, h, sourceId) {
  const url = `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}&h=${h}&fit=crop`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${rel} ${id} ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  const dest = path.join(IMG, rel);
  await mkdir(path.dirname(dest), { recursive: true });
  await sharp(buf).resize(w, h, { fit: "cover" }).webp({ quality: 82 }).toFile(dest);
  console.log("ok", rel, id);
  return { sourceId, from: "v60-fix-remaining.mjs" };
}

// News-only IDs (not used on heroes/inlines/blog)
const newsOnly = {
  seo: [8294381, 5902954, 6197094, 6472375, 7567440],
  social: [6195293, 6330648, 6347979, 6504485, 3197643],
  google: [8439090, 8439094, 8439098, 8439102, 669610],
  ai: [8439110, 8439114, 8439118, 8439122, 8439126],
  web: [8439130, 8439134, 1181676, 1181310, 12899188],
  marketing: [8439158, 8439162, 8439166, 5902955, 5902956],
};

const manifest = {};
for (const [topic, ids] of Object.entries(newsOnly)) {
  let n = 1;
  for (const id of ids) {
    const rel = `news-fallback/${topic}-${n}.webp`;
    try {
      sources[rel] = await pexels(rel, id, 800, 450, `pexels-${id}-v60b-news-${topic}${n}`);
      manifest[rel] = { sourceId: sources[rel].sourceId, topic };
    } catch (e) {
      console.error("skip", rel, id, e.message);
    }
    n++;
  }
}
await writeFile(path.join(IMG, "news-fallback/sources.json"), `${JSON.stringify(manifest, null, 2)}\n`);

sources["services/ai-chatbots-whatsapp-automation/inline-1.webp"] = await pexels(
  "services/ai-chatbots-whatsapp-automation/inline-1.webp",
  6458062,
  640,
  400,
  "pexels-6458062-v60b-inline-chatbots1",
);
sources["services/ai-development-integration/inline-1.webp"] = await pexels(
  "services/ai-development-integration/inline-1.webp",
  30530419,
  640,
  400,
  "pexels-30530419-v60b-inline-ai1",
);
sources["services/ai-development-integration/inline-3.webp"] = await pexels(
  "services/ai-development-integration/inline-3.webp",
  8294381,
  640,
  400,
  "pexels-8294381-v60b-inline-ai3",
);
sources["services/digital-marketing-paid-ads/inline-3.webp"] = await pexels(
  "services/digital-marketing-paid-ads/inline-3.webp",
  265087,
  640,
  400,
  "pexels-265087-v60b-inline-dm3",
);

// Abstract testimonial fallback (not a near-dup headshot)
await sharp({
  create: {
    width: 96,
    height: 96,
    channels: 3,
    background: { r: 30, g: 41, b: 59 },
  },
})
  .composite([
    {
      input: Buffer.from(
        `<svg width="96" height="96"><text x="48" y="58" font-size="36" text-anchor="middle" fill="#67e8f9" font-family="sans-serif">IA</text></svg>`,
      ),
      top: 0,
      left: 0,
    },
  ])
  .webp({ quality: 80 })
  .toFile(path.join(IMG, "testimonials/imran-adnan-fallback.webp"));
sources["testimonials/imran-adnan-fallback.webp"] = {
  sourceId: "generated-initials-v60b",
  from: "v60-fix-remaining.mjs",
};

await writeFile(sourcesPath, `${JSON.stringify(sources, null, 2)}\n`);