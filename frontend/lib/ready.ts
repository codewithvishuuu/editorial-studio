declare global {
  interface Window {
    __siteReady?: boolean;
  }
}

// Hero / marquee intros wait for the preloader curtain to start lifting instead
// of animating behind the white overlay.
export function markSiteReady() {
  window.__siteReady = true;
  window.dispatchEvent(new Event("site:ready"));
}

export function onSiteReady(cb: () => void) {
  if (typeof window === "undefined") return () => {};
  if (window.__siteReady) {
    cb();
    return () => {};
  }
  const handler = () => cb();
  window.addEventListener("site:ready", handler, { once: true });
  return () => window.removeEventListener("site:ready", handler);
}
