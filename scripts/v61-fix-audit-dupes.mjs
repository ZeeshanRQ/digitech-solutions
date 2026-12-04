#!/usr/bin/env node
/** Fix remaining near-dup pairs under pHash≤12 / dHash≤10 after v61. */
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
  return { sourceId, from: "v61-fix-audit-dupes.mjs" };
}

async function unsplash(rel, photoId, w, h, sourceId) {
  const url = `https://images.unsplash.com/${photoId}?w=${w}&h=${h}&fit=crop&q=85&fm=jpg`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${rel} ${photoId} ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  const dest = path.join(IMG, rel);
  await mkdir(path.dirname(dest), { recursive: true });
  await sharp(buf).resize(w, h, { fit: "cover" }).webp({ quality: 82 }).toFile(dest);
  return { sourceId, from: "v61-fix-audit-dupes.mjs" };
}

const jobs = [
  ["services/ai-chatbots-whatsapp-automation/inline-1.webp", "pexels", 7659466, 640, 400, "pexels-7659466-v61a-wa-inline1"],
  ["services/content-writing/inline-2.webp", "pexels", 8511933, 640, 400, "pexels-8511933-v61a-cw2"],
  ["services/qa-test-automation/inline-1.webp", "pexels", 34804018, 640, 400, "pexels-34804018-v61a-qa1"],
  ["services/ai-development-integration/inline-3.webp", "pexels", 16037280, 640, 400, "pexels-16037280-v61a-ai3"],
  ["services/hub/ai-development-integration.webp", "pexels", 17485702, 1200, 750, "pexels-17485702-v61a-hub-aidev"],
  ["blog/ai-marketing-cover.webp", "pexels", 8439114, 1200, 630, "pexels-8439114-v61a-blog-ai-mkt"],
  ["blog/chatgpt-vs-custom-cover.webp", "pexels", 8439122, 1200, 630, "pexels-8439122-v61a-blog-chatgpt"],
  ["blog/gohighlevel-vs-hubspot-cover.webp", "pexels", 7414948, 1200, 630, "pexels-7414948-v61a-blog-ghl"],
  ["blog/website-essentials-cover.webp", "unsplash", "photo-1460925895917-afdab827c52f", 1200, 630, "photo-1460925895917-v61a-blog-web"],
  ["news-fallback/social-3.webp", "pexels", 6195293, 800, 450, "pexels-6195293-v61a-news-social3"],
  ["services/hub/custom-web-apps-saas.webp", "pexels", 1181677, 1200, 750, "pexels-1181677-v61a-hub-saas"],
  ["services/n8n-automation.webp", "unsplash", "photo-1517077304055-6e89abbf09b0", 800, 533, "photo-1517077304055-v61a-n8n-card"],
];

for (const [rel, kind, idOrPhoto, w, h, sid] of jobs) {
  sources[rel] =
    kind === "pexels"
      ? await pexels(rel, idOrPhoto, w, h, sid)
      : await unsplash(rel, idOrPhoto, w, h, sid);
  console.log("ok", rel);
}

await writeFile(sourcesPath, `${JSON.stringify(sources, null, 2)}\n`);

const inlinePath = path.join(IMG, "services/inline-sources.json");
const inline = JSON.parse(await readFile(inlinePath, "utf8"));
for (const rel of [
  "services/ai-chatbots-whatsapp-automation/inline-1.webp",
  "services/content-writing/inline-2.webp",
  "services/qa-test-automation/inline-1.webp",
  "services/ai-development-integration/inline-3.webp",
]) {
  if (sources[rel]) inline[rel] = { ...inline[rel], sourceId: sources[rel].sourceId };
}
await writeFile(inlinePath, `${JSON.stringify(inline, null, 2)}\n`);