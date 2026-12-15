"use client";

import React, { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { scrollToId } from "@/lib/scroll-store";
import { NAV } from "@/config/agency";

export const HUD_SECTIONS = NAV.map((n) => ({ id: n.id as string, label: n.label.replace(" Us", "").replace("Research & Development", "R&D") }));

/** Top progress bar and side chapter rail. The normal system cursor is used. */
export function ScrollHUD() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 26, mass: 0.3 });
  const [active, setActive] = useState("home");
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const unsub = scrollYProgress.on("change", (v) => setPct(Math.round(v * 100)));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    HUD_SECTIONS.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) io.observe(el);
    });
    return () => {
      unsub();
      io.disconnect();
    };
  }, [scrollYProgress]);

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2px] z-[45] origin-left bg-gradient-to-r from-deep-red via-crimson to-bright-red"
        style={{ scaleX }}
      />

      <nav
        aria-label="Page chapters"
        className="hidden lg:flex fixed right-5 top-1/2 -translate-y-1/2 z-[35] flex-col items-end gap-3"
      >
        {HUD_SECTIONS.map((s, i) => {
          const on = active === s.id;
          return (
            <button
              key={s.id}
              onClick={() => scrollToId(s.id)}
              className="group flex items-center gap-3"
              aria-label={`Go to ${s.label}`}
            >
              <span
                className={`font-mono text-[10px] uppercase tracking-[0.25em] px-2 py-0.5 rounded bg-black/70 backdrop-blur-sm transition-all duration-300 opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 ${
                  on ? "text-bright-red" : "text-white/80"
                }`}
              >
                {String(i + 1).padStart(2, "0")} {s.label}
              </span>
              <span
                className={`block rounded-full transition-all duration-300 ${
                  on ? "w-6 h-[3px] bg-bright-red" : "w-3 h-[2px] bg-white/30 group-hover:bg-white/70"
                }`}
              />
            </button>
          );
        })}
        <span className="mt-3 font-mono text-[10px] text-bright-red tracking-widest">{String(pct).padStart(3, "0")}%</span>
      </nav>

    </>
  );
}
