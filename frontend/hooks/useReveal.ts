"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Fades [data-reveal] children up once as they scroll into view.
export function useReveal<T extends HTMLElement>(selector = "[data-reveal]") {
  const ref = useRef<T>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const root = ref.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const targets = gsap.utils.toArray<HTMLElement>(selector, root);
    if (!targets.length) return;

    const ctx = gsap.context(() => {
      targets.forEach((target) => {
        gsap.fromTo(
          target,
          { y: 48, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.95,
            ease: "power3.out",
            delay: parseFloat(target.dataset.revealDelay ?? "0"),
            scrollTrigger: { trigger: target, start: "top 92%", once: true },
          },
        );
      });
    }, root);

    return () => ctx.revert();
  }, [selector]);

  return ref;
}
