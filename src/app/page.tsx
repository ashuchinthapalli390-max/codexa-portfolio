"use client";

import React, { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import "./globals.css";
import { motion } from "framer-motion";
import { CodexaCinematicIntro } from "@/components/intro/CodexaCinematicIntro";
import { Navbar } from "@/components/sections/Navbar";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SmoothScroll } from "@/components/scroll/SmoothScroll";
import { ScrollHUD } from "@/components/scroll/ScrollHUD";
import { Hero3D } from "@/components/scroll3d/Hero3D";
import { Reveal3D } from "@/components/scroll3d/Reveal3D";
import { About3D } from "@/components/home/About3D";
import { Services3D } from "@/components/home/Services3D";
import { Products3D } from "@/components/home/Products3D";
import { Leadership3D } from "@/components/home/Leadership3D";
import { Technologies3D } from "@/components/home/Technologies3D";
import { Solutions3D } from "@/components/home/Solutions3D";
import { Internships3D } from "@/components/home/Internships3D";
import { Research3D } from "@/components/home/Research3D";
import { Process3D } from "@/components/home/Process3D";
import { Why3D } from "@/components/home/Why3D";
import { Careers } from "@/components/home/Careers";
import { Resources } from "@/components/home/Resources";
import { Ecosystem3D } from "@/components/home/Ecosystem3D";
import { ClosingPortal } from "@/components/home/ClosingPortal";

// WebGL scene is client-only and code-split so text paints first.
const CodexaScene = dynamic(() => import("@/components/three/CodexaScene"), { ssr: false });

/**
 * CodeXa Agency main website — public agency details only.
 * Order follows the site content brief (01 Home … 17 Footer); Login opens the auth site.
 */
export default function Home() {
  const [introActive, setIntroActive] = useState(true);

  useEffect(() => {
    // skip the intro if it was already watched this session (unless forced)
    try {
      const q = new URLSearchParams(window.location.search);
      const force = q.get("replayIntro") === "1" || q.get("intro") === "force";
      const seen = sessionStorage.getItem("codexa_intro_seen_v1") === "1" || sessionStorage.getItem("codexa_intro_seen_v2") === "1";
      if (seen && !force) setIntroActive(false);
    } catch {
      // ignore
    }
  }, []);

  return (
    <div className="relative min-h-screen bg-[#050505] w-full overflow-x-clip">
      <CodexaCinematicIntro onComplete={() => setIntroActive(false)} />

      {/* fixed WebGL world — the camera flies through it (and past the CodeXa spider) as you scroll */}
      <CodexaScene />
      <SmoothScroll />

      <motion.div
        initial={{ opacity: introActive ? 0.2 : 1 }}
        animate={{ opacity: introActive ? 0.2 : 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="w-full relative"
      >
        <Navbar />
        <ScrollHUD />

        <main className="w-full relative">
          <Hero3D ready={!introActive} />
          <About3D />
          <Services3D />
          <Products3D />

          <Leadership3D />

          <div className="scene-panel">
            <Technologies3D />
            <Reveal3D>
              <Solutions3D />
            </Reveal3D>
          </div>

          <Internships3D />
          <div className="scene-panel">
            <Research3D />
          </div>
          <div className="scene-panel">
            <Process3D />
            <Why3D />
          </div>

          <div className="scene-panel">
            <Reveal3D>
              <Careers />
            </Reveal3D>
            <Reveal3D intensity={0.7}>
              <Resources />
            </Reveal3D>
          </div>

          <div className="scene-panel">
            <Ecosystem3D />
          </div>

          <ClosingPortal />
        </main>

        <SiteFooter />
      </motion.div>
    </div>
  );
}
