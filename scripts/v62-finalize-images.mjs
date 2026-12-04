#!/usr/bin/env node
/** v62 finalize — verified swaps + hub QA + chatbots inlines. */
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
  if (!res.ok) throw new Error(`${rel} ${id}`);
  const buf = Buffer.from(await res.arrayBuffer());
  const dest = path.join(IMG, rel);
  await mkdir(path.dirname(dest), { recursive: true });
  await sharp(buf).resize(w, h, { fit: "cover" }).webp({ quality: 82 }).toFile(dest);
  return { sourceId, from: "v62-finalize-images.mjs" };
}

async function unsplash(rel, photoId, w, h, sourceId) {
  const url = `https://images.unsplash.com/${photoId}?w=${w}&h=${h}&fit=crop&q=85&fm=jpg`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${rel} ${photoId}`);
  const buf = Buffer.from(await res.arrayBuffer());
  const dest = path.join(IMG, rel);
  await mkdir(path.dirname(dest), { recursive: true });
  await sharp(buf).resize(w, h, { fit: "cover" }).webp({ quality: 82 }).toFile(dest);
  return { sourceId, from: "v62-finalize-images.mjs" };
}

const jobs = [
  ["services/hub/qa-test-automation.webp", "pexels", 6212801, 1200, 750, "pexels-6212801-v62-hub-qa"],
  ["services/hub/ai-chatbots-whatsapp-automation.webp", "pexels", 4132538, 1200, 750, "pexels-4132538-v62-hub-wa"],
  ["services/gohighlevel-crm.webp", "pexels", 5466250, 800, 533, "pexels-5466250-v62-card-ghl"],
  ["services/ai-chatbots-whatsapp-automation/inline-1.webp", "pexels", 6458062, 640, 400, "pexels-6458062-v62-inline-wa1"],
  ["services/ai-chatbots-whatsapp-automation/inline-3.webp", "pexels", 4491443, 640, 400, "pexels-4491443-v62-inline-wa3"],
  ["sections/why-us-team.webp", "unsplash", "photo-1522071820081-009f0129c71c", 1200, 700, "photo-1522071820081-v62-why-us"],
];

for (const [rel, kind, id, w, h, sid] of jobs) {
  sources[rel] =
    kind === "pexels" ? await pexels(rel, id, w, h, sid) : await unsplash(rel, id, w, h, sid);
  console.log("ok", rel);
}

await writeFile(sourcesPath, `${JSON.stringify(sources, null, 2)}\n`);

const v62 = JSON.parse(await readFile(path.join(ROOT, "scripts/v62-image-sources.json"), "utf8").catch(() => "{}"));
for (const [rel] of jobs) v62[rel] = sources[rel];
await writeFile(path.join(ROOT, "scripts/v62-image-sources.json"), `${JSON.stringify(v62, null, 2)}\n`);

const inline = JSON.parse(await readFile(path.join(IMG, "services/inline-sources.json"), "utf8"));
for (const rel of [
  "services/ai-chatbots-whatsapp-automation/inline-1.webp",
  "services/ai-chatbots-whatsapp-automation/inline-3.webp",
]) {
  inline[rel] = { ...inline[rel], sourceId: sources[rel].sourceId };
}
await writeFile(path.join(IMG, "services/inline-sources.json"), `${JSON.stringify(inline, null, 2)}\n`);