#!/usr/bin/env python3
"""Detect device screen quadrilateral on a 1280×800 canvas image."""
from __future__ import annotations

import json
import sys
from pathlib import Path

import cv2
import numpy as np
from PIL import Image, ImageOps


def order_points(pts: np.ndarray) -> np.ndarray:
    rect = np.zeros((4, 2), dtype=np.float32)
    s = pts.sum(axis=1)
    rect[0] = pts[np.argmin(s)]
    rect[2] = pts[np.argmax(s)]
    diff = np.diff(pts, axis=1)
    rect[1] = pts[np.argmin(diff)]
    rect[3] = pts[np.argmax(diff)]
    return rect


def _inset_quad(quad: np.ndarray, amount: float = 0.985) -> np.ndarray:
    center = quad.mean(axis=0)
    return center + (quad - center) * amount


def detect_dark_screen(bgr: np.ndarray) -> np.ndarray | None:
    gray = cv2.cvtColor(bgr, cv2.COLOR_BGR2GRAY)
    blur = cv2.GaussianBlur(gray, (5, 5), 0)
    h, w = gray.shape
    best = None
    best_area = 0
    for thresh in (40, 50, 60):
        mask = (blur < thresh).astype(np.uint8) * 255
        mask = cv2.morphologyEx(mask, cv2.MORPH_CLOSE, np.ones((11, 11), np.uint8))
        mask = cv2.morphologyEx(mask, cv2.MORPH_OPEN, np.ones((7, 7), np.uint8))
        contours, _ = cv2.findContours(mask, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
        for c in contours:
            area = cv2.contourArea(c)
            if area < w * h * 0.06:
                continue
            peri = cv2.arcLength(c, True)
            approx = cv2.approxPolyDP(c, 0.012 * peri, True)
            if len(approx) == 4 and area > best_area:
                best_area = area
                best = approx.reshape(4, 2)
    return best


def _valid_quad(box: np.ndarray | None) -> bool:
    if box is None or box.shape != (4, 2):
        return False
    area = cv2.contourArea(box.astype(np.float32))
    return area > 1200


def _quad_from_component(labels: np.ndarray, comp_i: int) -> np.ndarray | None:
    comp = (labels == comp_i).astype(np.uint8) * 255
    ys, xs = np.where(comp)
    if len(xs) < 32:
        return None
    coords = np.column_stack([xs, ys]).astype(np.float32)
    box = cv2.boxPoints(cv2.minAreaRect(coords))
    return box if _valid_quad(box) else None


def detect_bright_screen(
    bgr: np.ndarray,
    *,
    focus_x: float = 0.5,
    focus_y: float = 0.5,
    min_area: int = 8000,
    bright_thresh: int = 215,
) -> np.ndarray | None:
    gray = cv2.cvtColor(bgr, cv2.COLOR_BGR2GRAY)
    mask = (gray > bright_thresh).astype(np.uint8) * 255
    mask = cv2.morphologyEx(mask, cv2.MORPH_OPEN, np.ones((5, 5), np.uint8))
    h, w = gray.shape
    n, labels, stats, centroids = cv2.connectedComponentsWithStats(mask)
    tx = float(focus_x) * w
    ty = float(focus_y) * h
    best_i, best_score = -1, -1.0
    for i in range(1, n):
        a = stats[i, cv2.CC_STAT_AREA]
        if a < min_area:
            continue
        cx, cy = centroids[i]
        dist = float(np.hypot(cx - tx, cy - ty))
        score = float(a) / (1.0 + (dist / 90.0) ** 2)
        if score > best_score:
            best_score = score
            best_i = i
    if best_i < 0:
        return None
    return _quad_from_component(labels, best_i)


def detect_phone_screen(
    bgr: np.ndarray,
    *,
    focus_x: float = 0.5,
    focus_y: float = 0.5,
) -> np.ndarray | None:
    """Portrait phone display: score bright blobs near focus with aspect ~9:16."""
    gray = cv2.cvtColor(bgr, cv2.COLOR_BGR2GRAY)
    h, w = gray.shape
    for thresh in (170, 190, 210):
        mask = (gray > thresh).astype(np.uint8) * 255
        mask = cv2.morphologyEx(mask, cv2.MORPH_CLOSE, np.ones((7, 7), np.uint8))
        n, labels, stats, centroids = cv2.connectedComponentsWithStats(mask)
        tx = float(focus_x) * w
        ty = float(focus_y) * h
        best_box = None
        best_score = -1.0
        min_area = w * h * 0.02
        for i in range(1, n):
            a = stats[i, cv2.CC_STAT_AREA]
            if a < min_area or a > w * h * 0.45:
                continue
            box = _quad_from_component(labels, i)
            if box is None:
                continue
            rect = order_points(box.astype(np.float32))
            top = float(np.linalg.norm(rect[1] - rect[0]))
            side = float(np.linalg.norm(rect[3] - rect[0]))
            if side < 1 or top < 1:
                continue
            aspect = top / side
            if aspect < 1.15 or aspect > 2.4:
                continue
            cx, cy = centroids[i]
            dist = float(np.hypot(cx - tx, cy - ty))
            if dist > min(w, h) * 0.42:
                continue
            aspect_bonus = 1.0 - min(abs(aspect - 1.78), 0.55) / 0.55
            score = float(a) * (0.55 + 0.45 * aspect_bonus) / (1.0 + (dist / 70.0) ** 2)
            if score > best_score:
                best_score = score
                best_box = rect
        if best_box is not None:
            return best_box
    return None


def detect_laptop_screen(
    bgr: np.ndarray,
    *,
    focus_x: float = 0.5,
    focus_y: float = 0.5,
) -> np.ndarray | None:
    """Landscape laptop display (~3:2 to 16:10)."""
    gray = cv2.cvtColor(bgr, cv2.COLOR_BGR2GRAY)
    h, w = gray.shape
    tx = float(focus_x) * w
    ty = float(focus_y) * h
    min_area = max(12_000, int(w * h * 0.03))
    best_box = None
    best_score = -1.0
    for thresh in (150, 165, 180, 200):
        mask = (gray > thresh).astype(np.uint8) * 255
        mask = cv2.morphologyEx(mask, cv2.MORPH_CLOSE, np.ones((9, 9), np.uint8))
        n, labels, stats, centroids = cv2.connectedComponentsWithStats(mask)
        for i in range(1, n):
            a = stats[i, cv2.CC_STAT_AREA]
            if a < min_area or a > w * h * 0.55:
                continue
            box = _quad_from_component(labels, i)
            if box is None:
                continue
            rect = order_points(box.astype(np.float32))
            ew = float(np.linalg.norm(rect[1] - rect[0]))
            eh = float(np.linalg.norm(rect[3] - rect[0]))
            if min(ew, eh) < 12:
                continue
            aspect = max(ew, eh) / min(ew, eh)
            if aspect < 1.12 or aspect > 1.95:
                continue
            cx, cy = centroids[i]
            dist = float(np.hypot(cx - tx, cy - ty))
            score = float(a) / (1.0 + (dist / 110.0) ** 2)
            if score > best_score:
                best_score = score
                best_box = rect
    return best_box


def _detect_quad_inner(
    bgr: np.ndarray,
    mode: str,
    *,
    focus_x: float,
    focus_y: float,
) -> np.ndarray | None:
    if mode == "phone":
        return detect_phone_screen(bgr, focus_x=focus_x, focus_y=focus_y)
    if mode == "laptop":
        return detect_laptop_screen(bgr, focus_x=focus_x, focus_y=focus_y)
    if mode == "dark":
        return detect_dark_screen(bgr)
    return detect_bright_screen(bgr, focus_x=focus_x, focus_y=focus_y)


def quad_from_bgr(
    bgr: np.ndarray,
    mode: str = "dark",
    *,
    scale: float = 1.0,
    focus_x: float = 0.5,
    focus_y: float = 0.5,
    crop_frac: float | None = None,
) -> list[float] | None:
    frac = float(crop_frac) if crop_frac not in (None, 0) else None
    if frac and 0.2 < frac < 0.99:
        h, w = bgr.shape[:2]
        cw, ch = int(w * frac), int(h * frac)
        x0 = int(focus_x * w - cw // 2)
        y0 = int(focus_y * h - ch // 2)
        x0 = max(0, min(x0, w - cw))
        y0 = max(0, min(y0, h - ch))
        crop = bgr[y0 : y0 + ch, x0 : x0 + cw]
        lfx = (focus_x * w - x0) / max(cw, 1)
        lfy = (focus_y * h - y0) / max(ch, 1)
        box = _detect_quad_inner(crop, mode, focus_x=lfx, focus_y=lfy)
        if box is not None:
            box = box.astype(np.float32)
            box[:, 0] += x0
            box[:, 1] += y0
    else:
        box = _detect_quad_inner(bgr, mode, focus_x=focus_x, focus_y=focus_y)
    if box is None:
        return None
    rect = order_points(box.astype(np.float32))
    if not _valid_quad(rect):
        return None
    rect = _inset_quad(rect, scale)
    return [float(x) for x in rect.reshape(-1).tolist()]


def detect_quad(image_path: Path, w: int = 1280, h: int = 800, mode: str = "dark", *, scale: float = 1.0) -> list[float] | None:
    img = Image.open(image_path).convert("RGB")
    if img.size != (w, h):
        img = ImageOps.fit(img, (w, h), method=Image.Resampling.LANCZOS)
    bgr = cv2.cvtColor(np.array(img), cv2.COLOR_RGB2BGR)
    return quad_from_bgr(bgr, mode, scale=scale)


def save_debug(image_path: Path, quad: list[float], out: Path) -> None:
    img = Image.open(image_path).convert("RGB")
    img = ImageOps.fit(img, (1280, 800), method=Image.Resampling.LANCZOS)
    bgr = cv2.cvtColor(np.array(img), cv2.COLOR_RGB2BGR)
    if quad:
        pts = np.array(quad, dtype=np.float32).reshape(4, 2).astype(np.int32)
        cv2.polylines(bgr, [pts], True, (60, 220, 120), 2)
    cv2.imwrite(str(out), bgr)


if __name__ == "__main__":
    path = Path(sys.argv[1])
    mode = sys.argv[3] if len(sys.argv) > 3 else "dark"
    quad = detect_quad(path, mode=mode)
    if len(sys.argv) > 2:
        save_debug(path, quad or [], Path(sys.argv[2]))
    print(json.dumps(quad))