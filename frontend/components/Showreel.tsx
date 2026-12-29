"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import gsap from "gsap";
import CursorBadge from "./CursorBadge";
import Media from "./Media";
import { Play } from "./icons";
import { VID } from "@/lib/media";
import { lockScroll, unlockScroll } from "@/lib/lenis";

export default function Showreel() {
  const [hovered, setHovered] = useState(false);
  const [open, setOpen] = useState(false);
  const modalRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const openReel = useCallback(() => {
    setOpen(true);
    lockScroll();
  }, []);

  const closeReel = useCallback(() => {
    setOpen(false);
    unlockScroll();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeReel();
    };
    window.addEventListener("keydown", onKey);
    closeRef.current?.focus();
    const tween = modalRef.current
      ? gsap.fromTo(modalRef.current, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "power2.out" })
      : null;
    return () => {
      window.removeEventListener("keydown", onKey);
      tween?.kill();
    };
  }, [open, closeReel]);

  return (
    <section id="showreel" aria-label="Showreel" className="relative bg-black">
      <button
        type="button"
        onClick={openReel}
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse") setHovered(true);
        }}
        onPointerLeave={() => setHovered(false)}
        aria-label="Play showreel"
        className="cursor-none-fine relative block h-[74svh] min-h-[440px] w-full overflow-hidden bg-black text-left md:h-[88vh] md:max-h-[900px]"
      >
        <Media
          src={VID.showreel}
          alt="Studio Size showreel"
          eager
          className="absolute inset-0 h-full w-full object-cover"
        />
      </button>

      <CursorBadge
        active={hovered}
        className="grid h-28 w-28 place-items-center rounded-full bg-white text-black md:h-32 md:w-32"
      >
        <span className="flex flex-col items-center gap-2">
          <Play className="h-3.5 w-3.5" />
          <span className="font-condensed text-xs font-bold uppercase tracking-[0.16em]">Play reel</span>
        </span>
      </CursorBadge>

      {open
        ? createPortal(
            <div
              ref={modalRef}
              role="dialog"
              aria-modal="true"
              aria-label="Studio Size showreel"
              className="fixed inset-0 z-[120] flex items-center justify-center bg-black/95 p-4 backdrop-blur-sm md:p-10"
            >
              <button
                type="button"
                aria-label="Close showreel"
                onClick={closeReel}
                className="absolute inset-0 h-full w-full cursor-zoom-out"
              />
              <div className="relative z-10 w-full max-w-6xl">
                <div className="flex items-center justify-between gap-4 pb-4">
                  <span className="font-condensed text-[11px] font-semibold uppercase tracking-[0.22em] text-white/60 md:text-xs">
                    Studio Size — Showreel 2026
                  </span>
                  <button
                    ref={closeRef}
                    type="button"
                    onClick={closeReel}
                    className="rounded-full border border-white/25 px-4 py-1.5 font-condensed text-xs font-semibold uppercase tracking-[0.18em] text-white transition-colors duration-300 hover:bg-white hover:text-black"
                  >
                    Close ✕
                  </button>
                </div>
                <div className="overflow-hidden rounded-2xl border border-white/10 bg-black shadow-2xl">
                  <video
                    src={VID.showreel}
                    controls
                    autoPlay
                    loop
                    playsInline
                    className="aspect-video max-h-[76vh] w-full bg-black object-contain"
                  />
                </div>
              </div>
            </div>,
            document.body,
          )
        : null}
    </section>
  );
}
