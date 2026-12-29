"use client";

import { useState } from "react";
import CircleButton from "./CircleButton";
import CursorBadge from "./CursorBadge";
import Media from "./Media";
import TextArrowLink from "./TextArrowLink";
import { useDragScroll } from "@/hooks/useDragScroll";
import { useReveal } from "@/hooks/useReveal";
import { IMG, VID } from "@/lib/media";

const PORTRAIT = "aspect-[3/4] w-[62vw] sm:w-[260px] md:w-[320px]";
const LANDSCAPE = "aspect-[16/10] w-[84vw] sm:w-[400px] md:w-[520px]";

const GALLERY = [
  { src: IMG.hotType, alt: "Hot Type campaign poster", size: PORTRAIT },
  { src: VID.cleanConcept, alt: "Clean Concept motion still", size: PORTRAIT },
  { src: IMG.divote, alt: "Divote packaging system", size: PORTRAIT },
  { src: IMG.alterscope, alt: "Alterscope brand identity", size: PORTRAIT },
  { src: VID.pageShowcase, alt: "Page One website in motion", size: LANDSCAPE },
  { src: IMG.exat, alt: "Exat type specimen", size: PORTRAIT },
  { src: VID.hotTypeMotion, alt: "Hot Type kinetic typography", size: PORTRAIT },
];

export default function AboutStrip() {
  const rootRef = useReveal<HTMLElement>();
  const { ref, onPointerDown, onPointerMove, onPointerUp, onPointerCancel, scrollByDir } =
    useDragScroll<HTMLDivElement>();
  const [hovering, setHovering] = useState(false);

  return (
    <section id="about" ref={rootRef} className="bg-black pb-12 pt-16 md:pb-16 md:pt-24">
      <div
        ref={ref}
        data-reveal
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerCancel}
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse") setHovering(true);
        }}
        onPointerLeave={() => setHovering(false)}
        className="no-scrollbar cursor-none-fine flex touch-pan-x select-none items-center gap-3 overflow-x-auto overscroll-x-contain px-5 pb-1 sm:gap-4 sm:px-8 md:gap-5 md:px-10"
      >
        {GALLERY.map((item) => (
          <figure key={item.alt} data-slide className={`relative shrink-0 overflow-hidden bg-[#0c0c0c] ${item.size}`}>
            <Media src={item.src} alt={item.alt} play className="absolute inset-0 h-full w-full object-cover" />
          </figure>
        ))}
        <div aria-hidden className="w-1 shrink-0 sm:w-4" />
      </div>

      <div className="mt-8 grid gap-8 px-5 sm:px-8 md:mt-10 md:grid-cols-2 md:gap-10 md:px-10">
        <div data-reveal className="flex items-center gap-3">
          <CircleButton direction="left" label="Scroll gallery left" onClick={() => scrollByDir(-1)} />
          <CircleButton direction="right" label="Scroll gallery right" onClick={() => scrollByDir(1)} />
        </div>
        <div data-reveal data-reveal-delay="0.1">
          <div className="grid gap-5 sm:grid-cols-2 md:gap-8">
            <p className="font-serif text-xl font-semibold leading-[1.4] text-white/90 md:text-2xl">
              We believe timeless design is not a trend. It is the quiet confidence of an idea that still feels right
              years after it first met the world.
            </p>
            <p className="font-serif text-xl font-semibold leading-[1.4] text-white/90 md:text-2xl">
              Strategy gives it direction, craft gives it form, and restraint gives it room to last. That is how we make
              brands built to stay.
            </p>
          </div>
          <div className="mt-8">
            <TextArrowLink href="#studio">About us</TextArrowLink>
          </div>
        </div>
      </div>

      <CursorBadge active={hovering} className="rounded-full bg-white px-5 py-2.5 text-black">
        <span className="font-condensed text-xs font-bold uppercase tracking-[0.22em]">Drag</span>
      </CursorBadge>
    </section>
  );
}
