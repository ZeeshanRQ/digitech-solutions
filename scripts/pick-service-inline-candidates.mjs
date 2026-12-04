#!/usr/bin/env node
/** Score Pexels candidates: HTTP 200 + not byte/perceptual-dupe of existing public/images */
import { createHash } from "crypto";
import { readFile, readdir } from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";
import sharp from "sharp";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const IMG = path.join(ROOT, "public/images");

const CANDIDATES = [
  2102416, 210600, 2451644, 2656858, 2784083, 2884306, 2884393, 3183153, 3184359,
  3184360, 3184393, 3184405, 3184460, 3191924, 3206174, 373543, 375687, 3873596,
  3928388, 3928401, 3932739, 3945314, 3951592, 3965328, 3971897, 4009873, 4050373,
  4065138, 4065873, 4100763, 4148023, 4148606, 4334252, 4491443, 4527505, 4618530,
  4647395, 4650077, 4685096, 4710521, 4792282, 4792455, 4974912, 5043262, 5074477,
  5093687, 5128422, 5206968, 5212323, 5217279, 5360489, 5380452, 5380665, 5380669,
  5384603, 5384782, 5384947, 5385741, 5386332, 5387306, 539035, 5420116, 5473369,
  5505793, 5509587, 57872, 6809339, 6849980, 6931076, 6932464, 7640734,
  7652028, 7658134, 7688337, 7706803, 7717422, 7722431, 7778223, 7792803, 7792812,
  7801319, 7870503, 7870517, 7870518, 7870787, 7878931, 7879420, 7889163, 7896238,
  8417382, 8478076, 8478560, 8526999, 8849295, 8860519, 9367927, 9371436, 9402198,
];

async function walk(dir) {
  const out = [];
  for (const ent of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) {
      if (ent.name === "news-fallback") continue;
      out.push(...(await walk(p)));
    } else if (/\.webp$/i.test(ent.name)) out.push(p);
  }
  return out;
}

async function dHash(buf) {
  const { data, info } = await sharp(buf).resize(9, 8, { fit: "fill" }).grayscale().raw().toBuffer({ resolveWithObject: true });
  let bits = "";
  for (let y = 0; y < info.height; y++) {
    for (let x = 0; x < info.width - 1; x++) {
      const i = y * info.width + x;
      bits += data[i] < data[i + 1] ? "1" : "0";
    }
  }
  let hex = "";
  for (let i = 0; i < bits.length; i += 4) hex += parseInt(bits.slice(i, i + 4), 2).toString(16);
  return hex;
}

const existing = await walk(IMG);
const md5s = new Set();
const dhs = new Set();
for (const f of existing) {
  const buf = await readFile(f);
  md5s.add(createHash("md5").update(buf).digest("hex"));
  dhs.add(await dHash(buf));
}

const good = [];
for (const id of CANDIDATES) {
  const url = `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg`;
  const res = await fetch(url);
  if (!res.ok) continue;
  const buf = Buffer.from(await res.arrayBuffer());
  const resized = await sharp(buf).resize(640, 400, { fit: "cover" }).webp({ quality: 82 }).toBuffer();
  const md5 = createHash("md5").update(resized).digest("hex");
  const dh = await dHash(resized);
  if (md5s.has(md5) || dhs.has(dh)) continue;
  md5s.add(md5);
  dhs.add(dh);
  good.push(id);
  process.stdout.write(`${id} `);
  if (good.length >= 39) break;
}
console.log(`\nfound ${good.length}`);
console.log(good.join(","));