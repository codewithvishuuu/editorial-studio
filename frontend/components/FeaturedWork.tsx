"use client";

import { useState } from "react";
import CircleButton from "./CircleButton";
import CursorBadge from "./CursorBadge";
import Media from "./Media";
import { useDragScroll } from "@/hooks/useDragScroll";
import { useReveal } from "@/hooks/useReveal";
import { IMG, VID } from "@/lib/media";

const PROJECTS = [
  { title: "Alterscope", sub: "Identity & digital experience", src: IMG.alterscope },
  { title: "Divote", sub: "Packaging for a slower ritual", src: IMG.divote },
  { title: "Exat", sub: "Type specimen & brand system", src: IMG.exat },
  { title: "Hot Type", sub: "Campaign identity in motion", src: IMG.hotType },
  { title: "Clean Concept", sub: "Film direction & motion language", src: VID.cleanConcept },
  { title: "Page One", sub: "Editorial website in motion", src: VID.pageShowcase },
];

export default function FeaturedWork() {
  const rootRef = useReveal<HTMLElement>();
  const { ref, onPointerDown, onPointerMove, onPointerUp, onPointerCancel, scrollByDir } =
    useDragScroll<HTMLDivElement>();
  const [hovering, setHovering] = useState(false);

  return (
    <section id="work" ref={rootRef} className="bg-black py-20 md:py-32">
      <div data-reveal className="flex items-end justify-between gap-3 px-5 sm:gap-6 sm:px-8 md:px-10">
        <h2 className="font-serif text-[clamp(2.25rem,6.2vw,6.4rem)] font-bold leading-none tracking-[-0.025em] text-white">
          Featured work
        </h2>
        <div className="flex shrink-0 items-center gap-3 md:gap-6">
          <a
            href="#work"
            className="hidden font-condensed text-xs font-semibold uppercase tracking-[0.18em] text-white/70 underline-offset-[6px] transition-colors duration-300 hover:text-white hover:underline sm:inline-block md:text-sm"
          >
            View all
          </a>
          <div className="flex items-center gap-2 md:gap-3">
            <CircleButton direction="left" label="Previous projects" onClick={() => scrollByDir(-1)} />
            <CircleButton direction="right" label="Next projects" onClick={() => scrollByDir(1)} />
          </div>
        </div>
      </div>

      <div
        ref={ref}
        data-reveal
        data-reveal-delay="0.1"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerCancel}
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse") setHovering(true);
        }}
        onPointerLeave={() => setHovering(false)}
        className="no-scrollbar cursor-none-fine mt-9 flex touch-pan-x select-none gap-4 overflow-x-auto overscroll-x-contain px-5 pb-1 sm:gap-5 sm:px-8 md:mt-12 md:gap-6 md:px-10"
      >
        {PROJECTS.map((project) => (
          <article
            key={project.title}
            data-slide
            className="group w-[76vw] max-w-[300px] shrink-0 sm:w-[320px] sm:max-w-none md:w-[360px] lg:w-[400px]"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#0c0c0c]">
              <Media
                src={project.src}
                alt={`${project.title} — ${project.sub}`}
                play
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.05]"
              />
            </div>
            <div className="pt-4 md:pt-5">
              <h3 className="font-serif text-2xl font-bold leading-tight tracking-[-0.01em] text-white md:text-[1.75rem]">
                {project.title}
              </h3>
              <p className="mt-1.5 line-clamp-1 text-sm text-smoke md:text-[15px]">{project.sub}</p>
            </div>
          </article>
        ))}
        <div aria-hidden className="w-1 shrink-0 sm:w-4" />
      </div>

      <CursorBadge active={hovering} className="rounded-full bg-white px-5 py-2.5 text-black">
        <span className="font-condensed text-xs font-bold uppercase tracking-[0.22em]">Drag</span>
      </CursorBadge>
    </section>
  );
}
