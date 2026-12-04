#!/usr/bin/env node
import { mkdir, readFile, writeFile } from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";
import sharp from "sharp";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const IMG = path.join(ROOT, "public/images");
const sources = JSON.parse(await readFile(path.join(ROOT, "scripts/image-sources.json"), "utf8"));

async function pexels(rel, id, w, h, sourceId) {
  const url = `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}&h=${h}&fit=crop`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${rel} ${id} ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  const dest = path.join(IMG, rel);
  await mkdir(path.dirname(dest), { recursive: true });
  await sharp(buf).resize(w, h, { fit: "cover" }).webp({ quality: 82 }).toFile(dest);
  return { sourceId, from: "v61-fix-round2.mjs" };
}

async function unsplash(rel, photoId, w, h, sourceId) {
  const url = `https://images.unsplash.com/${photoId}?w=${w}&h=${h}&fit=crop&q=85&fm=jpg`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${rel} ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  const dest = path.join(IMG, rel);
  await mkdir(path.dirname(dest), { recursive: true });
  await sharp(buf).resize(w, h, { fit: "cover" }).webp({ quality: 82 }).toFile(dest);
  return { sourceId, from: "v61-fix-round2.mjs" };
}

const rows = [
  ["services/content-writing/inline-2.webp", "pexels", 8811478, 640, 400, "pexels-8811478-v61b-cw2"],
  ["services/content-writing/inline-3.webp", "pexels", 590022, 640, 400, "pexels-590022-v61b-cw3"],
  ["services/qa-test-automation/inline-1.webp", "pexels", 270557, 640, 400, "pexels-270557-v61b-qa1"],
  ["services/ai-development-integration/inline-3.webp", "pexels", 8438996, 640, 400, "pexels-8438996-v61b-ai3"],
  ["news-fallback/social-3.webp", "pexels", 6347979, 800, 450, "pexels-6347979-v61b-news-social3"],
  ["news-fallback/ai-2.webp", "pexels", 4974915, 800, 450, "pexels-4974915-v61b-news-ai2"],
  ["news-fallback/ai-4.webp", "pexels", 8439102, 800, 450, "pexels-8439102-v61b-news-ai4"],
  ["blog/ai-marketing-cover.webp", "pexels", 8294382, 1200, 630, "pexels-8294382-v61b-blog-ai-mkt"],
  ["blog/chatgpt-vs-custom-cover.webp", "pexels", 8439097, 1200, 630, "pexels-8439097-v61b-blog-chatgpt"],
  ["blog/website-essentials-cover.webp", "unsplash", "photo-1498050108023-c5249f4df085", 1200, 630, "photo-1498050108023-v61b-blog-web"],
  ["services/hub/custom-web-apps-saas.webp", "pexels", 1779487, 1200, 750, "pexels-1779487-v61b-hub-saas"],
];

for (const [rel, kind, id, w, h, sid] of rows) {
  sources[rel] = kind === "pexels" ? await pexels(rel, id, w, h, sid) : await unsplash(rel, id, w, h, sid);
  console.log("ok", rel);
}

await writeFile(path.join(ROOT, "scripts/image-sources.json"), `${JSON.stringify(sources, null, 2)}\n`);

const inline = JSON.parse(await readFile(path.join(IMG, "services/inline-sources.json"), "utf8"));
for (const rel of rows.map((r) => r[0]).filter((r) => r.includes("/inline-"))) {
  inline[rel] = { ...inline[rel], sourceId: sources[rel].sourceId };
}
await writeFile(path.join(IMG, "services/inline-sources.json"), `${JSON.stringify(inline, null, 2)}\n`);

await writeFile(
  path.join(ROOT, "public/images/news-fallback/sources.json"),
  `${JSON.stringify(
    Object.fromEntries(
      Object.entries(sources)
        .filter(([k]) => k.startsWith("news-fallback/"))
        .map(([k, v]) => [k, { sourceId: v.sourceId, topic: k.split("/")[1].split("-")[0] }]),
    ),
    null,
    2,
  )}\n`,
);