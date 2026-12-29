import type Lenis from "lenis";

let lenis: Lenis | null = null;
let locked = false;

export function setLenis(instance: Lenis | null) {
  lenis = instance;
}

export function lockScroll() {
  locked = true;
  lenis?.stop();
}

export function unlockScroll() {
  locked = false;
  lenis?.start();
}

export function isScrollLocked() {
  return locked;
}

export function scrollToTarget(target: string | number) {
  if (lenis) {
    lenis.scrollTo(target, { duration: 1.25 });
    return;
  }
  if (typeof target === "number") {
    window.scrollTo({ top: target, behavior: "smooth" });
  } else {
    document.querySelector(target)?.scrollIntoView({ behavior: "smooth" });
  }
}
