"use client";

import React, { useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { SERVICES, CONTACT_URL } from "@/config/agency";
import { Icon } from "./ui";

const N = SERVICES.length;
const STEP = 360 / N;
const CARD_W = 280;
// cylinder radius that fits every card side by side without overlap
const RADIUS = Math.ceil(((CARD_W + 36) * N) / (2 * Math.PI));

export function Services3D() {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const rotateY = useTransform(scrollYProgress, [0.04, 0.96], [0, -STEP * (N - 1)]);
  const tilt = useTransform(scrollYProgress, [0, 0.08, 0.92, 1], [22, 6, 6, -10]);
  const ringScale = useTransform(scrollYProgress, [0, 0.08, 0.94, 1], [0.6, 1, 1, 0.7]);
  const ringOpacity = useTransform(scrollYProgress, [0, 0.05, 0.95, 1], [0, 1, 1, 0]);
  const bar = useTransform(scrollYProgress, [0.04, 0.96], ["0%", "100%"]);

  useMotionValueEvent(rotateY, "change", (v) => {
    setActive(Math.max(0, Math.min(N - 1, Math.round(-v / STEP))));
  });

  const svc = SERVICES[active];

  return (
    <section id="services" ref={ref} className="relative h-[620vh]">
      <div className="sticky top-0 h-screen overflow-clip">
        <div className="absolute inset-0 hidden bg-[radial-gradient(60%_50%_at_50%_55%,rgba(217,4,41,0.14),transparent_70%)]" />

        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 flex items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="h-px w-10 bg-bright-red" />
              <span className="font-mono text-[11px] uppercase tracking-[0.35em] text-bright-red">03 — Our Services</span>
            </div>
            <h2 className="font-orbitron font-black uppercase text-white text-3xl sm:text-5xl lg:text-6xl leading-none tracking-tight">
              What we <span className="text-transparent [-webkit-text-stroke:1.5px_#FF1E3C]">engineer</span>
            </h2>
          </div>
          <div className="text-right hidden sm:block">
            <div className="font-orbitron font-black text-5xl text-white tabular-nums">
              {String(active + 1).padStart(2, "0")}
              <span className="text-white/25 text-2xl"> / {N}</span>
            </div>
            <div className="mt-3 h-[2px] w-40 bg-white/10 overflow-hidden ml-auto">
              <motion.div className="h-full bg-bright-red" style={{ width: bar }} />
            </div>
          </div>
        </div>

        {/* cylinder — pushed back by its radius so the front card sits at depth 0 */}
        <div className="absolute inset-0 flex items-center justify-center pt-36 lg:pt-28" style={{ perspective: 1600 }}>
          <div className="scale-[0.62] sm:scale-[0.85] lg:scale-100" style={{ transformStyle: "preserve-3d" }}>
            <motion.div style={{ rotateX: tilt, scale: ringScale, opacity: ringOpacity, transformStyle: "preserve-3d" }}>
              <div style={{ transform: `translateZ(-${RADIUS}px)`, transformStyle: "preserve-3d" }}>
                <motion.div style={{ rotateY, transformStyle: "preserve-3d", width: CARD_W, height: 360 }} className="relative">
                  {SERVICES.map((s, i) => {
                    const on = i === active;
                    return (
                      <div
                        key={s.title}
                        className="absolute inset-0"
                        style={{
                          transform: `rotateY(${i * STEP}deg) translateZ(${RADIUS}px)`,
                          backfaceVisibility: "hidden",
                          WebkitBackfaceVisibility: "hidden",
                        }}
                      >
                        <div
                          className={`h-full w-full rounded-3xl p-6 flex flex-col justify-between border transition-all duration-500 ${
                            on
                              ? "border-bright-red/70 bg-gradient-to-b from-crimson/25 via-[#0b0b0b]/90 to-[#060606]/95"
                              : "border-white/10 bg-[#0a0a0a]/75"
                          }`}
                        >
                          <div className="flex items-start justify-between">
                            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center border ${on ? "bg-crimson border-bright-red" : "bg-white/5 border-white/10"}`}>
                              <Icon name={s.icon} className={`w-6 h-6 ${on ? "text-white" : "text-bright-red"}`} />
                            </div>
                            <span className="font-mono text-xs text-white/40">{String(i + 1).padStart(2, "0")}</span>
                          </div>
                          <div>
                            <h3 className="font-orbitron font-black text-white uppercase text-lg leading-tight mb-3">{s.title}</h3>
                            <p className={`text-sm leading-relaxed ${on ? "text-white/75" : "text-white/40"}`}>{s.d}</p>
                          </div>
                          <div className="pt-4 border-t border-white/10 font-mono text-[10px] uppercase tracking-[0.25em] text-white/40">
                            Service {String(i + 1).padStart(2, "0")}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>

        <div className="absolute bottom-8 inset-x-0 z-20 px-4 flex flex-col items-center text-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={svc.title}
              initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -14, filter: "blur(6px)" }}
              transition={{ duration: 0.35 }}
              className="font-mono text-[11px] uppercase tracking-[0.35em] text-white/60"
            >
              <span className="text-bright-red">{String(active + 1).padStart(2, "0")}</span> · {svc.title}
            </motion.div>
          </AnimatePresence>
          <a
            href={CONTACT_URL}
            className="mt-4 inline-flex items-center gap-2 font-orbitron text-[11px] font-bold uppercase tracking-[0.25em] text-white border-b border-bright-red pb-1 hover:text-bright-red transition-colors"
          >
            Talk to us <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
