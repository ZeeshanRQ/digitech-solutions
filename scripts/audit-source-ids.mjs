#!/usr/bin/env node
import { readFile, readdir } from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");

async function scanScripts() {
  const map = new Map();
  const dir = path.join(ROOT, "scripts");
  for (const name of await readdir(dir)) {
    if (!name.endsWith(".mjs") && !name.endsWith(".sh")) continue;
    const t = await readFile(path.join(dir, name), "utf8");
    for (const m of t.matchAll(
      /\["([^"]+\.webp)",\s*"(photo-[^"]+)"/g
    )) {
      map.set(m[1], { id: m[1].startsWith("photo") ? m[2] : m[2], from: name });
    }
    for (const m of t.matchAll(
      /fetch "https:\/\/images\.unsplash\.com\/(photo-[^?]+)[^"]*" "\$IMG\/([^"]+)"/g
    )) {
      map.set(m[2], { id: m[1], from: name });
    }
    for (const m of t.matchAll(
      /\["([^"]+\.webp)",\s*"https:\/\/images\.(?:unsplash|pexels)\.com\/[^"]*\/(photo-[^"?/]+|pexels-photo-\d+)/g
    )) {
      map.set(m[1], { id: m[2], from: name });
    }
  }
  return map;
}

const map = await scanScripts();
const byId = new Map();
for (const [rel, { id, from }] of map) {
  if (!byId.has(id)) byId.set(id, []);
  byId.get(id).push({ rel, from });
}
const dups = [...byId.entries()].filter(([, a]) => a.length > 1);
console.log("Mappings:", map.size, "Duplicate IDs:", dups.length);
for (const [id, arr] of dups.sort((a, b) => b[1].length - a[1].length)) {
  console.log("\n" + id);
  for (const x of arr) console.log("  " + x.rel + " (" + x.from + ")");
}