"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
import { Target, Eye } from "lucide-react";
import { ABOUT, agency } from "@/config/agency";
import { ScrollVideo } from "@/components/scroll3d/ScrollVideo";
import { TiltCard } from "@/components/scroll3d/TiltCard";
import { EASE } from "./ui";

const HOT = new Set(ABOUT.hot.map((w) => w.toLowerCase()));

function Word({ word, range, progress }: { word: string; range: [number, number]; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, range, [0.12, 1]);
  const y = useTransform(progress, range, [18, 0]);
  const rotX = useTransform(progress, range, [-70, 0]);
  const hot = HOT.has(word.replace(/[,.]/g, "").toLowerCase());
  return (
    <motion.span
      style={{ opacity, y, rotateX: rotX, display: "inline-block", transformOrigin: "50% 100%" }}
      className={`mr-[0.28em] ${hot ? "text-bright-red text-neon-glow" : "text-white"}`}
    >
      {word}
    </motion.span>
  );
}

export function About3D() {
  const pinRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: pinRef, offset: ["start start", "end end"] });
  const words = ABOUT.statement.split(" ");

  const monoRotY = useTransform(scrollYProgress, [0, 1], [-38, 32]);
  const monoRotX = useTransform(scrollYProgress, [0, 1], [10, -6]);
  const monoScale = useTransform(scrollYProgress, [0, 0.3, 1], [0.8, 1, 1.05]);
  const monoY = useTransform(scrollYProgress, [0, 1], [80, -60]);
  const labelX = useTransform(scrollYProgress, [0, 1], ["0%", "-35%"]);

  return (
    <section id="about" className="relative">
      {/* pinned statement */}
      <div ref={pinRef} className="relative h-[260vh]">
        <div className="sticky top-0 h-screen overflow-clip flex items-center">
          <motion.div
            style={{ x: labelX }}
            className="absolute top-[9%] left-0 whitespace-nowrap font-orbitron font-black uppercase text-[22vw] leading-none text-transparent [-webkit-text-stroke:1px_rgba(255,30,60,0.14)] select-none pointer-events-none"
          >
            About CodeXa — About CodeXa
          </motion.div>

          <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3 mb-6">
                <span className="h-px w-10 bg-bright-red" />
                <span className="font-mono text-[11px] uppercase tracking-[0.35em] text-bright-red">02 — About Us</span>
              </div>
              <p className="font-orbitron font-bold text-[1.55rem] sm:text-4xl lg:text-[2.7rem] leading-[1.15] tracking-tight" style={{ perspective: 800 }}>
                {words.map((w, i) => {
                  const s = 0.05 + (i / words.length) * 0.75;
                  return <Word key={i} word={w} range={[s, s + 0.08]} progress={scrollYProgress} />;
                })}
              </p>
            </div>

            <div className="lg:col-span-5 hidden md:flex justify-center" style={{ perspective: 1300 }}>
              <motion.div
                style={{ rotateY: monoRotY, rotateX: monoRotX, scale: monoScale, y: monoY, transformStyle: "preserve-3d" }}
                className="relative w-[300px] lg:w-[360px] aspect-[3/4.3]"
              >
                <div className="absolute inset-0 rounded-[28px] overflow-hidden border border-crimson/40">
                  <ScrollVideo name="about-divider" className="scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent" />
                  <div className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.25)_50%)] bg-[length:100%_4px] mix-blend-multiply" />
                  <div className="absolute bottom-0 inset-x-0 p-6">
                    <div className="font-mono text-[10px] tracking-[0.3em] text-bright-red uppercase mb-2">{"// Motto"}</div>
                    <div className="font-orbitron font-black text-2xl text-white uppercase leading-tight">
                      {agency.motto.slice(0, 2).join(". ")}.<br />
                      {agency.motto.slice(2).join(". ")}.
                    </div>
                  </div>
                </div>
                <div className="absolute -left-10 top-10 px-3 py-2 rounded-lg glass-panel font-mono text-[10px] text-white/80 uppercase tracking-widest" style={{ transform: "translateZ(80px)" }}>
                  <span className="text-emerald-400">●</span> {agency.verticals[0]}
                </div>
                <div className="absolute -right-8 bottom-28 px-3 py-2 rounded-lg glass-panel font-mono text-[10px] text-white/80 uppercase tracking-widest" style={{ transform: "translateZ(120px)" }}>
                  {agency.verticals[2]} <span className="text-bright-red">✓</span>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* mission / vision */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className="grid md:grid-cols-2 gap-6" style={{ perspective: 1400 }}>
          {[
            { k: "Mission", v: ABOUT.mission, icon: Target },
            { k: "Vision", v: ABOUT.vision, icon: Eye },
          ].map((c, i) => {
            const I = c.icon;
            return (
              <motion.div
                key={c.k}
                initial={{ opacity: 0, rotateY: i === 0 ? -70 : 70, z: -300 }}
                whileInView={{ opacity: 1, rotateY: 0, z: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 1.1, delay: i * 0.15, ease: EASE }}
              >
                <TiltCard className="h-full rounded-3xl" max={8}>
                  <div className="h-full rounded-3xl border border-white/[0.08] bg-gradient-to-br from-crimson/[0.12] via-white/[0.03] to-transparent backdrop-blur-md p-8 sm:p-10">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-crimson flex items-center justify-center">
                        <I className="w-5 h-5 text-white" />
                      </div>
                      <span className="font-orbitron font-black uppercase tracking-[0.2em] text-white">Our {c.k}</span>
                    </div>
                    <p className="mt-6 text-xl sm:text-2xl text-white/85 leading-snug font-medium">{c.v}</p>
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>

        {/* core values */}
        <div className="mt-14">
          <div className="font-mono text-[11px] uppercase tracking-[0.35em] text-white/45 mb-5">Core values</div>
          <div className="flex flex-wrap gap-3" style={{ perspective: 900 }}>
            {ABOUT.values.map((v, i) => (
              <motion.span
                key={v}
                initial={{ opacity: 0, rotateX: 90, y: 30 }}
                whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: i * 0.07, ease: EASE }}
                className="inline-flex items-center gap-3 px-6 py-3.5 rounded-2xl border border-white/10 bg-white/[0.03] font-orbitron font-bold uppercase tracking-wider text-sm sm:text-base text-white hover:border-bright-red/60 hover:bg-crimson/10 transition-colors"
              >
                <span className="font-mono text-[10px] text-bright-red">{String(i + 1).padStart(2, "0")}</span>
                {v}
              </motion.span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
