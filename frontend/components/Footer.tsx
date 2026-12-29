"use client";

import { useEffect, useRef } from "react";
import type { MouseEvent } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { isScrollLocked, scrollToTarget } from "@/lib/lenis";

const FOOTER_LINKS = [
  { label: "Index", href: "#top" },
  { label: "About", href: "#studio" },
  { label: "Portfolio", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  const frameRef = useRef<HTMLDivElement>(null);
  const wordRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const frame = frameRef.current;
    const word = wordRef.current;
    if (!frame || !word) return;

    // Fit STUDIOSIZE edge to edge inside the padded frame at any viewport.
    const fit = () => {
      const cs = getComputedStyle(frame);
      const avail = frame.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      if (avail <= 0) return;
      word.style.fontSize = "100px";
      const natural = word.getBoundingClientRect().width;
      if (natural > 0) word.style.fontSize = `${(avail / natural) * 100}px`;
      ScrollTrigger.refresh();
    };
    fit();
    document.fonts?.ready.then(fit);
    const ro = new ResizeObserver(fit);
    ro.observe(frame);

    const ctx = gsap.context(() => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.fromTo(
        word,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: frame, start: "top 94%", once: true },
        },
      );
    }, frame);

    return () => {
      ro.disconnect();
      ctx.revert();
    };
  }, []);

  const go = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    if (isScrollLocked()) return;
    scrollToTarget(href);
  };

  return (
    <footer id="contact" aria-label="Footer" className="relative overflow-hidden bg-black">
      <div className="grid gap-6 px-5 pb-8 pt-12 sm:px-8 md:grid-cols-3 md:items-center md:gap-4 md:px-10">
        <p className="font-serif text-base font-semibold text-white md:text-lg">Small is beautiful.</p>

        <nav
          aria-label="Footer"
          className="flex flex-wrap items-center gap-x-5 gap-y-2 font-condensed text-[11px] font-semibold uppercase tracking-[0.16em] text-white/60 sm:text-xs md:justify-center md:gap-x-7"
        >
          {FOOTER_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => go(e, link.href)}
              className="transition-opacity duration-300 hover:opacity-60"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center justify-between gap-4 font-condensed text-[11px] font-semibold uppercase tracking-[0.16em] text-white/55 sm:text-xs md:justify-end md:gap-7">
          <span>© 2026</span>
          <a
            href="#top"
            onClick={(e) => go(e, "#top")}
            className="inline-flex items-center gap-1.5 text-white/85 transition-opacity duration-300 hover:opacity-60"
          >
            Back to top <span aria-hidden>↑</span>
          </a>
        </div>
      </div>

      <div className="relative pb-8 pt-4 md:pb-10 md:pt-5">
        <span
          aria-hidden
          className="pointer-events-none absolute right-4 top-0 font-sans text-[11px] font-medium tracking-[0.08em] text-white/60 md:right-6 md:top-[4px] md:text-sm"
        >
          ©
        </span>
        <div ref={frameRef} className="overflow-hidden px-2 md:px-4">
          <span
            ref={wordRef}
            aria-hidden
            className="inline-block select-none whitespace-nowrap font-sans text-[14vw] font-black leading-[0.82] tracking-[-0.05em] text-white will-change-transform"
          >
            STUDIOSIZE
          </span>
        </div>
      </div>
    </footer>
  );
}
