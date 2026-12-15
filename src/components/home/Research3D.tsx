"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { FlaskConical } from "lucide-react";
import { RESEARCH } from "@/config/agency";
import { SectionHead, EASE } from "./ui";
import { VenomNetwork } from "./VenomNetwork";

function Label({ label, i }: { label: string; i: number }) {
  return (
    <div className="w-max px-4 py-2.5 rounded-xl border border-white/10 bg-[#0a0a0a]/90 backdrop-blur-md font-orbitron font-bold uppercase text-[10px] sm:text-xs tracking-wider text-white/85 hover:border-bright-red/60 hover:text-white transition-colors">
      <span className="text-bright-red mr-2 font-mono">{String(i + 1).padStart(2, "0")}</span>
      {label}
    </div>
  );
}

export function Research3D() {
  const ref = useRef<HTMLElement>(null);
  const mapRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const { scrollYProgress: enter } = useScroll({ target: mapRef, offset: ["start end", "center center"] });
  const spin = useTransform(scrollYProgress, [0, 1], [-30, 50]);
  const grow = useTransform(enter, [0.3, 1], [0, 1]);
  // the core rises out of the background and comes to the front
  const z = useTransform(enter, [0, 0.85], [-600, 0]);
  const tilt = useTransform(enter, [0, 1], [30, 0]);
  const coreScale = useTransform(enter, [0.2, 0.85], [0.4, 1]);

  return (
    <section id="research" ref={ref} className="relative py-28 sm:py-36 overflow-clip">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHead index="09" label="Research & Development" title="Where we" accent="explore" align="center" intro="The areas our R&D work focuses on today." />
      </div>

      {/* desktop: venom core with a tendril to every research area */}
      <div ref={mapRef} className="hidden md:flex justify-center mt-10" style={{ perspective: 1400 }}>
        <motion.div style={{ z, rotateX: tilt }}>
          <VenomNetwork
            className="w-[min(1000px,92vw)] h-[620px]"
            rx={0.4}
            ry={0.41}
            coreRadius={72}
            grow={grow}
            spin={spin}
            core={
              <motion.div style={{ scale: coreScale }} className="flex flex-col items-center">
                <FlaskConical className="w-7 h-7 text-bright-red" />
                <span className="mt-2 font-orbitron font-black text-xs uppercase tracking-wider text-white">
                  CodeXa
                  <br />
                  R&amp;D
                </span>
              </motion.div>
            }
            nodes={RESEARCH.map((r, i) => ({
              key: r,
              node: (
                <motion.div
                  initial={{ opacity: 0, scale: 0.4 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.4 + i * 0.07, ease: EASE }}
                >
                  <Label label={r} i={i} />
                </motion.div>
              ),
            }))}
          />
        </motion.div>
      </div>

      {/* mobile: list */}
      <div className="md:hidden max-w-7xl mx-auto px-4 mt-10 flex flex-wrap justify-center gap-2.5">
        {RESEARCH.map((r, i) => (
          <motion.div
            key={r}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: i * 0.04 }}
          >
            <Label label={r} i={i} />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
