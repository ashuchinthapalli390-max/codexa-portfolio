"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useVelocity, useSpring, MotionValue } from "framer-motion";
import { TECHNOLOGIES } from "@/config/agency";
import { SectionHead, EASE } from "./ui";

const ALL = TECHNOLOGIES.flatMap((c) => c.items);
const HALF = Math.ceil(ALL.length / 2);

function Row({ items, x, skew }: { items: string[]; x: MotionValue<string>; skew: MotionValue<number> }) {
  const loop = [...items, ...items, ...items];
  return (
    <motion.div style={{ x, skewX: skew }} className="flex gap-4 w-max">
      {loop.map((t, i) => (
        <span
          key={i}
          className={`shrink-0 inline-flex items-center gap-3 px-6 py-3.5 rounded-2xl border font-orbitron font-black uppercase tracking-wider text-lg sm:text-2xl ${
            i % 5 === 0 ? "border-bright-red/60 bg-crimson/15 text-white" : "border-white/10 bg-white/[0.03] text-white/70"
          }`}
        >
          <span className="w-2 h-2 rounded-full bg-bright-red" />
          {t}
        </span>
      ))}
    </motion.div>
  );
}

export function Technologies3D() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress, scrollY } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const vel = useVelocity(scrollY);
  const skew = useSpring(useTransform(vel, [-2500, 2500], [12, -12]), { stiffness: 200, damping: 30 });
  const x1 = useTransform(scrollYProgress, [0, 1], ["0%", "-38%"]);
  const x2 = useTransform(scrollYProgress, [0, 1], ["-38%", "0%"]);
  const rotX = useTransform(scrollYProgress, [0, 0.5, 1], [42, 18, -10]);

  return (
    <section id="technologies" className="relative py-28 sm:py-36 overflow-clip">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHead index="06" label="Technologies" title="Our" accent="stack" align="center" intro="The languages, frameworks and platforms we build with every day." />
      </div>

      <div ref={ref} className="mt-14" style={{ perspective: 1000 }}>
        <motion.div style={{ rotateX: rotX, rotateZ: -4, transformStyle: "preserve-3d" }} className="flex flex-col gap-4">
          <Row items={ALL.slice(0, HALF)} x={x1} skew={skew} />
          <Row items={ALL.slice(HALF)} x={x2} skew={skew} />
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20 grid sm:grid-cols-2 lg:grid-cols-3 gap-4" style={{ perspective: 1400 }}>
        {TECHNOLOGIES.map((c, i) => (
          <motion.div
            key={c.category}
            initial={{ opacity: 0, rotateX: 75, y: 60 }}
            whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
            viewport={{ once: true, margin: "-6%" }}
            transition={{ duration: 0.9, delay: (i % 3) * 0.1, ease: EASE }}
            style={{ transformOrigin: "50% 100%" }}
            className="rounded-2xl border border-white/[0.08] bg-[#0a0a0a]/80 backdrop-blur-md p-6 hover:border-bright-red/40 transition-colors"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-orbitron font-bold uppercase tracking-wider text-white">{c.category}</h3>
              <span className="font-mono text-[10px] text-white/30">{String(i + 1).padStart(2, "0")}</span>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {c.items.map((t) => (
                <span key={t} className="px-3 py-1.5 rounded-lg border border-white/10 bg-white/[0.03] font-mono text-xs text-white/75">
                  {t}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
