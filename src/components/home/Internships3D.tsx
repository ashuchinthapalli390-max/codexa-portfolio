"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, MapPin, Clock, GraduationCap, Check } from "lucide-react";
import { INTERNSHIP } from "@/config/agency";
import { ScrollVideo } from "@/components/scroll3d/ScrollVideo";
import { SectionHead, OutLink, EASE } from "./ui";

const D = INTERNSHIP.domains;
const STEP = 360 / D.length;

export function Internships3D() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const ringRot = useTransform(scrollYProgress, [0.1, 0.9], [30, -STEP * (D.length - 1) - 30]);
  const ringTilt = useTransform(scrollYProgress, [0, 0.5, 1], [18, 8, -6]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.25, 1]);

  return (
    <section id="internships" ref={ref} className="relative py-28 sm:py-36 overflow-clip">
      {/* video backdrop */}
      <motion.div className="absolute inset-0 opacity-25" style={{ scale: bgScale }}>
        <ScrollVideo name="internship-bg" />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-[#050505]/70 to-[#050505]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6">
          <SectionHead index="08" label="Internship Program" title={INTERNSHIP.program.replace(" Internship", "")} accent="Internship" />

          <div className="mt-8 grid grid-cols-3 gap-3 max-w-lg">
            {[
              { icon: MapPin, k: "Mode", v: INTERNSHIP.mode },
              { icon: Clock, k: "Duration", v: INTERNSHIP.duration },
              { icon: GraduationCap, k: "Domains", v: String(D.length) },
            ].map((s, i) => {
              const I = s.icon;
              return (
                <motion.div
                  key={s.k}
                  initial={{ opacity: 0, rotateX: -80 }}
                  whileInView={{ opacity: 1, rotateX: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: i * 0.1, ease: EASE }}
                  style={{ transformPerspective: 800 }}
                  className="rounded-2xl border border-white/10 bg-black/50 backdrop-blur-md p-4"
                >
                  <I className="w-4 h-4 text-bright-red" />
                  <div className="mt-3 font-mono text-[10px] uppercase tracking-widest text-white/45">{s.k}</div>
                  <div className="font-orbitron font-bold text-white">{s.v}</div>
                </motion.div>
              );
            })}
          </div>

          <div className="mt-8">
            <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-white/45 mb-4">Internship benefits</div>
            <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2.5">
              {INTERNSHIP.benefits.map((b, i) => (
                <motion.li
                  key={b}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.05 }}
                  className="flex items-center gap-2.5 text-sm text-white/80"
                >
                  <Check className="w-4 h-4 text-bright-red shrink-0" /> {b}
                </motion.li>
              ))}
            </ul>
          </div>

          <div className="mt-10">
            <OutLink href={INTERNSHIP.url}>
              Explore Internships <ArrowUpRight className="w-4 h-4" />
            </OutLink>
          </div>
        </div>

        {/* rotating ring of internship domains */}
        <div className="lg:col-span-6 h-[460px] sm:h-[520px] flex items-center justify-center" style={{ perspective: 1400 }}>
          <motion.div style={{ rotateX: ringTilt, transformStyle: "preserve-3d" }}>
            <motion.div style={{ rotateY: ringRot, transformStyle: "preserve-3d" }} className="relative w-[230px] h-[300px] sm:w-[250px] sm:h-[320px]">
              {D.map((d, i) => (
                <div
                  key={d.code}
                  className="absolute inset-0"
                  style={{ transform: `rotateY(${i * STEP}deg) translateZ(260px)`, backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" }}
                >
                  <div className="h-full rounded-3xl border border-bright-red/40 bg-gradient-to-b from-crimson/25 via-[#0b0b0b]/95 to-[#060606] p-6 flex flex-col justify-between">
                    <span className="font-mono text-[10px] text-white/45 tracking-widest">Track {String(i + 1).padStart(2, "0")}</span>
                    <div>
                      <div className="font-orbitron font-black text-5xl text-bright-red text-neon-glow">{d.code}</div>
                      <div className="mt-3 font-orbitron font-bold uppercase text-white text-sm leading-snug tracking-wide">{d.name}</div>
                    </div>
                    <div className="font-mono text-[10px] uppercase tracking-widest text-white/40">{INTERNSHIP.mode} · {INTERNSHIP.duration}</div>
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
