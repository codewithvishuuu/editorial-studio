"use client";

import { ArrowLeft, ArrowRight } from "./icons";

type Props = {
  direction: "left" | "right";
  label: string;
  onClick: () => void;
  className?: string;
};

export default function CircleButton({ direction, label, onClick, className = "" }: Props) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={`grid h-10 w-10 place-items-center rounded-full border border-white/25 text-white transition-[background-color,color,border-color,transform] duration-300 hover:border-white hover:bg-white hover:text-black active:scale-95 sm:h-12 sm:w-12 md:h-14 md:w-14 ${className}`}
    >
      {direction === "left" ? <ArrowLeft className="h-4 w-4 md:h-5 md:w-5" /> : <ArrowRight className="h-4 w-4 md:h-5 md:w-5" />}
    </button>
  );
}
