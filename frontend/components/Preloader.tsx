"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { lockScroll, unlockScroll } from "@/lib/lenis";
import { markSiteReady } from "@/lib/ready";

const WORD = "STUDIOSIZE";

// Timeline constants (seconds / px)
const ENTER_DUR = 0.55;
const ENTER_STAGGER = 0.055;
const ENTER_Y = 26;
const SETTLE_DUR = 0.5;
const SETTLE_STAGGER = 0.045;
const SETTLE_Y = -6;
const HOLD = 1.15;
const WAVE_DUR = 0.6;
const WAVE_STAGGER = 0.075;
const WAVE_SCALE = 1.78;
const WIPE_DUR = 0.85;
const WIPE_OVERLAP = -0.22;
const READY_AT_WIPE = 0.75; // fire the Hero reveal 75% through the curtain wipe

export default function Preloader() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const root = rootRef.current;
    if (!root) return;

    const letters = Array.from(root.querySelectorAll<HTMLElement>("[data-letter]"));
    const mask = root.querySelector<HTMLElement>("[data-mask]");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    lockScroll();
    document.documentElement.classList.add("is-loading");

    const finish = () => {
      document.documentElement.classList.remove("is-loading");
      unlockScroll();
      ScrollTrigger.refresh();
    };

    if (reduced) {
      // Reduced motion: show the wordmark, quick fade, unmount.
      const tl = gsap.timeline({
        onComplete: () => {
          finish();
          setDone(true);
        },
      });
      tl.set(root, { opacity: 1, pointerEvents: "auto" })
        .set(letters, { opacity: 1, y: 0, scale: 1 })
        .call(markSiteReady, [], 0.25)
        .to(root, { opacity: 0, duration: 0.3, ease: "power1.out" }, 0.25)
        .set(root, { pointerEvents: "none" });
      return () => {
        tl.kill();
      };
    }

    const enterEnd = ENTER_DUR + ENTER_STAGGER * (letters.length - 1); // 1.045s
    const settleEnd = enterEnd + SETTLE_DUR + SETTLE_STAGGER * (letters.length - 1); // 1.95s
    const waveStart = settleEnd + HOLD; // 3.10s
    const waveEnd = waveStart + WAVE_DUR + WAVE_STAGGER * (letters.length - 1); // 4.375s
    const wipeStart = waveEnd + WIPE_OVERLAP; // 4.155s — wipe begins as Z/E fade
    const readyAt = wipeStart + WIPE_DUR * READY_AT_WIPE; // 4.7925s

    const tl = gsap.timeline({
      onComplete: () => {
        finish();
        setDone(true);
      },
    });

    tl.set(root, { yPercent: 0, opacity: 1, display: "flex", pointerEvents: "auto" })
      // Stage 1 — letters glide up out of the mask, left to right.
      .fromTo(
        letters,
        { opacity: 0, y: ENTER_Y, scale: 1 },
        { opacity: 1, y: 0, duration: ENTER_DUR, ease: "power3.out", stagger: ENTER_STAGGER },
        0,
      )
      // Stage 1b — gentle vertical breathing ripple once the wordmark lands.
      .to(
        letters,
        {
          keyframes: [
            { y: SETTLE_Y, duration: SETTLE_DUR / 2, ease: "sine.inOut" },
            { y: 0, duration: SETTLE_DUR / 2, ease: "sine.inOut" },
          ],
          stagger: SETTLE_STAGGER,
        },
        enterEnd,
      )
      // Stage 2 — 1.15s calm hold on the solid black wordmark.
      // Stage 3 — unhurried left-to-right expanding wave: letters grow in place
      // and fade; the entrance mask is released so letters only clip at screen edges.
      .set(mask, { overflow: "visible" }, waveStart)
      .to(
        letters,
        { scale: WAVE_SCALE, opacity: 0, duration: WAVE_DUR, ease: "power2.inOut", stagger: WAVE_STAGGER },
        waveStart,
      )
      // Stage 4 — curtain wipes up while Z/E are still fading; the Hero reveal
      // fires 75% through the wipe so pure black shows first, then the headline.
      .call(markSiteReady, [], readyAt)
      .to(root, { yPercent: -100, duration: WIPE_DUR, ease: "power4.inOut" }, wipeStart);

    return () => {
      tl.kill();
    };
  }, []);

  if (done) return null;

  return (
    <div
      ref={rootRef}
      aria-hidden
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[#FFFFFF]"
    >
      <div data-mask className="overflow-hidden px-[0.15em] py-[0.1em] -mx-[0.15em] -my-[0.1em]">
        <div className="select-none whitespace-nowrap font-anton text-[clamp(3.5rem,12vw,10rem)] leading-none tracking-[-0.02em] text-black">
          {WORD.split("").map((letter, i) => (
            <span
              key={i}
              data-letter
              className="inline-block"
              style={{ transformOrigin: "center center", willChange: "transform, opacity", opacity: 0 }}
            >
              {letter}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
