"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, MessageSquareText } from "lucide-react";
import { ECOSYSTEM, DOMAIN, CONTACT_URL } from "@/config/agency";
import { SectionHead, EASE } from "./ui";
import { VenomNetwork } from "./VenomNetwork";

const NODES = ECOSYSTEM.filter((e) => e.domain !== DOMAIN);

function ContactButton() {
  return (
    <a
      href={CONTACT_URL}
      className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-xl bg-crimson px-8 py-4 font-orbitron text-xs font-bold uppercase tracking-[0.2em] text-white transition-shadow"
    >
      <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
      <MessageSquareText className="relative w-4 h-4" />
      <span className="relative">Contact us for more details</span>
      <ArrowRight className="relative w-4 h-4 transition-transform group-hover:translate-x-1" />
    </a>
  );
}

function NodeCard({ name, d, i }: { name: string; d: string; i: number }) {
  return (
    <div className="w-[190px] rounded-2xl border border-white/10 bg-[#0a0a0a]/95 backdrop-blur-md px-4 py-3.5 text-center hover:border-bright-red/60 transition">
      <div className="font-mono text-[9px] text-bright-red tracking-widest">{String(i + 1).padStart(2, "0")}</div>
      <div className="mt-1 font-orbitron font-bold uppercase text-[12px] text-white tracking-wider">{name.replace("CodeXa ", "")}</div>
      <div className="mt-1 text-[11px] leading-snug text-white/50">{d}</div>
    </div>
  );
}

export function Ecosystem3D() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const draw = useTransform(scrollYProgress, [0.3, 1], [0, 1]);
  const tilt = useTransform(scrollYProgress, [0, 1], [32, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.8, 1]);
  // the core starts deep behind the page and pushes forward
  const coreZ = useTransform(scrollYProgress, [0, 0.8], [-500, 0]);
  const coreScale = useTransform(scrollYProgress, [0.2, 0.8], [0.4, 1]);
  const spin = useTransform(scrollYProgress, [0, 1], [-35, 0]);

  return (
    <section id="ecosystem" className="relative py-28 sm:py-36 overflow-clip">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHead
          index="14"
          label="Agency Ecosystem"
          title="One agency."
          accent="Connected platforms."
          align="center"
          intro="CodeXa runs a set of connected platforms for careers, internships, apps, developer tools, documentation and support."
        />
      </div>

      {/* desktop: the venom core comes forward and reaches out to every platform */}
      <div ref={ref} className="hidden md:flex justify-center mt-10" style={{ perspective: 1400 }}>
        <motion.div style={{ rotateX: tilt, scale, z: coreZ }}>
          <VenomNetwork
            className="w-[760px] h-[660px]"
            rx={0.38}
            ry={0.39}
            coreRadius={86}
            grow={draw}
            spin={spin}
            core={
              <motion.div style={{ scale: coreScale }} className="flex flex-col items-center">
                <img src="/assets/images/logo.jpeg" alt="" className="w-12 h-12 rounded-xl object-cover" />
                <span className="mt-2 font-orbitron font-black text-xs uppercase tracking-wider text-white">CodeXa Agency</span>
                <span className="font-mono text-[9px] text-white/55">{DOMAIN}</span>
              </motion.div>
            }
            nodes={NODES.map((n, i) => ({
              key: n.domain,
              node: (
                <motion.div
                  initial={{ opacity: 0, scale: 0.4 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: 0.5 + i * 0.09, ease: EASE }}
                >
                  <NodeCard name={n.name} d={n.d} i={i} />
                </motion.div>
              ),
            }))}
          />
        </motion.div>
      </div>

      {/* mobile: list */}
      <div className="md:hidden max-w-7xl mx-auto px-4 mt-10 grid grid-cols-2 gap-3">
        {NODES.map((n, i) => (
          <motion.div
            key={n.domain}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.05 }}
            className="rounded-2xl border border-white/10 bg-[#0a0a0a]/90 px-4 py-3.5"
          >
            <div className="font-orbitron font-bold uppercase text-xs text-white tracking-wider">{n.name.replace("CodeXa ", "")}</div>
            <div className="mt-1 text-[11px] leading-snug text-white/50">{n.d}</div>
          </motion.div>
        ))}
      </div>

      <div className="relative mt-10 md:mt-14 flex justify-center px-4">
        <ContactButton />
      </div>
    </section>
  );
}
