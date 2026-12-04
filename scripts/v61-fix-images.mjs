#!/usr/bin/env node
/** v61 review fixes: dupes, irrelevant inlines, section hero. */
import { mkdir, readFile, writeFile } from "fs/promises";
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
  return { sourceId, from: "v61-fix-images.mjs" };
}

async function unsplash(rel, photoId, w, h, sourceId) {
  const url = `https://images.unsplash.com/${photoId}?w=${w}&h=${h}&fit=crop&q=85&fm=jpg`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${rel} ${photoId} ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  const dest = path.join(IMG, rel);
  await mkdir(path.dirname(dest), { recursive: true });
  await sharp(buf).resize(w, h, { fit: "cover" }).webp({ quality: 82 }).toFile(dest);
  console.log("ok", rel, photoId);
  return { sourceId, from: "v61-fix-images.mjs" };
}

// 1) how-we-work hero ≠ why-us-team (process / planning, not same team laptops)
sources["sections/how-we-work-hero.webp"] = await pexels(
  "sections/how-we-work-hero.webp",
  3184434,
  1200,
  900,
  "pexels-3184434-v61-how-we-work",
);

// 2) blog n8n cover ≠ hub n8n hero (replace blog)
sources["blog/ai-n8n-whatsapp-cover.webp"] = await pexels(
  "blog/ai-n8n-whatsapp-cover.webp",
  4052193,
  1200,
  630,
  "pexels-4052193-v61-blog-n8n-wa",
);

// 3) ecommerce inline-1 — laptop workspace (not padlocks)
sources["services/website-ecommerce-design/inline-1.webp"] = await unsplash(
  "services/website-ecommerce-design/inline-1.webp",
  "photo-1498050108023-c5249f4df085",
  640,
  400,
  "photo-1498050108023-inline-v61",
);

// 4) AI dev inline-3 — dashboard / code, not couple
sources["services/ai-development-integration/inline-3.webp"] = await pexels(
  "services/ai-development-integration/inline-3.webp",
  8386440,
  640,
  400,
  "pexels-8386440-v61-inline-ai3",
);

// 5) WhatsApp/chat inline-1
sources["services/ai-chatbots-whatsapp-automation/inline-1.webp"] = await pexels(
  "services/ai-chatbots-whatsapp-automation/inline-1.webp",
  6458062,
  640,
  400,
  "pexels-6458062-v61-inline-wa1",
);

// Banned cleanups surfaced by policy
sources["services/content-writing/inline-2.webp"] = await pexels(
  "services/content-writing/inline-2.webp",
  6238000,
  640,
  400,
  "pexels-6238000-v61-inline-cw2",
);
sources["services/hub/qa-test-automation.webp"] = await pexels(
  "services/hub/qa-test-automation.webp",
  6212801,
  1200,
  750,
  "pexels-6212801-v61-hub-qa",
);

await writeFile(sourcesPath, `${JSON.stringify(sources, null, 2)}\n`);

const inlinePath = path.join(IMG, "services/inline-sources.json");
const inline = JSON.parse(await readFile(inlinePath, "utf8"));
for (const [rel, meta] of Object.entries(sources)) {
  if (!rel.includes("/inline-")) continue;
  if (!meta?.sourceId) continue;
  inline[rel] = {
    ...inline[rel],
    sourceId: meta.sourceId,
    alt:
      rel === "services/website-ecommerce-design/inline-1.webp"
        ? "Laptop and monitor on a desk showing a website build workspace"
        : rel === "services/ai-chatbots-whatsapp-automation/inline-1.webp"
          ? "WhatsApp chat beside laptop at a support desk"
          : rel === "services/ai-development-integration/inline-3.webp"
            ? "Laptop showing AI model metrics and integration dashboard"
            : rel === "services/content-writing/inline-2.webp"
              ? "Copywriter drafting website content in a notebook beside a laptop"
              : inline[rel]?.alt,
  };
}
await writeFile(inlinePath, `${JSON.stringify(inline, null, 2)}\n`);