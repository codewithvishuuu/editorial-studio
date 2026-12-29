"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import Media from "./Media";
import { IMG, VID } from "@/lib/media";
import { onSiteReady } from "@/lib/ready";

const WORDS = ["strategy", "motion", "branding", "packaging", "naming"];

const SLIDES = [
  VID.cleanConcept,
  IMG.hotType,
  VID.pageShowcase,
  IMG.divote,
  VID.hotTypeMotion,
  IMG.alterscope,
  IMG.exat,
];

const SLIDE_MS = 3600;

export default function Hero() {
  const rootRef = useRef<HTMLElement>(null);
  const showcaseRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  // Cycle the showcase visuals.
  useEffect(() => {
    const id = window.setInterval(() => setIndex((i) => (i + 1) % SLIDES.length), SLIDE_MS);
    return () => window.clearInterval(id);
  }, []);

  // Entrance reveal, fired 75% through the preloader curtain wipe so pure
  // black shows first and the headline slides in as the sheet finishes lifting.
  useEffect(() => {
    const root = rootRef.current;
    const showcase = showcaseRef.current;
    if (!root || !showcase) return;
    const lines = Array.from(root.querySelectorAll<HTMLElement>("[data-hero-line]"));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.set(lines, { yPercent: 112 });
    gsap.set(showcase, { opacity: 0 });

    const off = onSiteReady(() => {
      gsap.to(lines, { yPercent: 0, duration: 0.9, ease: "power4.out", stagger: 0.08 });
      gsap.to(showcase, { opacity: 1, duration: 0.85, ease: "power2.out", delay: 0.08 });
    });

    return () => {
      off();
      gsap.killTweensOf([...lines, showcase]);
    };
  }, []);

  // Vertical word roulette: each word slides up and out as the next rises in.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const words = Array.from(root.querySelectorAll<HTMLElement>("[data-word]"));
    if (words.length < 2) return;

    gsap.set(words, { yPercent: 112, opacity: 0 });
    gsap.set(words[0], { yPercent: 0, opacity: 1 });
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let tl: gsap.core.Timeline | null = null;
    const off = onSiteReady(() => {
      tl = gsap.timeline({ repeat: -1, defaults: { ease: "power3.inOut" } });
      words.forEach((word, i) => {
        const next = words[(i + 1) % words.length];
        tl!.to(word, { yPercent: -112, opacity: 0, duration: 0.55 }, "+=1.75").fromTo(
          next,
          { yPercent: 112, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.55, immediateRender: false },
          "<",
        );
      });
    });

    return () => {
      off();
      tl?.kill();
    };
  }, []);

  return (
    <section
      ref={rootRef}
      aria-label="Design studio for timeless ideas"
      className="relative h-[100svh] min-h-[620px] w-full overflow-hidden bg-black"
    >
      <div className="flex h-full flex-col">
        <div className="relative flex min-h-0 flex-1 flex-col justify-end px-5 pb-8 pt-24 sm:px-8 md:px-10 md:pb-12 md:pt-28">
          <h1 className="font-serif text-[clamp(2.7rem,13.2vw,4.3rem)] font-bold leading-[1.02] tracking-[-0.025em] text-white md:text-[clamp(4.4rem,7.4vw,8rem)]">
            <span className="block overflow-hidden pb-[0.16em] -mb-[0.16em]">
              <span data-hero-line className="block will-change-transform">
                Design studio
              </span>
            </span>
            <span className="block overflow-hidden pb-[0.22em] -mb-[0.22em]">
              <span data-hero-line className="flex flex-wrap items-baseline gap-x-[0.22em] will-change-transform">
                <span className="whitespace-nowrap">for timeless</span>
                <span className="relative inline-grid overflow-hidden pb-[0.2em] pr-[0.04em] [line-height:1.06]">
                  {WORDS.map((word) => (
                    <span
                      key={word}
                      data-word
                      className="col-start-1 row-start-1 whitespace-nowrap will-change-transform"
                    >
                      {word}
                    </span>
                  ))}
                </span>
              </span>
            </span>
          </h1>
        </div>

        <div
          ref={showcaseRef}
          className="relative h-[44%] min-h-[280px] w-full shrink-0 overflow-hidden bg-[#050505] md:h-[46%]"
        >
          {SLIDES.map((src, i) => {
            const active = i === index;
            return (
              <div
                key={src}
                aria-hidden={!active}
                className={`absolute inset-0 transition-[opacity,transform] ease-out ${
                  active
                    ? "z-10 scale-100 opacity-100 duration-[1600ms]"
                    : "z-0 scale-[1.09] opacity-0 duration-[6000ms]"
                }`}
              >
                <Media
                  src={src}
                  alt=""
                  play={active}
                  eager={i === 0}
                  className="h-full w-full object-cover"
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
