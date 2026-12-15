"use client";

import React, { useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Lock, ArrowUpRight } from "lucide-react";
import { NAV, ECOSYSTEM, CONTACT, CONTACT_URL, agency } from "@/config/agency";
import { useScrollSpy } from "@/hooks/useScrollSpy";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { scrollToId } from "@/lib/scroll-store";
import { APPLY_URL, INTERN_URL, ecosystemHref, loginUrl, registerUrl } from "@/lib/site-urls";

/** Items shown inline on wide screens; the menu always lists every section. */
const PRIMARY = ["about", "services", "products", "leadership", "internships", "careers"];
const NAV_IDS = NAV.map((n) => n.id as string);
const NO_IDS: string[] = [];
const SPY = { rootMargin: "-30% 0px -50% 0px" };

/** Site navigation (spec 01). Works on the homepage (smooth scroll) and on inner pages (links to /#section). */
export function Navbar() {
  const pathname = usePathname() || "/";
  const router = useRouter();
  const onHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const reduced = useReducedMotion();
  const activeId = useScrollSpy(onHome ? NAV_IDS : NO_IDS, SPY);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    if (onHome) scrollToId(id, reduced);
    else router.push(id === "home" ? "/" : `/#${id}`);
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ${
          scrolled || open ? "py-2.5 bg-[#060606]/80 backdrop-blur-xl border-b border-white/[0.06]" : "py-4 bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              go("home");
            }}
            className="flex items-center gap-2.5 group"
            aria-label="CodeXa Agency home"
          >
            <img src="/assets/images/logo.jpeg" alt="" className="h-8 w-8 rounded-lg object-cover ring-1 ring-white/10 group-hover:ring-bright-red/60 transition" />
            <span className="font-orbitron font-black text-sm tracking-[0.18em] text-white">
              CODEXA<span className="text-bright-red">.</span>
            </span>
          </a>

          <nav className="hidden xl:flex items-center gap-1 rounded-full border border-white/[0.08] bg-white/[0.03] backdrop-blur-md p-1">
            {NAV.filter((n) => PRIMARY.includes(n.id)).map((n) => {
              const on = activeId === n.id;
              return (
                <a
                  key={n.id}
                  href={`/#${n.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    go(n.id);
                  }}
                  className={`relative px-3.5 py-1.5 rounded-full font-orbitron text-[10px] font-semibold uppercase tracking-[0.16em] transition-colors ${
                    on ? "text-white" : "text-white/55 hover:text-white"
                  }`}
                >
                  {on && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-crimson"
                      transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative">{n.label.replace(" Us", "")}</span>
                </a>
              );
            })}
            <a
              href={CONTACT_URL}
              className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full font-orbitron text-[10px] font-semibold uppercase tracking-[0.16em] text-white/55 hover:text-white transition-colors"
            >
              Contact <ArrowUpRight className="w-3 h-3" />
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={registerUrl()}
              className="hidden md:inline-flex items-center px-4 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.1] text-[10px] font-orbitron font-bold uppercase tracking-[0.18em] text-white transition-colors"
            >
              Create account
            </a>
            <a
              href={loginUrl()}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-crimson hover:bg-bright-red text-[10px] font-orbitron font-bold uppercase tracking-[0.18em] text-white transition"
            >
              <Lock className="w-3.5 h-3.5" /> Login
            </a>
            <button
              onClick={() => setOpen((v) => !v)}
              className="group flex items-center gap-2.5 pl-3 pr-3.5 py-2 rounded-full border border-white/15 hover:border-bright-red/60 text-white transition"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              <span className="relative w-4 h-3">
                <span className={`absolute left-0 h-[1.5px] w-4 bg-current transition-all duration-300 ${open ? "top-1.5 rotate-45" : "top-0"}`} />
                <span className={`absolute left-0 top-1.5 h-[1.5px] bg-current transition-all duration-300 ${open ? "w-0 opacity-0" : "w-3"}`} />
                <span className={`absolute left-0 h-[1.5px] w-4 bg-current transition-all duration-300 ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
              </span>
              <span className="hidden sm:inline font-orbitron text-[10px] font-bold uppercase tracking-[0.2em]">{open ? "Close" : "Menu"}</span>
            </button>
          </div>
        </div>
      </header>

      {/* full-screen menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={reduced ? { opacity: 0 } : { clipPath: "circle(0% at calc(100% - 60px) 36px)" }}
            animate={reduced ? { opacity: 1 } : { clipPath: "circle(150% at calc(100% - 60px) 36px)" }}
            exit={reduced ? { opacity: 0 } : { clipPath: "circle(0% at calc(100% - 60px) 36px)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[38] bg-[#070707] overflow-y-auto"
            data-lenis-prevent
          >
            <div className="absolute inset-0 hidden bg-[radial-gradient(60%_50%_at_80%_10%,rgba(217,4,41,0.22),transparent_70%)] pointer-events-none" />
            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-12 grid lg:grid-cols-12 gap-12">
              <nav className="lg:col-span-8 grid sm:grid-cols-2 gap-x-10" style={{ perspective: 900 }}>
                {NAV.map((n, i) => (
                  <motion.a
                    key={n.id}
                    href={`/#${n.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      go(n.id);
                    }}
                    initial={{ opacity: 0, rotateX: -80, y: 30 }}
                    animate={{ opacity: 1, rotateX: 0, y: 0 }}
                    transition={{ delay: 0.25 + i * 0.035, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    style={{ transformOrigin: "50% 100%" }}
                    className={`group flex items-baseline gap-4 py-2.5 border-b border-white/[0.06] ${activeId === n.id ? "text-bright-red" : "text-white hover:text-bright-red"} transition-colors`}
                  >
                    <span className="font-mono text-[10px] text-white/35 w-6">{String(i + 1).padStart(2, "0")}</span>
                    <span className="font-orbitron font-black uppercase tracking-tight text-xl sm:text-2xl">{n.label}</span>
                  </motion.a>
                ))}
                <motion.a
                  href={CONTACT_URL}
                  initial={{ opacity: 0, rotateX: -80, y: 30 }}
                  animate={{ opacity: 1, rotateX: 0, y: 0 }}
                  transition={{ delay: 0.25 + NAV.length * 0.035, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  style={{ transformOrigin: "50% 100%" }}
                  className="group flex items-baseline gap-4 py-2.5 border-b border-white/[0.06] text-white hover:text-bright-red transition-colors"
                >
                  <span className="font-mono text-[10px] text-white/35 w-6">{String(NAV.length + 1).padStart(2, "0")}</span>
                  <span className="font-orbitron font-black uppercase tracking-tight text-xl sm:text-2xl">Contact ↗</span>
                </motion.a>
              </nav>

              <motion.aside
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="lg:col-span-4 flex flex-col gap-8"
              >
                <a
                  href={loginUrl()}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-crimson hover:bg-bright-red transition-colors px-7 py-4 font-orbitron text-xs font-bold uppercase tracking-[0.2em] text-white"
                >
                  <Lock className="w-4 h-4" /> Login
                </a>
                <a
                  href={registerUrl()}
                  className="-mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.1] px-7 py-4 font-orbitron text-xs font-bold uppercase tracking-[0.2em] text-white transition-colors"
                >
                  Create account
                </a>
                <div className="-mt-5 grid grid-cols-2 gap-2">
                  <a href={APPLY_URL} className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.1] px-4 py-3.5 font-orbitron text-[11px] font-bold uppercase tracking-[0.18em] text-white transition-colors">
                    Apply <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <a href={INTERN_URL} className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.1] px-4 py-3.5 font-orbitron text-[11px] font-bold uppercase tracking-[0.18em] text-white transition-colors">
                    Intern portal <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/40 mb-3">Ecosystem</div>
                  <div className="flex flex-wrap gap-2">
                    {ECOSYSTEM.slice(1).map((e) => (
                      <a key={e.domain} href={ecosystemHref(e.domain)} className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-white/10 text-[11px] text-white/70 hover:text-white hover:border-bright-red/50 transition">
                        {e.name.replace("CodeXa ", "")} <ArrowUpRight className="w-3 h-3" />
                      </a>
                    ))}
                  </div>
                </div>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/40 mb-3">Contact</div>
                  <a href={CONTACT_URL} className="inline-flex items-center gap-1.5 font-orbitron font-bold text-white hover:text-bright-red transition">
                    {CONTACT_URL.replace("https://", "")} <ArrowUpRight className="w-4 h-4" />
                  </a>
                  <a href={`mailto:${CONTACT[1].email}`} className="mt-1 block font-mono text-xs text-white/60 hover:text-white transition">{CONTACT[1].email}</a>
                  <div className="mt-2 font-mono text-xs text-white/45">{agency.tagline}</div>
                </div>
              </motion.aside>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
