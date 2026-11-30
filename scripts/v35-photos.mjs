#!/usr/bin/env node
/** v35 — full-stack service hero + AI development & integration (unique tech office imagery). */
import { mkdir } from "fs/promises";
import sharp from "sharp";
import path from "path";
import { fileURLToPath } from "url";

const IMG = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "public/images");

const pexelsJobs = [
  [
    "services/full-stack-web-development.webp",
    "https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg",
    800,
    533,
    "pexels-1181244",
  ],
  [
    "services/hub/full-stack-web-development.webp",
    "https://images.pexels.com/photos/4974915/pexels-photo-4974915.jpeg",
    1200,
    750,
    "pexels-4974915",
  ],
  [
    "services/ai-development-integration.webp",
    "https://images.pexels.com/photos/8439099/pexels-photo-8439099.jpeg",
    800,
    533,
    "pexels-8439099",
  ],
  [
    "services/hub/ai-development-integration.webp",
    "https://images.pexels.com/photos/7561355/pexels-photo-7561355.jpeg",
    1200,
    750,
    "pexels-7692623",
  ],
];

async function fetchWebp(rel, url, w, h) {
  const out = path.join(IMG, rel);
  await mkdir(path.dirname(out), { recursive: true });
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${rel}: ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  await sharp(buf).resize(w, h, { fit: "cover" }).webp({ quality: 82 }).toFile(out);
  console.log("ok", rel);
}

for (const [rel, url, w, h] of pexelsJobs) {
  await fetchWebp(rel, url, w, h);
}