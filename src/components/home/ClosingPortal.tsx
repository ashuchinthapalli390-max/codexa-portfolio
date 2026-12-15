"use client";

import React, { useRef } from "react";
import { motion, useMotionTemplate, useScroll, useTransform } from "framer-motion";
import { MessageSquareText, Lock, ArrowUpRight } from "lucide-react";
import { agency, CONTACT_URL } from "@/config/agency";
import { ScrollVideo } from "@/components/scroll3d/ScrollVideo";
import { loginUrl } from "@/lib/site-urls";

/** Closing portal: the video opens through a growing circle. Contact happens on the contact site. */
export function ClosingPortal() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const r = useTransform(scrollYProgress, [0, 0.55], [6, 110]);
  const clip = useMotionTemplate`circle(${r}% at 50% 50%)`;
  const vidScale = useTransform(scrollYProgress, [0, 1], [1.6, 1]);
  const titleScale = useTransform(scrollYProgress, [0, 0.6], [2.6, 1]);
  const titleO = useTransform(scrollYProgress, [0.15, 0.45], [0, 1]);
  const ctaO = useTransform(scrollYProgress, [0.5, 0.7], [0, 1]);
  const ctaY = useTransform(scrollYProgress, [0.5, 0.7], [40, 0]);
  const ringRot = useTransform(scrollYProgress, [0, 1], [0, 180]);

  return (
    <section id="get-started" ref={ref} className="relative h-[220vh]">
      <div className="sticky top-0 h-screen overflow-clip flex items-center justify-center">
        <motion.div style={{ rotate: ringRot }} className="absolute w-[70vmin] h-[70vmin] rounded-full border border-dashed border-bright-red/40" />
        <motion.div className="absolute inset-0" style={{ clipPath: clip }}>
          <motion.div className="absolute inset-0" style={{ scale: vidScale }}>
            <ScrollVideo name="final-cta" />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/45 to-black/85" />
        </motion.div>

        <div className="relative z-10 text-center px-4">
          <motion.div style={{ scale: titleScale, opacity: titleO }}>
            <div className="font-mono text-[11px] uppercase tracking-[0.4em] text-bright-red mb-5">{agency.motto.join(" · ")}</div>
            <h2 className="font-orbitron font-black uppercase text-white text-[12vw] sm:text-[8vw] leading-[0.88] tracking-tighter">
              Let&apos;s build
              <br />
              <span className="text-bright-red text-neon-glow">what&apos;s next</span>
            </h2>
          </motion.div>
          <motion.div style={{ opacity: ctaO, y: ctaY }} className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href={CONTACT_URL}
              className="inline-flex items-center gap-2 rounded-xl bg-crimson px-8 py-4 font-orbitron text-xs font-bold uppercase tracking-[0.2em] text-white transition-shadow"
            >
              <MessageSquareText className="w-4 h-4" /> Contact us <ArrowUpRight className="w-4 h-4" />
            </a>
            <a
              href={loginUrl()}
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/40 backdrop-blur-md px-7 py-4 font-orbitron text-xs font-bold uppercase tracking-[0.2em] text-white hover:border-bright-red transition-colors"
            >
              <Lock className="w-4 h-4" /> Login
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
