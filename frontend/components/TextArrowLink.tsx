"use client";

import type { ReactNode } from "react";
import Magnetic from "./Magnetic";
import { ArrowRight } from "./icons";

type Props = {
  href: string;
  children: ReactNode;
  className?: string;
};

// Clean text CTA with a translucent circular arrow — no pill chrome.
export default function TextArrowLink({ href, children, className = "" }: Props) {
  return (
    <Magnetic strength={0.16} className={className}>
      <a href={href} className="group inline-flex items-center gap-6 text-white md:gap-8">
        <span className="font-serif text-2xl font-semibold leading-none md:text-[1.75rem]">{children}</span>
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/15 bg-white/10 text-white transition-colors duration-300 group-hover:border-white group-hover:bg-white group-hover:text-black md:h-9 md:w-9">
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 ease-out group-hover:translate-x-0.5 md:h-4 md:w-4" />
        </span>
      </a>
    </Magnetic>
  );
}
