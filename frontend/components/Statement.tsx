"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import TextArrowLink from "./TextArrowLink";
import { useReveal } from "@/hooks/useReveal";

type MarkKind = "star" | "orbit";

type DeckCard = {
  name: string;
  bg: string;
  fg: string;
  word: string;
  mark?: MarkKind;
  ring?: string;
};

// Ten solid-colour brand cards. Each card carries ONE centred wordmark only.
// Wordmark sizes are tuned so the whole logo stays clear of the centre card
// even when a card sits in a side slot.
const DECK: DeckCard[] = [
  { name: "NOVA", bg: "#FF5A00", fg: "#0A0A0A", word: "font-sans font-black uppercase tracking-[-0.06em]", mark: "star" },
  { name: "Orbit", bg: "#E60000", fg: "#FFFFFF", word: "font-serif font-bold tracking-[-0.02em]", mark: "orbit" },
  { name: "LUMA", bg: "#0044FF", fg: "#FFFFFF", word: "font-sans font-extrabold uppercase tracking-[0.06em]" },
  { name: "verde", bg: "#00C853", fg: "#0A0A0A", word: "font-sans font-black lowercase tracking-[-0.045em]" },
  { name: "AURA", bg: "#FFFFFF", fg: "#0A0A0A", word: "font-serif font-bold uppercase tracking-[-0.01em]" },
  { name: "HALO", bg: "#1E0052", fg: "#FFFFFF", word: "font-sans font-extrabold uppercase tracking-[0.12em]" },
  { name: "CITRA", bg: "#FFD600", fg: "#0A0A0A", word: "font-sans font-black uppercase tracking-[-0.04em]" },
  { name: "bloom", bg: "#F8BBD0", fg: "#0A0A0A", word: "font-serif font-bold lowercase tracking-[-0.02em]" },
  { name: "ONYX", bg: "#000000", fg: "#FFFFFF", word: "font-sans font-black uppercase tracking-[0.06em]", ring: "ring-1 ring-inset ring-white/25" },
  { name: "TIDE", bg: "#00B8D9", fg: "#0A0A0A", word: "font-serif font-bold uppercase tracking-[0.04em]" },
];

type Pose = { x: number; z: number; ry: number; scale: number; opacity: number; zIndex: number };

const CENTER: Pose = { x: 0, z: 40, ry: 0, scale: 1, opacity: 1, zIndex: 30 };
const LEFT: Pose = { x: -72, z: -30, ry: 22, scale: 0.86, opacity: 1, zIndex: 20 };
const RIGHT: Pose = { x: 72, z: -30, ry: -22, scale: 0.86, opacity: 1, zIndex: 10 };
const HIDDEN: Pose = { x: 0, z: -80, ry: 0, scale: 0.75, opacity: 0, zIndex: 0 };

const COUNT = DECK.length;
const ADVANCE_MS = 2300;

// `step` is the index of the card in the center. Center: step, Left: step - 1,
// Right: step + 1; every other card waits hidden behind the deck.
function poseFor(index: number, step: number): Pose {
  const rel = (index - step + COUNT) % COUNT;
  if (rel === 0) return CENTER;
  if (rel === COUNT - 1) return LEFT;
  if (rel === 1) return RIGHT;
  return HIDDEN;
}

function Mark({ kind }: { kind: MarkKind }) {
  if (kind === "orbit") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" aria-hidden className="h-[0.56em] w-[0.56em] shrink-0">
        <ellipse cx="12" cy="12" rx="10" ry="5.2" transform="rotate(-28 12 12)" />
        <circle cx="12" cy="12" r="2.4" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className="h-[0.46em] w-[0.46em] shrink-0">
      <path d="M12 0c.9 6.6 4.5 10.2 12 12-7.5 1.8-11.1 5.4-12 12-.9-6.6-4.5-10.2-12-12C7.5 10.2 11.1 6.6 12 0z" />
    </svg>
  );
}

export default function Statement() {
  const rootRef = useReveal<HTMLElement>();
  const stageRef = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => setStep((s) => s + 1), ADVANCE_MS);
    return () => window.clearInterval(id);
  }, []);

  // Each tick: Right -> Center (flattens forward), Center -> Left (swings away),
  // Left -> hidden (tucks behind) and the next waiting card -> Right.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const cards = Array.from(stage.querySelectorAll<HTMLElement>("[data-card]"));
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    cards.forEach((card, i) => {
      const pose = poseFor(i, step);
      const target = {
        xPercent: pose.x - 50, // -50% centers the card on the stage midpoint
        yPercent: -50,
        z: pose.z,
        rotationY: pose.ry,
        scale: pose.scale,
        opacity: pose.opacity,
      };
      if (step === 0 || reduced) {
        gsap.set(card, { ...target, zIndex: pose.zIndex });
      } else {
        gsap.set(card, { zIndex: pose.zIndex });
        gsap.to(card, { ...target, duration: 0.75, ease: "power3.inOut", overwrite: "auto" });
      }
    });
  }, [step]);

  return (
    <section id="studio" ref={rootRef} className="relative overflow-x-clip bg-black py-20 md:py-32">
      <div className="px-5 sm:px-8 md:px-10">
        <h2
          data-reveal
          className="max-w-[12.5em] text-balance font-serif text-[clamp(2.35rem,6.6vw,7rem)] font-bold leading-[1.02] tracking-[-0.025em] text-white"
        >
          Back to the simple, intuitive, and inspiring
        </h2>

        <div className="mt-10 grid items-center gap-12 md:mt-14 xl:grid-cols-2 xl:gap-10 2xl:gap-16">
          <div data-reveal className="w-full max-w-[640px]">
            <div
              ref={stageRef}
              className="relative flex min-h-[210px] w-full items-center justify-center sm:min-h-[270px] md:min-h-[300px] xl:min-h-[310px]"
              style={{ perspective: "1200px", transformStyle: "preserve-3d" }}
            >
              {DECK.map((card) => (
                <article
                  key={card.name}
                  data-card
                  className={`absolute left-1/2 top-1/2 flex aspect-square w-[clamp(132px,39vw,154px)] items-center justify-center rounded-[8px] p-3 shadow-[0_24px_50px_-18px_rgba(0,0,0,0.7)] will-change-transform sm:w-[220px] sm:p-4 md:w-[248px] xl:w-[262px] xl:p-5 ${card.ring ?? ""}`}
                  style={{ backgroundColor: card.bg, color: card.fg }}
                >
                  <div className="flex items-center justify-center gap-[0.1em] whitespace-nowrap leading-none">
                    {card.mark ? <Mark kind={card.mark} /> : null}
                    <span
                      className={`text-[clamp(1.15rem,5.05vw,1.25rem)] leading-none sm:text-[1.75rem] md:text-[2rem] xl:text-[2.125rem] ${card.word}`}
                    >
                      {card.name}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div data-reveal data-reveal-delay="0.1">
            <p className="max-w-[34rem] text-pretty text-lg leading-[1.55] text-white/80 sm:text-xl md:text-2xl md:leading-[1.5]">
              Big multinational companies or small local brands. Partner approach with one universal goal - to create
              authentic, functional, and beautiful design.
            </p>
            <div className="mt-8 md:mt-10">
              <TextArrowLink href="#contact">Let&apos;s talk</TextArrowLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
