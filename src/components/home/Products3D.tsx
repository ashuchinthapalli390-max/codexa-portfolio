"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Store } from "lucide-react";
import { PRODUCTS, FEATURED_PRODUCTS, SITES, Product } from "@/config/agency";
import { Icon } from "./ui";

/** 3 featured products, then a "Visit Store" card for the rest. */
const N = FEATURED_PRODUCTS.length + 1;
const MORE = PRODUCTS.filter((p) => !p.featured);

/** 3D coverflow transform for card `i`. */
function useCoverflow(i: number, progress: MotionValue<number>) {
  const d = useTransform(progress, (v) => v * (N - 1) - i);
  return {
    rotateY: useTransform(d, [-2, 0, 2], [38, 0, -38]),
    z: useTransform(d, [-2, 0, 2], [-260, 0, -260]),
    opacity: useTransform(d, [-3, -1.6, 0, 1.6, 3], [0.15, 0.6, 1, 0.6, 0.15]),
  };
}

const CARD = "shrink-0 w-[82vw] sm:w-[460px] h-[min(560px,68vh)] rounded-[28px] overflow-hidden relative flex flex-col";

function ProductCard({ p, i, progress }: { p: Product; i: number; progress: MotionValue<number> }) {
  const style = useCoverflow(i, progress);
  const live = p.status.toLowerCase().startsWith("available");

  return (
    <motion.article style={{ ...style, transformStyle: "preserve-3d" }} className={`${CARD} border border-white/10 bg-gradient-to-br from-[#151515] via-[#0b0b0b] to-[#070707]`}>
      <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-crimson/20 hidden" />

      <div className="relative h-[42%] border-b border-white/[0.06] flex items-center justify-center overflow-hidden">
        {p.screenshots?.length ? (
          <div className="flex gap-3 h-full py-5 px-5">
            {p.screenshots.map((s, k) => (
              <img
                key={s}
                src={s}
                alt={`${p.name} screenshot ${k + 1}`}
                loading="lazy"
                className="h-full rounded-xl object-cover border border-white/10 shadow-xl"
                style={{ transform: `rotate(${(k - 1) * 4}deg) translateY(${k === 1 ? -6 : 6}px)` }}
              />
            ))}
          </div>
        ) : (
          <div className="relative" style={{ transform: "translateZ(60px)" }}>
            <div className="absolute inset-0 rounded-3xl bg-crimson/40 hidden animate-pulse-slow" />
            <div className="relative w-24 h-24 rounded-3xl bg-gradient-to-br from-crimson to-deep-red border border-bright-red/60 flex items-center justify-center">
              <Icon name={p.icon} className="w-10 h-10 text-white" />
            </div>
          </div>
        )}
        <span className="absolute top-4 left-5 font-mono text-[10px] text-white/35 tracking-widest">{String(i + 1).padStart(2, "0")}</span>
        <span
          className={`absolute top-4 right-5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border font-mono text-[10px] uppercase tracking-widest ${
            live ? "border-emerald-400/40 text-emerald-300" : "border-white/15 text-white/55"
          }`}
        >
          <span className={`w-1.5 h-1.5 rounded-full ${live ? "bg-emerald-400" : "bg-amber-400"}`} />
          {p.status}
        </span>
      </div>

      <div className="relative flex-1 p-6 sm:p-7 flex flex-col">
        <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-bright-red">{p.category}</div>
        <h3 className="mt-2 font-orbitron font-black uppercase text-white text-2xl sm:text-3xl tracking-tight">{p.name}</h3>
        <p className="mt-3 text-sm text-white/60 leading-relaxed">{p.description}</p>
        <ul className="mt-4 space-y-2">
          {p.features.map((f) => (
            <li key={f} className="flex items-center gap-2.5 text-sm text-white/80">
              <CheckCircle2 className="w-4 h-4 text-bright-red shrink-0" /> {f}
            </li>
          ))}
        </ul>
        <div className="mt-auto pt-5">
          <a
            href={p.url || SITES.store}
            className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 font-orbitron text-[11px] font-bold uppercase tracking-[0.2em] text-white hover:border-bright-red hover:bg-crimson/10 transition"
          >
            {p.url ? "Official website" : "View on Store"} <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </motion.article>
  );
}

