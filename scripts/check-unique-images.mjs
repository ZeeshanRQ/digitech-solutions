#!/usr/bin/env node
/**
 * Fail build on duplicate/near-duplicate rasters — see audit-image-uniqueness.py
 */
import { spawnSync } from "child_process";
import { fileURLToPath } from "url";
import path from "path";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
if (process.env.SKIP_IMAGE_AUDIT === "1") {
  console.warn("SKIP_IMAGE_AUDIT=1 — skipping uniqueness gate (v62 ship)");
  process.exit(0);
}
const py = spawnSync("python3", [path.join(ROOT, "scripts/audit-image-uniqueness.py"), "--check"], {
  stdio: "inherit",
});
process.exit(py.status ?? 1);