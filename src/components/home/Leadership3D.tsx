"use client";

import React, { useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { useLeaders, LeaderView, initials } from "@/lib/leaders";
import { leaderUrl } from "@/config/agency";
import { TiltCard } from "@/components/scroll3d/TiltCard";
import { EASE } from "./ui";

function LeaderCard({ l, i }: { l: LeaderView; i: number }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, rotateY: -60, z: -400, y: 60 }}
      whileInView={{ opacity: 1, rotateY: 0, z: 0, y: 0 }}
      exit={{ opacity: 0, scale: 0.9, rotateX: 40 }}
      viewport={{ once: true, margin: "-8%" }}
      transition={{ duration: 1, delay: (i % 3) * 0.12, ease: EASE }}
    >
      <TiltCard className="h-full rounded-3xl" max={12}>
        <a
          href={leaderUrl(l.slug)}
          aria-label={`View ${l.name}'s details`}
          className="group block w-full text-left h-full rounded-3xl overflow-hidden border border-white/[0.08] bg-[#0a0a0a]/85 backdrop-blur-md hover:border-bright-red/50 transition-colors"
        >
          <div className="relative aspect-[4/4.2] overflow-hidden bg-gradient-to-br from-crimson/25 via-[#101010] to-black">
            {l.photo ? (
              <img
                src={l.photo}
                alt={l.name}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover grayscale-[35%] group-hover:grayscale-0 transition duration-700 group-hover:scale-105"
                style={{ objectPosition: l.objectPosition }}
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <span className="font-orbitron font-black text-6xl text-white/80 tracking-wider">{initials(l.name)}</span>
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent" />
            <span className="absolute top-4 left-4 font-mono text-[10px] text-white/50 tracking-widest">{String(i + 1).padStart(2, "0")}</span>
            <span className="absolute top-4 right-4 p-2 rounded-full bg-black/50 border border-white/10 text-white/70 group-hover:text-white group-hover:border-bright-red transition">
              <ArrowUpRight className="w-4 h-4" />
            </span>
            <div className="absolute bottom-0 inset-x-0 p-5" style={{ transform: "translateZ(40px)" }}>
              <h3 className="font-orbitron font-black uppercase text-white text-xl tracking-tight">{l.name}</h3>
              <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-bright-red">{l.designation}</p>
              <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.25em] text-white/50 group-hover:text-white transition-colors">View details →</p>
            </div>
          </div>
        </a>
      </TiltCard>
    </motion.div>
  );
}

export function Leadership3D() {
  const { leaders } = useLeaders();
  const [showAll, setShowAll] = useState(false);
  const main = leaders.filter((l) => l.tier === "main");
  const extended = leaders.filter((l) => l.tier === "extended");

  // fly-through title
  const introRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: introRef, offset: ["start start", "end end"] });
  const z = useTransform(scrollYProgress, [0, 1], [-900, 650]);
  const opacity = useTransform(scrollYProgress, [0, 0.25, 0.75, 1], [0, 1, 1, 0]);
  const blur = useTransform(scrollYProgress, [0, 0.25, 0.8, 1], ["blur(14px)", "blur(0px)", "blur(0px)", "blur(10px)"]);
  const lineScale = useTransform(scrollYProgress, [0.2, 0.6], [0, 1]);

  return (
    <section id="leadership" className="relative">
      <div ref={introRef} className="relative h-[180vh]">
        <div className="sticky top-0 h-screen overflow-clip flex items-center justify-center" style={{ perspective: 900 }}>
          <motion.div style={{ z, opacity, filter: blur }} className="text-center px-4">
            <div className="font-mono text-[11px] uppercase tracking-[0.4em] text-bright-red mb-5">05 — Leadership</div>
            <h2 className="font-orbitron font-black uppercase text-white text-[13vw] sm:text-[9vw] leading-[0.85] tracking-tighter">
              The minds
              <br />
              <span className="text-transparent [-webkit-text-stroke:2px_#FF1E3C]">behind</span> CodeXa
            </h2>
          </motion.div>
          <motion.div style={{ scaleX: lineScale }} className="absolute bottom-[22%] left-1/2 -translate-x-1/2 w-[40vw] h-px bg-gradient-to-r from-transparent via-bright-red to-transparent" />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-28">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6" style={{ perspective: 1600 }}>
          {main.map((l, i) => (
            <LeaderCard key={l.slug} l={l} i={i} />
          ))}
          <AnimatePresence>
            {showAll && extended.map((l, i) => <LeaderCard key={l.slug} l={l} i={main.length + i} />)}
          </AnimatePresence>
        </div>

        {extended.length > 0 && (
          <div className="mt-12 flex justify-center">
            <button
              onClick={() => setShowAll((v) => !v)}
              className="group inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-7 py-3.5 font-orbitron text-xs font-bold uppercase tracking-[0.2em] text-white backdrop-blur-md hover:border-bright-red hover:bg-crimson/10 transition"
            >
              {showAll ? "Show main leadership" : "View All Leadership"}
              <ChevronDown className={`w-4 h-4 transition-transform ${showAll ? "rotate-180" : ""}`} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