function StoreCard({ progress }: { progress: MotionValue<number> }) {
  const style = useCoverflow(N - 1, progress);
  return (
    <motion.a
      href={SITES.store}
      style={{ ...style, transformStyle: "preserve-3d" }}
      className={`${CARD} group border border-bright-red/50 bg-gradient-to-br from-crimson/35 via-[#120406] to-[#070707] p-8 sm:p-10 justify-between`}
    >
      <div className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-crimson/30 hidden" />
      <div className="relative">
        <div className="w-16 h-16 rounded-2xl bg-crimson flex items-center justify-center" style={{ transform: "translateZ(50px)" }}>
          <Store className="w-7 h-7 text-white" />
        </div>
        <div className="mt-8 font-mono text-[10px] uppercase tracking-[0.3em] text-bright-red">CodeXa Store</div>
        <h3 className="mt-2 font-orbitron font-black uppercase text-white text-3xl sm:text-4xl tracking-tight leading-none">
          {MORE.length}+ more
          <br />
          products
        </h3>
        <div className="mt-6 flex flex-wrap gap-2">
          {MORE.map((p) => (
            <span key={p.name} className="px-3 py-1.5 rounded-lg border border-white/10 bg-black/30 font-mono text-xs text-white/75">
              {p.name}
            </span>
          ))}
        </div>
      </div>
      <span className="relative inline-flex w-fit items-center gap-2 rounded-xl bg-crimson px-7 py-3.5 font-orbitron text-xs font-bold uppercase tracking-[0.2em] text-white transition-shadow">
        Visit Store <ArrowUpRight className="w-4 h-4" />
      </span>
    </motion.a>
  );
}

export function Products3D() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const p = useTransform(scrollYProgress, [0.08, 0.92], [0, 1], { clamp: true });
  // keep the active card centred: shift the track by whole cards
  const x = useTransform(p, (v) => `calc(50vw - var(--card) / 2 - ${v * (N - 1)} * (var(--card) + var(--gap)))`);
  const bar = useTransform(p, [0, 1], ["0%", "100%"]);

  return (
    <section id="products" ref={ref} className="relative h-[340vh]">
      <div className="sticky top-0 h-screen overflow-clip flex flex-col">
        <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 flex items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="h-px w-10 bg-bright-red" />
              <span className="font-mono text-[11px] uppercase tracking-[0.35em] text-bright-red">04 — Our Products</span>
            </div>
            <h2 className="font-orbitron font-black uppercase text-white text-3xl sm:text-5xl lg:text-6xl leading-none tracking-tight">
              Built by <span className="text-transparent [-webkit-text-stroke:1.5px_#FF1E3C]">CodeXa</span>
            </h2>
          </div>
          <div className="hidden sm:flex flex-col items-end gap-4 mb-1">
            <a
              href={SITES.store}
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-5 py-2.5 font-orbitron text-[11px] font-bold uppercase tracking-[0.2em] text-white backdrop-blur-md hover:border-bright-red hover:bg-crimson/10 transition"
            >
              <Store className="w-4 h-4" /> Visit Store
            </a>
            <div className="h-[2px] w-40 bg-white/10 overflow-hidden">
              <motion.div className="h-full bg-bright-red" style={{ width: bar }} />
            </div>
          </div>
        </div>

        <div
          className="relative flex-1 flex items-center [--card:82vw] [--gap:20px] sm:[--card:460px] sm:[--gap:40px]"
          style={{ perspective: 1600 }}
        >
          <motion.div style={{ x, transformStyle: "preserve-3d" }} className="flex gap-[var(--gap)] will-change-transform">
            {FEATURED_PRODUCTS.map((prod, i) => (
              <ProductCard key={prod.name} p={prod} i={i} progress={p} />
            ))}
            <StoreCard progress={p} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
