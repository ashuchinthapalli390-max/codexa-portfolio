"use client";

import { useEffect } from "react";
import { scrollStore } from "@/lib/scroll-store";

/**
 * Feeds the shared scroll/pointer store (used by the WebGL scene and scroll effects) from the
 * browser's own scrolling. The site used to hijack the wheel with a smooth-scroll library, which
 * made scrolling feel stuck on some pages and devices; native scrolling never gets stuck and still
 * works with every touchpad, mouse wheel, keyboard and phone.
 */
export function SmoothScroll() {
  useEffect(() => {
    let lastY = window.scrollY;
    let raf = 0;
    let idleFrames = 0;

    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      scrollStore.scrollY = window.scrollY;
      scrollStore.progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    };

    // velocity from how far the page moved each frame; the loop runs only while scrolling
    const loop = () => {
      const y = window.scrollY;
      const delta = y - lastY;
      lastY = y;
      scrollStore.velocity += (delta - scrollStore.velocity) * 0.2;
      update();
      if (Math.abs(delta) < 0.1) idleFrames++;
      else idleFrames = 0;
      if (idleFrames > 30 && Math.abs(scrollStore.velocity) < 0.05) {
        scrollStore.velocity = 0;
        raf = 0;
        return;
      }
      scrollStore.velocity *= 0.94;
      raf = requestAnimationFrame(loop);
    };

    const onScroll = () => {
      idleFrames = 0;
      if (!raf) raf = requestAnimationFrame(loop);
    };
    const onPointer = (e: PointerEvent) => {
      scrollStore.pointerX = (e.clientX / window.innerWidth) * 2 - 1;
      scrollStore.pointerY = -((e.clientY / window.innerHeight) * 2 - 1);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    window.addEventListener("pointermove", onPointer, { passive: true });
    update();

    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", update);
      window.removeEventListener("pointermove", onPointer);
    };
  }, []);

  return null;
}
