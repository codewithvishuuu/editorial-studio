"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import Media from "./Media";
import { useReveal } from "@/hooks/useReveal";
import { IMG, VID } from "@/lib/media";

const SERVICES = [
  { name: "Branding", media: IMG.divote },
  { name: "Brand Strategy", media: IMG.alterscope },
  { name: "Motion graphics", media: VID.cleanConcept },
  { name: "Video editing", media: VID.pageShowcase },
  { name: "3D animation", media: VID.hotTypeMotion },
  { name: "Audio production", media: IMG.exat },
  { name: "Web design", media: IMG.hotType },
  { name: "Photography", media: IMG.divote },
  { name: "Naming", media: IMG.alterscope },
  { name: "Packaging", media: IMG.exat },
  { name: "Advertising", media: VID.cleanConcept },
  { name: "Brand Art", media: IMG.hotType },
];

export default function Services() {
  const rootRef = useReveal<HTMLElement>();
  const stageRef = useRef<HTMLDivElement>(null);
  const firstRender = useRef(true);
  const [active, setActive] = useState(0);

  // Crossfade/scale the matching preview in the left stage.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const previews = Array.from(stage.querySelectorAll<HTMLElement>("[data-preview]"));
    previews.forEach((el, i) => {
      const on = i === active;
      gsap.to(el, {
        opacity: on ? 1 : 0,
        scale: on ? 1 : 1.08,
        duration: firstRender.current ? 0 : 0.7,
        ease: "power3.out",
        overwrite: "auto",
      });
    });
    firstRender.current = false;
  }, [active]);

  return (
    <section id="services" ref={rootRef} className="relative border-t border-white/10 bg-black py-20 md:py-32">
      <div className="grid gap-10 px-5 sm:px-8 md:grid-cols-12 md:gap-8 md:px-10">
        <div className="md:col-span-6">
          <div className="md:sticky md:top-28">
            <p
              data-reveal
              className="font-condensed text-xs font-semibold uppercase tracking-[0.22em] text-white/50 md:text-sm"
            >
              Services
            </p>
            <div
              data-reveal
              data-reveal-delay="0.08"
              ref={stageRef}
              className="relative mt-6 aspect-[16/10] w-full overflow-hidden bg-[#0b0b0b] md:mt-8 md:w-[88%]"
            >
              {SERVICES.map((service, i) => (
                <div key={service.name} data-preview className="absolute inset-0 opacity-0 will-change-transform">
                  <Media
                    src={service.media}
                    alt={`${service.name} preview`}
                    play={active === i}
                    className="h-full w-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="md:col-span-6">
          <ul data-reveal className="flex flex-col items-start">
            {SERVICES.map((service, i) => {
              const on = active === i;
              return (
                <li key={service.name} className="w-full">
                  <button
                    type="button"
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => setActive(i)}
                    aria-pressed={on}
                    className={`group w-full py-[0.08em] text-left font-serif text-[clamp(2rem,3.9vw,3.9rem)] font-semibold leading-[1.1] tracking-[-0.01em] transition-[color,transform] duration-300 ease-out hover:translate-x-1.5 md:hover:translate-x-2 ${
                      on ? "text-white" : "text-[#3A3A3A]"
                    }`}
                  >
                    {service.name}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
