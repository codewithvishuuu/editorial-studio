"use client";

import { useEffect, useState } from "react";
import type { MouseEvent } from "react";
import { isScrollLocked, scrollToTarget } from "@/lib/lenis";

const LINKS = [
  { label: "Home", href: "#top" },
  { label: "Portfolio", href: "#work" },
  { label: "Studio", href: "#studio" },
  { label: "Labs", href: "#services" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    // Any scroll past the very top locks the bar to solid black so page text
    // (including the hero headline) can never show through behind the logo.
    const onScroll = () => setSolid(window.scrollY > 2);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    if (isScrollLocked()) return;
    scrollToTarget(href);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        solid ? "border-white/10 bg-black" : "border-transparent bg-transparent"
      }`}
    >
      <div className="flex h-16 items-center justify-between gap-3 px-4 sm:px-8 md:h-20 md:px-10">
        <a
          href="#top"
          onClick={(e) => go(e, "#top")}
          aria-label="Studio Size — back to top"
          className="shrink-0 font-anton text-lg leading-none tracking-[0.02em] text-white sm:text-xl md:text-2xl"
        >
          STUDIO SIZE
        </a>
        <nav aria-label="Primary" className="flex items-center gap-2.5 sm:gap-5 md:gap-9">
          {LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => go(e, link.href)}
              className="font-condensed text-[10px] font-semibold uppercase leading-none tracking-[0.08em] text-white/65 transition-colors duration-300 hover:text-white sm:text-xs sm:tracking-[0.14em] md:text-sm md:tracking-[0.18em]"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
