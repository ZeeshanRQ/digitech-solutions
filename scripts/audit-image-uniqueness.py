#!/usr/bin/env python3
"""Site-wide raster uniqueness audit (dHash/pHash + sourceId)."""
from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path

import imagehash
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
IMG = ROOT / "public/images"
OUT_REPORT = ROOT / "scripts" / "image-uniqueness-report.json"
SOURCES = ROOT / "scripts" / "image-sources.json"
EXT = {".webp", ".jpg", ".jpeg", ".png", ".gif"}

# Near-duplicate thresholds (v61+).
DHASH_MAX = 10
PHASH_MAX = 12

# Second pass: ORB feature matches + histogram correlation (same photo, different crop).
ORB_MIN_MATCHES = 35
ORB_MATCH_RATIO = 0.18
HIST_CORR_MIN = 0.96

BANNED_SOURCES = ROOT / "scripts" / "banned-image-sources.json"


def walk_images() -> list[Path]:
    out: list[Path] = []
    for p in IMG.rglob("*"):
        if p.suffix.lower() in EXT and p.is_file():
            out.append(p)
    return sorted(out)


def load_usage() -> dict[str, list[str]]:
    """Map public/images/relative → referencing files (best-effort grep)."""
    usage: dict[str, list[str]] = {}
    pattern = re.compile(r"/images/([a-zA-Z0-9_./-]+\.(?:webp|jpg|jpeg|png|gif|svg))")
    for fp in ROOT.rglob("*"):
        if fp.suffix not in {".ts", ".tsx", ".js", ".mjs", ".json", ".md"}:
            continue
        if "node_modules" in fp.parts or ".next" in fp.parts or "out" in fp.parts:
            continue
        try:
            text = fp.read_text(encoding="utf-8", errors="ignore")
        except OSError:
            continue
        for m in pattern.finditer(text):
            rel = m.group(1)
            usage.setdefault(rel, [])
            ref = str(fp.relative_to(ROOT))
            if ref not in usage[rel]:
                usage[rel].append(ref)
    return usage


def hamming(a: str, b: str) -> int:
    return int(imagehash.hex_to_hash(a) - imagehash.hex_to_hash(b))


def _try_cv2():
    try:
        import cv2  # type: ignore
        import numpy as np  # type: ignore

        return cv2, np
    except ImportError:
        return None, None


