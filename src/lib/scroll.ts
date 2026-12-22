import type Lenis from "lenis";

/** The single smooth-scroll instance (absent when the visitor prefers reduced motion). */
let instance: Lenis | null = null;

export const setLenis = (lenis: Lenis | null) => {
  instance = lenis;
};

export const getLenis = () => instance;

/** True while a link-driven scroll is travelling, so the nav bar stays in view. */
let autoUntil = 0;
export const isAutoScrolling = () => performance.now() < autoUntil;

/** Scrolls to a section id (or "top"), gliding with Lenis when it is running. */
export function scrollToTarget(id: string) {
  const el = id === "top" ? null : document.getElementById(id);
  autoUntil = performance.now() + 1700;
  if (instance) {
    instance.scrollTo(el ?? 0, { duration: 1.4, onComplete: () => (autoUntil = performance.now() + 150) });
  } else if (el) {
    el.scrollIntoView();
  } else {
    window.scrollTo({ top: 0 });
  }
  if (el) history.replaceState(null, "", `#${id}`);
}
