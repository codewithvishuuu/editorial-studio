"use client";

import { useEffect, useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";
import { createPortal } from "react-dom";
import gsap from "gsap";
import Media from "./Media";
import { IMG, VID } from "@/lib/media";

const SOCIALS = [
  { label: "Instagram", href: "https://www.instagram.com", media: IMG.divote },
  { label: "Behance", href: "https://www.behance.net", media: IMG.alterscope },
  { label: "Dribbble", href: "https://dribbble.com", media: IMG.exat },
  { label: "Vimeo", href: "https://vimeo.com", media: VID.cleanConcept },
  { label: "YouTube", href: "https://www.youtube.com", media: VID.pageShowcase },
  { label: "LinkedIn", href: "https://www.linkedin.com", media: IMG.hotType },
  { label: "Save.it", href: "https://savee.it", media: VID.hotTypeMotion },
  { label: "Fonts in use", href: "https://fontsinuse.com", media: IMG.exat },
  { label: "Pinterest", href: "https://www.pinterest.com", media: IMG.divote },
];

export default function SocialLinks() {
  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(false);
  const [mounted, setMounted] = useState(false);
  const visibleRef = useRef(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const xTo = useRef<((value: number) => void) | null>(null);
  const yTo = useRef<((value: number) => void) | null>(null);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    // Anchored top-center so it scales open downward from below the link.
    gsap.set(el, { xPercent: -50, yPercent: 0, transformOrigin: "50% 0%", opacity: 0, scale: 0.82 });
    xTo.current = gsap.quickTo(el, "x", { duration: 0.45, ease: "power3.out" });
    yTo.current = gsap.quickTo(el, "y", { duration: 0.45, ease: "power3.out" });
    return () => {
      xTo.current = null;
      yTo.current = null;
    };
  }, [mounted]);

  const show = (i: number) => (e: ReactPointerEvent<HTMLAnchorElement>) => {
    if (e.pointerType !== "mouse") return;
    const el = cardRef.current;
    if (!el) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const half = el.offsetWidth / 2;
    // Always open 12px below the hovered link, clamped inside the viewport, so
    // the preview floats over the footer meta area and never above the row.
    const x = Math.min(Math.max(e.clientX, half + 12), window.innerWidth - half - 12);
    const y = rect.bottom + 12;
    if (!visibleRef.current) gsap.set(el, { x, y });
    xTo.current?.(x);
    yTo.current?.(y);
    visibleRef.current = true;
    setActive(i);
    setVisible(true);
    gsap.to(el, { opacity: 1, scale: 1, duration: 0.4, ease: "power3.out", overwrite: "auto" });
  };

  const move = (e: ReactPointerEvent<HTMLAnchorElement>) => {
    if (e.pointerType !== "mouse") return;
    const el = cardRef.current;
    if (!el) return;
    const half = el.offsetWidth / 2;
    xTo.current?.(Math.min(Math.max(e.clientX, half + 12), window.innerWidth - half - 12));
  };

  const hide = (e: ReactPointerEvent<HTMLAnchorElement>) => {
    if (e.pointerType !== "mouse") return;
    visibleRef.current = false;
    setVisible(false);
    const el = cardRef.current;
    if (el) gsap.to(el, { opacity: 0, scale: 0.82, duration: 0.25, ease: "power2.in", overwrite: "auto" });
  };

  return (
    <section aria-label="Social links" className="relative z-10 overflow-visible bg-black pb-0 pt-2 md:pt-4">
      {/* One clean horizontal line; the row scrolls sideways on narrow phones. */}
      <div className="no-scrollbar overflow-x-auto border-b border-white/15">
        <ul className="flex w-max min-w-full items-center justify-between gap-x-5 px-5 sm:px-8 md:gap-x-6 md:px-10 xl:gap-x-8">
          {SOCIALS.map((social, i) => (
            <li key={social.label} className="shrink-0">
              <a
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                onPointerEnter={show(i)}
                onPointerMove={move}
                onPointerLeave={hide}
                className="block whitespace-nowrap py-5 font-condensed text-xs font-semibold uppercase leading-none tracking-[0.12em] text-white/60 transition-colors duration-300 hover:text-white md:py-6 md:tracking-[0.14em] lg:text-[13px] xl:text-sm xl:tracking-[0.16em]"
              >
                {social.label}
              </a>
            </li>
          ))}
        </ul>
      </div>

      {mounted
        ? createPortal(
            <div
              ref={cardRef}
              aria-hidden
              className="pointer-events-none fixed left-0 top-0 z-[85] w-[260px] opacity-0 will-change-transform md:w-[280px]"
            >
              <div className="aspect-[16/10] w-full overflow-hidden rounded-md border border-white/10 bg-[#0d0d0d] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.9)]">
                <Media
                  key={SOCIALS[active].label}
                  src={SOCIALS[active].media}
                  alt=""
                  play={visible}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>,
            document.body,
          )
        : null}
    </section>
  );
}
