"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Plus, HelpCircle } from "lucide-react";
import { RESOURCES, SITES, FAQ, CONTACT_URL } from "@/config/agency";
import { scrollToId } from "@/lib/scroll-store";
import { SectionHead, Icon, OutLink, EASE } from "./ui";

const CATEGORIES = Array.from(new Set(FAQ.map((f) => f.category)));

function FaqList() {
  const [cat, setCat] = useState(CATEGORIES[0]);
  const [open, setOpen] = useState<number | null>(0);
  const items = FAQ.filter((f) => f.category === cat);

  return (
    <div className="mt-20 grid lg:grid-cols-12 gap-10">
      <div className="lg:col-span-4">
        <div className="flex items-center gap-3 mb-4">
          <span className="h-px w-10 bg-bright-red" />
          <span className="font-mono text-[11px] uppercase tracking-[0.35em] text-bright-red">FAQ</span>
        </div>
        <h3 className="font-orbitron font-black uppercase text-white text-2xl sm:text-4xl tracking-tight leading-none">
          Frequently asked <span className="text-transparent [-webkit-text-stroke:1.2px_#FF1E3C]">questions</span>
        </h3>
        <p className="mt-4 text-sm text-white/55 leading-relaxed max-w-sm">Can&apos;t find your answer? Write to us and the team will get back to you.</p>
        <a
          href={CONTACT_URL}
          className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 font-orbitron text-[11px] font-bold uppercase tracking-[0.2em] text-white hover:border-bright-red hover:bg-crimson/10 transition"
        >
          <HelpCircle className="w-4 h-4" /> Ask a question
        </a>
      </div>

      <div className="lg:col-span-8">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="FAQ categories">
          {CATEGORIES.map((c) => {
            const on = c === cat;
            return (
              <button
                key={c}
                role="tab"
                aria-selected={on}
                onClick={() => {
                  setCat(c);
                  setOpen(0);
                }}
                className={`relative px-4 py-2 rounded-full font-orbitron text-[10px] font-bold uppercase tracking-[0.18em] transition-colors ${
                  on ? "text-white" : "text-white/55 hover:text-white border border-white/10"
                }`}
              >
                {on && <motion.span layoutId="faq-tab" className="absolute inset-0 rounded-full bg-crimson" transition={{ type: "spring", stiffness: 380, damping: 30 }} />}
                <span className="relative">{c}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-6 space-y-3">
          {items.map((f, i) => {
            const on = open === i;
            return (
              <motion.div
                key={`${cat}-${f.q}`}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className={`rounded-2xl border transition-colors ${on ? "border-bright-red/50 bg-crimson/[0.08]" : "border-white/[0.08] bg-[#0a0a0a]/80 hover:border-white/20"}`}
              >
                <button onClick={() => setOpen(on ? null : i)} aria-expanded={on} className="w-full flex items-center justify-between gap-6 px-5 sm:px-6 py-5 text-left">
                  <span className="flex items-baseline gap-4">
                    <span className="font-mono text-[10px] text-bright-red">{String(i + 1).padStart(2, "0")}</span>
                    <span className={`font-semibold text-sm sm:text-base transition-colors ${on ? "text-white" : "text-white/80"}`}>{f.q}</span>
                  </span>
                  <span className={`shrink-0 w-8 h-8 rounded-full border flex items-center justify-center transition ${on ? "border-bright-red bg-crimson" : "border-white/15"}`}>
                    <Plus className={`w-4 h-4 text-white transition-transform duration-300 ${on ? "rotate-45" : ""}`} />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {on && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }} className="overflow-hidden">
                      <p className="px-5 sm:px-6 pb-5 pl-[3.25rem] sm:pl-[3.5rem] text-sm text-white/65 leading-relaxed">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function Resources() {
  return (
    <section id="resources" className="relative py-28 sm:py-36">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <SectionHead index="13" label="Resources" title="Learn &" accent="explore" intro="Guides, documentation, release notes and updates from the CodeXa team." />
          <OutLink href={SITES.docs} variant="ghost" className="shrink-0">
            Open CodeXa Docs <ArrowUpRight className="w-4 h-4" />
          </OutLink>
        </div>

        <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-4" style={{ perspective: 1400 }}>
          {RESOURCES.filter((r) => r.title !== "Frequently Asked Questions").map((r, i) => (
            <motion.a
              key={r.title}
              href={SITES.docs}
              initial={{ opacity: 0, rotateX: -70, y: -40 }}
              whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
              viewport={{ once: true, margin: "-6%" }}
              transition={{ duration: 0.8, delay: (i % 4) * 0.08, ease: EASE }}
              style={{ transformOrigin: "50% 0%" }}
              className="group rounded-2xl border border-white/[0.08] bg-[#0a0a0a]/80 backdrop-blur-md p-5 hover:border-bright-red/50 hover:-translate-y-1 transition"
            >
              <div className="flex items-center justify-between">
                <Icon name={r.icon} className="w-5 h-5 text-bright-red" />
                <ArrowUpRight className="w-4 h-4 text-white/25 group-hover:text-white transition" />
              </div>
              <div className="mt-6 font-orbitron font-bold uppercase text-white text-xs sm:text-sm tracking-wider">{r.title}</div>
            </motion.a>
          ))}
          <motion.a
            href="#faq"
            onClick={(e) => {
              e.preventDefault();
              scrollToId("faq");
            }}
            initial={{ opacity: 0, rotateX: -70, y: -40 }}
            whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
            viewport={{ once: true, margin: "-6%" }}
            transition={{ duration: 0.8, delay: 0.24, ease: EASE }}
            style={{ transformOrigin: "50% 0%" }}
            className="group rounded-2xl border border-bright-red/40 bg-crimson/10 backdrop-blur-md p-5 hover:border-bright-red hover:-translate-y-1 transition"
          >
            <div className="flex items-center justify-between">
              <HelpCircle className="w-5 h-5 text-bright-red" />
              <span className="font-mono text-[10px] text-white/50">↓</span>
            </div>
            <div className="mt-6 font-orbitron font-bold uppercase text-white text-xs sm:text-sm tracking-wider">FAQs</div>
          </motion.a>
        </div>

        <div id="faq">
          <FaqList />
        </div>
      </div>
    </section>
  );
}
