"use client";

import { useEffect, useRef } from "react";
import type { ReactNode } from "react";
import gsap from "gsap";

type Props = {
  active: boolean;
  className?: string;
  children: ReactNode;
};

// Mouse-following badge (PLAY REEL / Drag). Lives at the section root, never
// inside a transformed wrapper, so position: fixed stays viewport-relative.
export default function CursorBadge({ active, className = "", children }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    gsap.set(el, { xPercent: -50, yPercent: -50, opacity: 0, scale: 0.4 });
    const xTo = gsap.quickTo(el, "x", { duration: 0.35, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.35, ease: "power3.out" });
    const onMove = (e: PointerEvent) => {
      xTo(e.clientX);
      yTo(e.clientY);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    gsap.to(el, {
      opacity: active ? 1 : 0,
      scale: active ? 1 : 0.4,
      duration: active ? 0.35 : 0.22,
      ease: active ? "power3.out" : "power2.in",
      overwrite: "auto",
    });
  }, [active]);

  return (
    <div
      ref={ref}
      aria-hidden
      className={`fine-only pointer-events-none fixed left-0 top-0 z-[80] opacity-0 will-change-transform ${className}`}
    >
      {children}
    </div>
  );
}
