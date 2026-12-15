"use client";

import React from "react";
import { motion } from "framer-motion";
import { SOLUTIONS } from "@/config/agency";
import { TiltCard } from "@/components/scroll3d/TiltCard";
import { SectionHead, Icon, EASE } from "./ui";

export function Solutions3D() {
  return (
    <section id="solutions" className="relative py-28 sm:py-36">
      <div className="absolute inset-0 hidden bg-[radial-gradient(50%_40%_at_20%_30%,rgba(217,4,41,0.10),transparent_70%)] pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHead index="07" label="Business Solutions" title="Built for every" accent="industry" intro="From a first MVP to enterprise platforms — solutions shaped around how each industry works." />

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-5 gap-4" style={{ perspective: 1600 }}>
          {SOLUTIONS.map((s, i) => (
            <motion.div
              key={s.industry}
              initial={{ opacity: 0, z: -600, rotateY: (i % 5 - 2) * 14, y: 80 }}
              whileInView={{ opacity: 1, z: 0, rotateY: 0, y: 0 }}
              viewport={{ once: true, margin: "-6%" }}
              transition={{ duration: 1.1, delay: (i % 5) * 0.08, ease: EASE }}
            >
              <TiltCard className="h-full rounded-2xl" max={12}>
                <div className="h-full rounded-2xl border border-white/[0.08] bg-gradient-to-b from-white/[0.05] to-white/[0.01] backdrop-blur-md p-5 hover:border-bright-red/50 transition-colors">
                  <div className="w-11 h-11 rounded-xl bg-crimson/15 border border-crimson/40 flex items-center justify-center" style={{ transform: "translateZ(40px)" }}>
                    <Icon name={s.icon} className="w-5 h-5 text-bright-red" />
                  </div>
                  <h3 className="mt-6 font-orbitron font-bold uppercase text-white text-sm tracking-wider" style={{ transform: "translateZ(25px)" }}>
                    {s.industry}
                  </h3>
                  <p className="mt-2 text-sm text-white/55 leading-relaxed">{s.solution}</p>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
