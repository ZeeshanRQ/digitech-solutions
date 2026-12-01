#!/usr/bin/env node
/** One-time / maintainer: download Pexels photos into public/images/news-fallback/ */
import { mkdir, writeFile } from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";
import sharp from "sharp";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, "public/images/news-fallback");
const MANIFEST = path.join(OUT, "sources.json");

const TOPICS = {
  seo: [
    ["https://images.pexels.com/photos/6476589/pexels-photo-6476589.jpeg", "pexels-6476589-news"],
    ["https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg", "pexels-590022-news"],
    ["https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg", "pexels-265087-news"],
    ["https://images.pexels.com/photos/7567537/pexels-photo-7567537.jpeg", "pexels-7567537-news"],
    ["https://images.pexels.com/photos/669610/pexels-photo-669610.jpeg", "pexels-669610-news-seo5"],
  ],
  social: [
    ["https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg", "pexels-267350-news"],
    ["https://images.pexels.com/photos/1438072/pexels-photo-1438072.jpeg", "pexels-1438072-news-social2"],
    ["https://images.pexels.com/photos/1438081/pexels-photo-1438081.jpeg", "pexels-1438081-news"],
    ["https://images.pexels.com/photos/5474294/pexels-photo-5474294.jpeg", "pexels-5474294-news"],
    ["https://images.pexels.com/photos/147413/twitter-facebook-together-exchange-of-information-147413.jpeg", "pexels-147413-news"],
  ],
  google: [
    ["https://images.pexels.com/photos/16368540/pexels-photo-16368540.jpeg", "pexels-16368540-news-google1"],
    ["https://images.pexels.com/photos/4050287/pexels-photo-4050287.jpeg", "pexels-4050287-news-google2"],
    ["https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg", "pexels-3184292-news"],
    ["https://images.pexels.com/photos/2861984/pexels-photo-2861984.jpeg", "pexels-2861984-news-google4"],
    ["https://images.pexels.com/photos/3183172/pexels-photo-3183172.jpeg", "pexels-3183172-news"],
  ],
  ai: [
    ["https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg", "pexels-8386440-news"],
    ["https://images.pexels.com/photos/4974915/pexels-photo-4974915.jpeg", "pexels-4974915-news"],
    ["https://images.pexels.com/photos/7567444/pexels-photo-7567444.jpeg", "pexels-7567444-news"],
    ["https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg", "pexels-3861969-news"],
    ["https://images.pexels.com/photos/8294605/pexels-photo-8294605.jpeg", "pexels-8294605-news"],
  ],
  web: [
    ["https://images.pexels.com/photos/1181677/pexels-photo-1181677.jpeg", "pexels-1181677-news"],
    ["https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg", "pexels-196644-news"],
    ["https://images.pexels.com/photos/546819/pexels-photo-546819.jpeg", "pexels-546819-news-web3"],
    ["https://images.pexels.com/photos/577585/pexels-photo-577585.jpeg", "pexels-577585-news"],
    ["https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg", "pexels-1181263-news"],
  ],
  marketing: [
    ["https://images.pexels.com/photos/7688336/pexels-photo-7688336.jpeg", "pexels-7688336-news"],
    ["https://images.pexels.com/photos/5632402/pexels-photo-5632402.jpeg", "pexels-5632402-news"],
    ["https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg", "pexels-3183150-news"],
    ["https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg", "pexels-3184291-news"],
    ["https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg", "pexels-3184418-news-marketing5"],
  ],
};

await mkdir(OUT, { recursive: true });
const manifest = {};

for (const [topic, rows] of Object.entries(TOPICS)) {
  let n = 1;
  for (const [url, sourceId] of rows) {
    const dest = path.join(OUT, `${topic}-${n}.webp`);
    const res = await fetch(url);
    if (!res.ok) throw new Error(`Failed ${url}: ${res.status}`);
    const buf = Buffer.from(await res.arrayBuffer());
    await sharp(buf).resize(800, 450, { fit: "cover" }).webp({ quality: 82 }).toFile(dest);
    manifest[`news-fallback/${topic}-${n}.webp`] = { sourceId, sourceUrl: url };
    n++;
  }
}

await writeFile(MANIFEST, `${JSON.stringify(manifest, null, 2)}\n`);
console.log("Wrote news fallback images to", OUT);