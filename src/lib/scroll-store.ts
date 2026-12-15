/**
 * Mutable, render-free scroll + pointer store shared between the smooth
 * scroller (Lenis), the fixed WebGL scene and DOM effects.
 * Values are written every frame — never put this in React state.
 */
export const scrollStore = {
  /** 0 → 1 across the whole document */
  progress: 0,
  /** smoothed scroll velocity (px / frame, signed) */
  velocity: 0,
  /** raw scrollY */
  scrollY: 0,
  /** pointer in normalized device coords (-1 → 1) */
  pointerX: 0,
  pointerY: 0,
};

type LenisLike = {
  scrollTo: (target: string | number | HTMLElement, opts?: Record<string, unknown>) => void;
};

/** Document Y of an element from layout offsets, so scroll-driven 3D transforms on ancestors don't skew it. */
function layoutTop(el: HTMLElement) {
  let y = 0;
  for (let n: HTMLElement | null = el; n; n = n.offsetParent as HTMLElement | null) y += n.offsetTop;
  return y;
}

/** Smoothly scroll to an element id using Lenis when available. `offset` keeps it clear of the fixed header. */
export function scrollToId(id: string, reduced = false, offset = -10) {
  const el = typeof document !== "undefined" ? document.getElementById(id) : null;
  if (!el) return;
  const y = Math.max(0, layoutTop(el) + offset);
  const lenis = (window as unknown as { __lenis?: LenisLike }).__lenis;
  if (lenis && !reduced) {
    lenis.scrollTo(y, { duration: 1.6 });
  } else {
    window.scrollTo({ top: y, behavior: reduced ? "auto" : "smooth" });
  }
}
