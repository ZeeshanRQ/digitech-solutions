"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Mobile / tablet hero photo strip.
 * - Slowly auto-scrolls in a seamless loop (second, aria-hidden copy of the tiles).
 * - Still swipeable; scrollbar hidden.
 * - Pauses while touched / hovered / focused / off-screen and when the tab is hidden.
 * - No auto-motion when the visitor prefers reduced motion (manual swipe only).
 */
const SPEED_PX_PER_SEC = 28;
const RESUME_DELAY_MS = 2500;

export function MobileCollageStrip({
  animate,
  children,
}: {
  animate: boolean;
  children: ReactNode;
}) {
  const scroller = useRef<HTMLDivElement>(null);
  const firstSet = useRef<HTMLUListElement>(null);
  const secondSet = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const el = scroller.current;
    const a = firstSet.current;
    const b = secondSet.current;
    if (!el || !a || !b || !animate) return;

    let raf = 0;
    let last = 0;
    let pos = el.scrollLeft;
    let paused = false;
    let visible = true;
    let resumeTimer: ReturnType<typeof setTimeout> | undefined;

    const loopWidth = () => b.offsetLeft - a.offsetLeft;

    const pause = () => {
      paused = true;
      if (resumeTimer) clearTimeout(resumeTimer);
    };
    const resumeSoon = (delay = RESUME_DELAY_MS) => {
      if (resumeTimer) clearTimeout(resumeTimer);
      resumeTimer = setTimeout(() => {
        pos = el.scrollLeft;
        paused = false;
      }, delay);
    };

    const onPointerEnter = (e: PointerEvent) => {
      if (e.pointerType === "mouse") pause();
    };
    const onPointerLeave = (e: PointerEvent) => {
      if (e.pointerType === "mouse") resumeSoon(300);
    };
    const onTouchStart = () => pause();
    const onTouchEnd = () => resumeSoon();
    const onFocusIn = () => pause();
    const onFocusOut = () => resumeSoon();
    const onScroll = () => {
      // keep manual swipes inside the seamless loop
      const w = loopWidth();
      if (w > 0 && el.scrollLeft >= w) {
        el.scrollLeft -= w;
        pos = el.scrollLeft;
      }
    };

    const tick = (t: number) => {
      raf = requestAnimationFrame(tick);
      const dt = last ? Math.min(t - last, 64) : 16;
      last = t;
      if (paused || !visible || document.hidden) return;
      const w = loopWidth();
      if (w <= 0) return;
      pos += (SPEED_PX_PER_SEC * dt) / 1000;
      if (pos >= w) pos -= w;
      el.scrollLeft = pos;
    };

    const io =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
            if (visible) pos = el.scrollLeft;
          })
        : null;
    io?.observe(el);

    el.addEventListener("pointerenter", onPointerEnter);
    el.addEventListener("pointerleave", onPointerLeave);
    el.addEventListener("touchstart", onTouchStart, { passive: true });
    el.addEventListener("touchend", onTouchEnd, { passive: true });
    el.addEventListener("touchcancel", onTouchEnd, { passive: true });
    el.addEventListener("focusin", onFocusIn);
    el.addEventListener("focusout", onFocusOut);
    el.addEventListener("scroll", onScroll, { passive: true });
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      if (resumeTimer) clearTimeout(resumeTimer);
      io?.disconnect();
      el.removeEventListener("pointerenter", onPointerEnter);
      el.removeEventListener("pointerleave", onPointerLeave);
      el.removeEventListener("touchstart", onTouchStart);
      el.removeEventListener("touchend", onTouchEnd);
      el.removeEventListener("touchcancel", onTouchEnd);
      el.removeEventListener("focusin", onFocusIn);
      el.removeEventListener("focusout", onFocusOut);
      el.removeEventListener("scroll", onScroll);
    };
  }, [animate]);

  const listClass = "flex h-full shrink-0 gap-3";

  return (
    <div
      ref={scroller}
      className="relative z-10 flex h-[16.5rem] gap-3 overflow-x-auto overscroll-x-contain pb-0 [-ms-overflow-style:none] [scrollbar-width:none] sm:h-[18rem] lg:hidden [&::-webkit-scrollbar]:hidden"
      aria-label="Photos from our work"
    >
      <ul ref={firstSet} className={listClass}>
        {children}
      </ul>
      {/* Duplicate set so the loop is seamless; hidden from assistive tech and when motion is off */}
      <ul
        ref={secondSet}
        className={`${listClass} ${animate ? "" : "hidden"}`}
        aria-hidden="true"
      >
        {children}
      </ul>
    </div>
  );
}
