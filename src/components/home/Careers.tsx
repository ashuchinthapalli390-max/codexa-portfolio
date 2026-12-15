"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { CAREERS, INTERNSHIP } from "@/config/agency";
import { TiltCard } from "@/components/scroll3d/TiltCard";
import { SectionHead, OutLink, EASE } from "./ui";

export function Careers() {
  return (
    <section id="careers" className="relative py-28 sm:py-36">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6">
          <SectionHead index="12" label="Careers" title="Grow with" accent="CodeXa" intro={CAREERS.intro} />
          <div className="mt-10 flex flex-wrap gap-3">
            <OutLink href={CAREERS.url}>
              View open positions <ArrowUpRight className="w-4 h-4" />
            </OutLink>
            <OutLink href={INTERNSHIP.url} variant="ghost">
              Internships <ArrowUpRight className="w-4 h-4" />
            </OutLink>
          </div>
        </div>
        <div className="lg:col-span-6 grid grid-cols-2 gap-4" style={{ perspective: 1400 }}>
          {CAREERS.points.map((c, i) => (
            <motion.div
              key={c}
              initial={{ opacity: 0, rotateY: 90, x: 40 }}
              whileInView={{ opacity: 1, rotateY: 0, x: 0 }}
              viewport={{ once: true, margin: "-6%" }}
              transition={{ duration: 0.9, delay: i * 0.08, ease: EASE }}
            >
              <TiltCard className="h-full rounded-2xl" max={10}>
                <div className="h-full rounded-2xl border border-white/[0.08] bg-white/[0.03] backdrop-blur-md p-5 hover:border-bright-red/50 transition-colors">
                  <span className="font-mono text-[10px] text-bright-red">{String(i + 1).padStart(2, "0")}</span>
                  <div className="mt-6 font-orbitron font-bold uppercase text-white text-sm tracking-wider">{c}</div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
