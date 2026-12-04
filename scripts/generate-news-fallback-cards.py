#!/usr/bin/env python3
"""Generate 30 branded news-fallback cards (no stock photos)."""
from __future__ import annotations

import json
import math
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public/images/news-fallback"
MANIFEST = OUT / "sources.json"

# Site palette (globals.css)
NAVY = (15, 41, 64)  # #0f2940 brand-900
CYAN = (34, 211, 238)  # #22d3ee accent-400
TEAL = (8, 145, 178)  # #0891b2 accent-600
MID = (26, 51, 73)  # #1a3344 brand-800

W, H = 800, 450

TOPICS = {
    "seo": "SEO",
    "google": "Google",
    "marketing": "Marketing",
    "social": "Social",
    "web": "Web",
    "ai": "AI",
}

# Per slot: gradient angle deg, accent pattern, icon kind
VARIANTS = [
    {"angle": 25, "pattern": "dots", "icon": "search"},
    {"angle": 110, "pattern": "lines", "icon": "chart"},
    {"angle": 200, "pattern": "grid", "icon": "nodes"},
    {"angle": 290, "pattern": "rings", "icon": "bolt"},
    {"angle": 155, "pattern": "waves", "icon": "code"},
]


def lerp(a: int, b: int, t: float) -> int:
    return int(a + (b - a) * t)


def gradient(angle_deg: float) -> Image.Image:
    img = Image.new("RGB", (W, H))
    px = img.load()
    rad = math.radians(angle_deg)
    cx, cy = W / 2, H / 2
    span = abs(W * math.cos(rad)) + abs(H * math.sin(rad))
    for y in range(H):
        for x in range(W):
            along = (x - cx) * math.cos(rad) + (y - cy) * math.sin(rad)
            t = (along / span) + 0.5
            t = max(0, min(1, t))
            c = (
                lerp(NAVY[0], CYAN[0], t * 0.85 + 0.1),
                lerp(NAVY[1], CYAN[1], t * 0.85 + 0.1),
                lerp(NAVY[2], TEAL[2], t * 0.9 + 0.05),
            )
            px[x, y] = c
    return img


def draw_pattern(draw: ImageDraw.ImageDraw, kind: str, variant: int) -> None:
    alpha = 40 + variant * 8
    col = (255, 255, 255, alpha)
    if kind == "dots":
        step = 28 + variant * 4
        for y in range(0, H, step):
            for x in range((variant * 7) % step, W, step):
                draw.ellipse([x, y, x + 4, y + 4], fill=(200, 245, 255))
    elif kind == "lines":
        for i in range(12 + variant):
            x0 = -50 + i * 70
            draw.line([(x0, 0), (x0 + 200, H)], fill=(120, 210, 230), width=2)
    elif kind == "grid":
        g = 36 + variant * 2
        for x in range(0, W, g):
            draw.line([(x, 0), (x, H)], fill=(100, 180, 200), width=1)
        for y in range(0, H, g):
            draw.line([(0, y), (W, y)], fill=(100, 180, 200), width=1)
    elif kind == "rings":
        for i in range(5):
            r = 60 + i * 45 + variant * 5
            draw.ellipse([W - r - 80, H // 2 - r, W - 80 + r, H // 2 + r], outline=(34, 211, 238), width=2)
    elif kind == "waves":
        import random

        random.seed(variant + 42)
        for band in range(8):
            y = 50 + band * 45
            pts = [(0, y)]
            for x in range(0, W + 40, 40):
                pts.append((x, y + random.randint(-12, 12)))
            pts.append((W, y))
            draw.line(pts, fill=(67, 232, 249), width=2)


def draw_icon(draw: ImageDraw.ImageDraw, kind: str, ox: int, oy: int, scale: float = 1.0) -> None:
    s = int(48 * scale)
    stroke = max(3, int(4 * scale))
    col = (240, 253, 255)
    accent = CYAN
    if kind == "search":
        draw.ellipse([ox, oy, ox + s, oy + s], outline=accent, width=stroke)
        draw.line([(ox + s - 4, oy + s - 4), (ox + s + 22, oy + s + 22)], fill=accent, width=stroke)
    elif kind == "chart":
        bw = s // 4
        for i, h in enumerate([0.35, 0.55, 0.8, 0.5]):
            x = ox + i * (bw + 8)
            bh = int(s * h)
            draw.rectangle([x, oy + s - bh, x + bw, oy + s], fill=col)
    elif kind == "nodes":
        pts = [(ox, oy + s // 2), (ox + s // 2, oy), (ox + s, oy + s // 2), (ox + s // 2, oy + s)]
        for a, b in [(0, 1), (1, 2), (2, 3), (3, 0), (0, 2)]:
            draw.line([pts[a], pts[b]], fill=accent, width=stroke)
        for p in pts:
            draw.ellipse([p[0] - 6, p[1] - 6, p[0] + 6, p[1] + 6], fill=col)
    elif kind == "bolt":
        draw.polygon(
            [(ox + s // 2, oy), (ox + s // 3, oy + s // 2), (ox + s // 2, oy + s // 2), (ox + s // 3, oy + s)],
            fill=accent,
        )
    elif kind == "code":
        draw.polygon([(ox, oy + s // 3), (ox + 18, oy), (ox + 18, oy + s // 4)], fill=col)
        draw.polygon([(ox + s - 18, oy + s * 2 // 3), (ox + s, oy + s - s // 4), (ox + s, oy + s)], fill=col)


def try_font(size: int) -> ImageFont.FreeTypeFont | ImageFont.ImageFont:
    for name in ("DejaVuSans-Bold.ttf", "DejaVuSans.ttf", "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"):
        try:
            return ImageFont.truetype(name, size)
        except OSError:
            continue
    return ImageFont.load_default()


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    manifest: dict = {}
    label_font = try_font(42)
    sub_font = try_font(18)

    for topic, label in TOPICS.items():
        for i, var in enumerate(VARIANTS, start=1):
            rel = f"news-fallback/{topic}-{i}.webp"
            img = gradient(var["angle"])
            overlay = Image.new("RGBA", (W, H), (0, 0, 0, 0))
            draw = ImageDraw.Draw(overlay)
            draw_pattern(draw, var["pattern"], i)
            img = Image.alpha_composite(img.convert("RGBA"), overlay).convert("RGB")
            draw = ImageDraw.Draw(img)
            draw_icon(draw, var["icon"], 56, H - 140, 1.15)
            draw.text((56, 48), label.upper(), fill=(240, 253, 255), font=label_font)
            draw.text((56, 100), f"Industry news · {topic}-{i}", fill=(165, 230, 250), font=sub_font)
            bar_w = 120 + i * 18
            draw.rounded_rectangle([W - bar_w - 48, 48, W - 48, 72], radius=8, fill=MID, outline=CYAN, width=2)
            dest = OUT / f"{topic}-{i}.webp"
            img.save(dest, "WEBP", quality=88, method=6)
            sid = f"generated-news-v62-{topic}-{i}"
            manifest[rel] = {"sourceId": sid, "topic": topic, "generated": True}
            print("wrote", rel)

    MANIFEST.write_text(json.dumps(manifest, indent=2) + "\n")
    print("manifest", MANIFEST)


if __name__ == "__main__":
    main()