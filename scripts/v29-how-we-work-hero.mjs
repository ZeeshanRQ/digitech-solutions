#!/usr/bin/env node
import { mkdir } from "fs/promises";
import sharp from "sharp";
import path from "path";
import { fileURLToPath } from "url";

const IMG = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "public/images");
const out = path.join(IMG, "sections/how-we-work-hero.webp");
await mkdir(path.dirname(out), { recursive: true });
const url =
  "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&h=900&fit=crop&q=85&auto=format";
const res = await fetch(url);
if (!res.ok) throw new Error(res.status);
const buf = Buffer.from(await res.arrayBuffer());
await sharp(buf).resize(1200, 900, { fit: "cover" }).webp({ quality: 82 }).toFile(out);
console.log("ok", out);