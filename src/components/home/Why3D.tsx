"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
import { WHY } from "@/config/agency";

const N = WHY.length;

function Line({ text, i, progress }: { text: string; i: number; progress: MotionValue<number> }) {
  const s = (i / N) * 0.8;
  const range: [number, number] = [s, s + 0.16];
  const z = useTransform(progress, range, [-600, 0]);
  const opacity = useTransform(progress, range, [0, 1]);
  const rotateX = useTransform(progress, range, [60, 0]);
  const x = useTransform(progress, [s + 0.16, 1], ["0%", i % 2 ? "-4%" : "4%"]);
  return (
    <motion.li style={{ z, opacity, rotateX, x, transformOrigin: "50% 100%" }} className="group flex items-baseline gap-4 sm:gap-6 border-b border-white/[0.06] py-2.5 sm:py-3">
      <span className="font-mono text-xs text-bright-red w-6 shrink-0">{String(i + 1).padStart(2, "0")}</span>
      <span className="font-orbitron font-black uppercase tracking-tight text-white/90 group-hover:text-bright-red transition-colors text-[5.6vw] sm:text-3xl lg:text-4xl leading-none">
        {text}
      </span>
    </motion.li>
  );
}

export function Why3D() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const p = useTransform(scrollYProgress, [0.02, 0.85], [0, 1]);

  return (
    <section id="why" className="relative">
      <div ref={ref} className="relative h-[240vh]">
        <div className="sticky top-0 h-screen overflow-clip flex items-center">
          <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-4">
              <div className="flex items-center gap-3 mb-4">
                <span className="h-px w-10 bg-bright-red" />
                <span className="font-mono text-[11px] uppercase tracking-[0.35em] text-bright-red">11 — Why CodeXa</span>
              </div>
              <h2 className="font-orbitron font-black uppercase text-white text-3xl sm:text-5xl tracking-tight leading-none">
                Why <br />
                <span className="text-transparent [-webkit-text-stroke:1.5px_#FF1E3C]">CodeXa</span> Agency?
              </h2>
            </div>
            <ol className="lg:col-span-8" style={{ perspective: 1000 }}>
              {WHY.map((w, i) => (
                <Line key={w} text={w} i={i} progress={p} />
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
