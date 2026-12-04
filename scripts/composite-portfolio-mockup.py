#!/usr/bin/env python3
"""Perspective-composite UI PNG onto stock photo → 1280×800 PNG."""
from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path

import cv2
import numpy as np
from PIL import Image, ImageFilter, ImageOps

sys.path.insert(0, str(Path(__file__).resolve().parent))
from detect_screen_quad import quad_from_bgr  # noqa: E402


def load_canvas_photo(
    path: Path,
    w: int,
    h: int,
    *,
    focus_x: float = 0.5,
    focus_y: float = 0.5,
    zoom: float = 1.0,
) -> np.ndarray:
    img = Image.open(path).convert("RGB")
    iw, ih = img.size
    scale = max(w / iw, h / ih) * zoom
    nw, nh = int(iw * scale), int(ih * scale)
    img = img.resize((nw, nh), Image.Resampling.LANCZOS)
    cx = int(focus_x * nw)
    cy = int(focus_y * nh)
    left = max(0, min(cx - w // 2, nw - w))
    top = max(0, min(cy - h // 2, nh - h))
    img = img.crop((left, top, left + w, top + h))
    if img.size != (w, h):
        img = ImageOps.fit(img, (w, h), method=Image.Resampling.LANCZOS)
    return cv2.cvtColor(np.array(img), cv2.COLOR_RGB2BGR)


def mask_screen(base_bgr: np.ndarray, quad: list[float], *, fill: tuple[int, int, int] = (6, 7, 9)) -> None:
    pts = np.array(quad, dtype=np.float32).reshape(4, 2).astype(np.int32)
    cv2.fillConvexPoly(base_bgr, pts, fill)


def pad_ui_to_quad_aspect(ui_np: np.ndarray, quad: list[float]) -> np.ndarray:
    pts = np.array(quad, dtype=np.float32).reshape(4, 2)
    top = float(np.linalg.norm(pts[1] - pts[0]))
    side = float(np.linalg.norm(pts[3] - pts[0]))
    if top <= 1 or side <= 1:
        return ui_np
    target_aspect = top / side
    h, w = ui_np.shape[:2]
    ui_aspect = w / h
    if abs(ui_aspect - target_aspect) < 0.04:
        return ui_np
    if ui_aspect < target_aspect:
        new_w = max(w, int(round(h * target_aspect)))
        pad_l = (new_w - w) // 2
        pad_r = new_w - w - pad_l
        return cv2.copyMakeBorder(ui_np, 0, 0, pad_l, pad_r, cv2.BORDER_CONSTANT, value=(255, 255, 255, 255))
    new_h = max(h, int(round(w / target_aspect)))
    pad_t = (new_h - h) // 2
    pad_b = new_h - h - pad_t
    return cv2.copyMakeBorder(ui_np, pad_t, pad_b, 0, 0, cv2.BORDER_CONSTANT, value=(255, 255, 255, 255))


def warp_ui_onto(
    base_bgr: np.ndarray,
    ui_path: Path,
    quad: list[float],
    *,
    opacity: float = 1.0,
    blur_ui: float = 0.0,
) -> np.ndarray:
    ui = Image.open(ui_path).convert("RGBA")
    if blur_ui > 0:
        ui = ui.filter(ImageFilter.GaussianBlur(radius=blur_ui))
    ui_np = cv2.cvtColor(np.array(ui), cv2.COLOR_RGBA2BGRA)
    ui_np = pad_ui_to_quad_aspect(ui_np, quad)
    h, w = ui_np.shape[:2]
    src = np.float32([[0, 0], [w, 0], [w, h], [0, h]])
    dst = np.float32(
        [
            [quad[0], quad[1]],
            [quad[2], quad[3]],
            [quad[4], quad[5]],
            [quad[6], quad[7]],
        ]
    )
    m = cv2.getPerspectiveTransform(src, dst)
    warped = cv2.warpPerspective(
        ui_np,
        m,
        (base_bgr.shape[1], base_bgr.shape[0]),
        flags=cv2.INTER_LANCZOS4,
        borderMode=cv2.BORDER_CONSTANT,
        borderValue=(0, 0, 0, 0),
    )
    # Opaque fill so rounded UI capture corners do not reveal the photo underneath.
    alpha = warped[:, :, 3]
    warped[alpha > 8, 3] = 255
    warped[:, :, 3] = np.clip(warped[:, :, 3].astype(np.float32) * opacity, 0, 255).astype(np.uint8)

    overlay = warped.copy()
    pts = dst.astype(np.int32)
    glare = np.zeros_like(overlay)
    cv2.fillConvexPoly(glare, pts, (255, 255, 255, 36))
    glare = cv2.GaussianBlur(glare, (35, 35), 0)
    overlay = cv2.addWeighted(overlay, 1.0, glare, 0.22, 0)

    edge = np.zeros(base_bgr.shape[:2], dtype=np.uint8)
    cv2.fillConvexPoly(edge, pts, 255)
    inner = cv2.erode(edge, np.ones((7, 7), np.uint8), iterations=1)
    edge_mask = cv2.subtract(edge, inner)
    edge_mask = cv2.GaussianBlur(edge_mask, (5, 5), 0)
    shadow = np.zeros_like(overlay)
    shadow[:, :, 3] = (edge_mask.astype(np.float32) * 0.45).astype(np.uint8)

    base_rgba = cv2.cvtColor(base_bgr, cv2.COLOR_BGR2BGRA)
    for layer in (overlay, shadow):
        base_rgba = alpha_blend(base_rgba, layer)
    hole_mask = np.zeros(base_bgr.shape[:2], dtype=np.uint8)
    cv2.fillConvexPoly(hole_mask, pts, 255)
    inside = hole_mask > 0
    low_alpha = inside & (base_rgba[:, :, 3] < 220)
    base_rgba[low_alpha, :3] = overlay[low_alpha, :3]
    base_rgba[low_alpha, 3] = 255
    return cv2.cvtColor(base_rgba, cv2.COLOR_BGRA2BGR)


def alpha_blend(bg: np.ndarray, fg: np.ndarray) -> np.ndarray:
    bg_f = bg.astype(np.float32)
    fg_f = fg.astype(np.float32)
    a = fg_f[:, :, 3:4] / 255.0
    out = fg_f[:, :, :3] * a + bg_f[:, :, :3] * (1 - a)
    out_a = np.clip(fg_f[:, :, 3:4] + bg_f[:, :, 3:4] * (1 - a), 0, 255)
    return np.dstack([out, out_a]).astype(np.uint8)


def resolve_quad(screen: dict, bgr: np.ndarray, project: dict) -> list[float]:
    if "quad" in screen and not screen.get("autoQuad"):
        return screen["quad"]
    mode = screen.get("autoQuad", "dark")
    scale = float(screen.get("quadScale", project.get("quadScale", 1.008)))
    focus = project.get("focus", [0.5, 0.5])
    crop_frac = screen.get("quadCrop", project.get("quadCrop"))
    quad = quad_from_bgr(
        bgr,
        mode,
        scale=scale,
        focus_x=float(focus[0]),
        focus_y=float(focus[1]),
        crop_frac=float(crop_frac) if crop_frac is not None else None,
    )
    if quad is None:
        raise RuntimeError(f"Could not detect screen quad ({mode})")
    return quad


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("slug")
    ap.add_argument("--config", required=True)
    ap.add_argument("--photo", required=True)
    ap.add_argument("--ui-dir", required=True)
    ap.add_argument("--out", required=True)
    ap.add_argument("--debug-quad", default="")
    args = ap.parse_args()

    cfg = json.loads(Path(args.config).read_text())
    w, h = cfg["canvas"]["width"], cfg["canvas"]["height"]
    project = cfg["projects"][args.slug]
    focus = project.get("focus", [0.5, 0.5])
    base = load_canvas_photo(
        Path(args.photo),
        w,
        h,
        focus_x=float(focus[0]),
        focus_y=float(focus[1]),
        zoom=float(project.get("zoom", 1.0)),
    )
    if args.debug_quad:
        cv2.imwrite(args.debug_quad, base)

    canvas_tmp = Path(args.out).with_suffix(".canvas.jpg")
    cv2.imwrite(str(canvas_tmp), base)

    for i, screen in enumerate(project["screens"]):
        ui_slug = screen["uiSlug"]
        ui_path = Path(args.ui_dir) / ui_slug / f"screen-{i}.png"
        if not ui_path.is_file():
            raise FileNotFoundError(ui_path)
        quad = resolve_quad(screen, base, project)
        mask_fill = (250, 250, 252) if screen.get("autoQuad") == "bright" else (5, 5, 7)
        mask_screen(base, quad, fill=mask_fill)
        if args.debug_quad:
            pts = np.array(quad, dtype=np.int32).reshape(4, 2)
            dbg = cv2.imread(args.debug_quad)
            cv2.polylines(dbg, [pts], True, (80, 220, 120), 2)
            cv2.imwrite(args.debug_quad, dbg)
        base = warp_ui_onto(
            base,
            ui_path,
            quad,
            opacity=float(screen.get("opacity", 1.0)),
            blur_ui=float(screen.get("blurUi", 0)),
        )

    out_path = Path(args.out)
    out_path.parent.mkdir(parents=True, exist_ok=True)
    cv2.imwrite(str(out_path), base, [cv2.IMWRITE_PNG_COMPRESSION, 3])
    canvas_tmp.unlink(missing_ok=True)
    print("wrote", out_path)


if __name__ == "__main__":
    main()