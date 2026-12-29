"use client";

import { useCallback, useRef } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";

// Mouse-only drag-to-scroll for horizontal tracks. Touch keeps native inertia.
export function useDragScroll<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const state = useRef({ down: false, startX: 0, startLeft: 0, pointerId: -1 });

  const onPointerDown = useCallback((e: ReactPointerEvent<T>) => {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse" || e.button !== 0) return;
    state.current = {
      down: true,
      startX: e.clientX,
      startLeft: el.scrollLeft,
      pointerId: e.pointerId,
    };
    el.setPointerCapture(e.pointerId);
  }, []);

  const onPointerMove = useCallback((e: ReactPointerEvent<T>) => {
    const el = ref.current;
    const s = state.current;
    if (!el || !s.down) return;
    if (e.buttons === 0) {
      s.down = false;
      return;
    }
    el.scrollLeft = s.startLeft - (e.clientX - s.startX);
  }, []);

  const endDrag = useCallback((e: ReactPointerEvent<T>) => {
    const el = ref.current;
    const s = state.current;
    if (!el || !s.down) return;
    s.down = false;
    if (el.hasPointerCapture(s.pointerId)) el.releasePointerCapture(s.pointerId);
  }, []);

  const scrollByDir = useCallback((dir: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    const slide = el.querySelector<HTMLElement>("[data-slide]");
    const gap = parseFloat(getComputedStyle(el).columnGap) || 24;
    const step = (slide ? slide.offsetWidth : el.clientWidth * 0.8) + gap;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  }, []);

  return {
    ref,
    onPointerDown,
    onPointerMove,
    onPointerUp: endDrag,
    onPointerCancel: endDrag,
    scrollByDir,
  };
}