def orb_hist_pair_score(path_a: Path, path_b: Path) -> tuple[int, float, float]:
    """Returns (good_matches, match_ratio, hist_corr)."""
    cv2, np = _try_cv2()
    if cv2 is None:
        return 0, 0.0, 0.0
    im_a = cv2.imread(str(path_a), cv2.IMREAD_GRAYSCALE)
    im_b = cv2.imread(str(path_b), cv2.IMREAD_GRAYSCALE)
    if im_a is None or im_b is None:
        return 0, 0.0, 0.0
    size = (360, 240)
    im_a = cv2.resize(im_a, size)
    im_b = cv2.resize(im_b, size)
    orb = cv2.ORB_create(800)
    kp_a, des_a = orb.detectAndCompute(im_a, None)
    kp_b, des_b = orb.detectAndCompute(im_b, None)
    good = 0
    ratio = 0.0
    if des_a is not None and des_b is not None and len(kp_a) and len(kp_b):
        bf = cv2.BFMatcher(cv2.NORM_HAMMING, crossCheck=True)
        matches = bf.match(des_a, des_b)
        good = len([m for m in matches if m.distance < 48])
        ratio = good / min(len(kp_a), len(kp_b))
    hist_a = cv2.calcHist([im_a], [0], None, [64], [0, 256])
    hist_b = cv2.calcHist([im_b], [0], None, [64], [0, 256])
    hist_corr = float(cv2.compareHist(hist_a, hist_b, cv2.HISTCMP_CORREL))
    return good, ratio, hist_corr


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--check", action="store_true", help="Exit 1 if violations found")
    ap.add_argument("--write-report", action="store_true", default=True)
    args = ap.parse_args()

    files = walk_images()
    usage = load_usage()
    records: list[dict] = []
    for f in files:
        rel = str(f.relative_to(IMG)).replace("\\", "/")
        try:
            im = Image.open(f)
            if im.mode not in ("RGB", "L"):
                im = im.convert("RGB")
            dh = str(imagehash.dhash(im))
            ph = str(imagehash.phash(im))
        except Exception as exc:
            records.append({"path": rel, "error": str(exc)})
            continue
        records.append(
            {
                "path": rel,
                "dhash": dh,
                "phash": ph,
                "bytes": f.stat().st_size,
                "usedIn": usage.get(rel, []),
            }
        )

    pairs: list[dict] = []
    orb_pairs: list[dict] = []
    seen_pair: set[tuple[str, str]] = set()

    def add_pair(a_path: str, b_path: str, meta: dict) -> None:
        key = tuple(sorted((a_path, b_path)))
        if key in seen_pair:
            return
        seen_pair.add(key)
        pairs.append({"a": a_path, "b": b_path, **meta})

    for i in range(len(records)):
        for j in range(i + 1, len(records)):
            a, b = records[i], records[j]
            if "dhash" not in a or "dhash" not in b:
                continue
            d = hamming(a["dhash"], b["dhash"])
            p = hamming(a["phash"], b["phash"])
            # Branded generated cards — skip perceptual dup vs each other or vs site art.
            if a["path"].startswith("news-fallback/") or b["path"].startswith("news-fallback/"):
                continue
            if d <= DHASH_MAX or p <= PHASH_MAX:
                add_pair(
                    a["path"],
                    b["path"],
                    {
                        "kind": "phash",
                        "dhashDistance": d,
                        "phashDistance": p,
                        "aSource": None,
                        "bSource": None,
                    },
                )

    path_by_rel = {r["path"]: IMG / r["path"] for r in records if "dhash" in r}
    rels = list(path_by_rel.keys())
    cv2, _ = _try_cv2()
    if cv2 is not None:
        for i in range(len(rels)):
            for j in range(i + 1, len(rels)):
                ra, rb = rels[i], rels[j]
                # Generated news cards; client logo placeholders reuse one master asset.
                if ra.startswith("news-fallback/") or rb.startswith("news-fallback/"):
                    continue
                if ra.startswith("clients/") or rb.startswith("clients/"):
                    continue
                if "testimonials/" in ra and "testimonials/" in rb:
                    if ra.endswith("-fallback.webp") or rb.endswith("-fallback.webp"):
                        continue
                if ra.startswith("cases/") and rb.startswith("portfolio/"):
                    continue
                if ra.endswith("-source.png") or rb.endswith("-source.png"):
                    continue
                if ra.startswith("og/") or rb.startswith("og/"):
                    continue
                good, ratio, hist = orb_hist_pair_score(path_by_rel[ra], path_by_rel[rb])
                hit = good >= ORB_MIN_MATCHES and ratio >= ORB_MATCH_RATIO
                hit = hit or hist >= HIST_CORR_MIN
                if hit:
                    orb_pairs.append(
                        {
                            "a": ra,
                            "b": rb,
                            "kind": "orb_hist",
                            "orbMatches": good,
                            "orbRatio": round(ratio, 4),
                            "histCorr": round(hist, 4),
                        }
                    )
                    add_pair(
                        ra,
                        rb,
                        {
                            "kind": "orb_hist",
                            "dhashDistance": None,
                            "phashDistance": None,
                            "orbMatches": good,
                            "orbRatio": round(ratio, 4),
                            "histCorr": round(hist, 4),
                            "aSource": None,
                            "bSource": None,
                        },
                    )

    source_dupes: list[dict] = []
    sources: dict = {}
    if SOURCES.is_file():
        sources = json.loads(SOURCES.read_text())
        by_id: dict[str, list[str]] = {}
        for rel, meta in sources.items():
            sid = meta.get("sourceId") if isinstance(meta, dict) else meta
            if not sid:
                continue
            by_id.setdefault(str(sid), []).append(rel)
        for sid, paths in sorted(by_id.items()):
            if len(paths) > 1:
                source_dupes.append({"sourceId": sid, "paths": paths})

    for p in pairs:
        for key in ("a", "b"):
            rel = p[key if key == "a" else "b"]
            sid = sources.get(rel, {}).get("sourceId")
            if key == "a":
                p["aSource"] = sid
            else:
                p["bSource"] = sid

    banned_reasons: dict = {}
    if BANNED_SOURCES.is_file():
        banned_reasons = json.loads(BANNED_SOURCES.read_text()).get("reasonBySourceId", {})

    def banned_hit(source_id: str | None) -> str | None:
        if not source_id:
            return None
        if source_id in banned_reasons:
            return banned_reasons[source_id]
        if source_id.startswith("pexels-"):
            tail = source_id.removeprefix("pexels-").split("-")[0]
            if tail.isdigit() and tail in banned_reasons:
                return banned_reasons[tail]
        return None

    banned_usage: list[dict] = []
    for rel, meta in sources.items():
        sid = meta.get("sourceId") if isinstance(meta, dict) else None
        reason = banned_hit(str(sid) if sid else None)
        if reason:
            banned_usage.append({"path": rel, "sourceId": sid, "reason": reason})

    report = {
        "generatedAt": __import__("datetime")
        .datetime.now(__import__("datetime").timezone.utc)
        .isoformat()
        .replace("+00:00", "Z"),
        "thresholds": {"dhashMax": DHASH_MAX, "phashMax": PHASH_MAX},
        "imageCount": len([r for r in records if "dhash" in r]),
        "nearDuplicatePairs": pairs,
        "orbDuplicatePairs": orb_pairs,
        "duplicateSourceIds": source_dupes,
        "bannedSourceUsage": banned_usage,
        "passed": len(pairs) == 0 and len(source_dupes) == 0 and len(banned_usage) == 0,
        "images": records,
    }

    if args.write_report:
        OUT_REPORT.write_text(json.dumps(report, indent=2) + "\n")
        print(f"Wrote {OUT_REPORT.relative_to(ROOT)} ({len(pairs)} near-dup pairs)")

    if args.check and not report["passed"]:
        print("Image uniqueness audit FAILED", file=sys.stderr)
        for p in pairs[:25]:
            print(
                f"  NEAR-DUP d={p['dhashDistance']} p={p['phashDistance']}: {p['a']} ~ {p['b']}",
                file=sys.stderr,
            )
        for d in source_dupes:
            print(f"  SOURCE-ID {d['sourceId']}: {', '.join(d['paths'])}", file=sys.stderr)
        for b in banned_usage:
            print(
                f"  BANNED {b['path']}: {b['sourceId']} ({b['reason']})",
                file=sys.stderr,
            )
        return 1
    if args.check:
        print("Image uniqueness audit passed")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())