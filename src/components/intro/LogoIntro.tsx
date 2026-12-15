"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const SEEN_KEY = "codexa_logo_intro_v1";
const HOLD_MS = 1700; // whole intro before it lifts away
const WORD = "CODEXA";

/**
 * Short logo intro for the main site (replaces the old 30-second cinematic one).
 * The logo scales in inside a drawing crimson ring, the wordmark letters rise, a bar fills,
 * then the overlay lifts away. Plays once per browser session; click or Esc skips it;
 * with reduced motion it only fades.
 */
export function LogoIntro({ onComplete }: { onComplete: () => void }) {
  const reduced = useReducedMotion();
  const [show, setShow] = useState(true);
  const done = useRef(false);

  const finish = () => {
    if (done.current) return;
    done.current = true;
    try {
      sessionStorage.setItem(SEEN_KEY, "1");
    } catch {}
    setShow(false);
    onComplete();
  };

  useEffect(() => {
    let seen = false;
    try {
      const q = new URLSearchParams(window.location.search);
      seen = sessionStorage.getItem(SEEN_KEY) === "1" && q.get("intro") !== "force";
    } catch {}
    if (seen) {
      done.current = true;
      setShow(false);
      onComplete();
      return;
    }
    const t = setTimeout(finish, reduced ? 500 : HOLD_MS);
    const key = (e: KeyboardEvent) => e.key === "Escape" && finish();
    window.addEventListener("keydown", key);
    document.documentElement.style.overflow = "hidden";
    return () => {
      clearTimeout(t);
      window.removeEventListener("keydown", key);
      document.documentElement.style.overflow = "";
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!show) document.documentElement.style.overflow = "";
  }, [show]);

  const ease = [0.16, 1, 0.3, 1] as const;

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="logo-intro"
          role="presentation"
          onClick={finish}
          className="fixed inset-0 z-[200] flex cursor-pointer flex-col items-center justify-center bg-[#050505]"
          exit={reduced ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0)", transition: { duration: 0.7, ease: [0.76, 0, 0.24, 1] } }}
          initial={{ clipPath: "inset(0 0 0% 0)" }}
        >
          {/* soft crimson glow behind the mark */}
          <motion.div
            aria-hidden
            className="absolute h-[420px] w-[420px] rounded-full bg-[#D90429]/25 blur-[110px]"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease }}
          />

          <div className="relative h-32 w-32 sm:h-36 sm:w-36">
            {/* ring that draws itself around the logo */}
            <svg viewBox="0 0 120 120" className="absolute inset-0 h-full w-full -rotate-90" aria-hidden>
              <circle cx="60" cy="60" r="56" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="2" />
              <motion.circle
                cx="60"
                cy="60"
                r="56"
                fill="none"
                stroke="#FF1E3C"
                strokeWidth="2.5"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: reduced ? 0 : 1.1, ease }}
                style={{ filter: "drop-shadow(0 0 6px #FF1E3C)" }}
              />
            </svg>
            <motion.img
              src="/assets/images/logo.jpeg"
              alt="CodeXa"
              className="absolute inset-[14%] h-[72%] w-[72%] rounded-2xl object-cover shadow-[0_0_40px_rgba(217,4,41,0.45)]"
              initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.6, rotate: -12 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease }}
            />
          </div>

          <div className="relative mt-7 flex overflow-hidden font-orbitron text-3xl font-black tracking-[0.22em] text-white sm:text-4xl" aria-label="CodeXa Agency">
            {WORD.split("").map((ch, i) => (
              <motion.span
                key={i}
                aria-hidden
                initial={reduced ? { opacity: 0 } : { y: "110%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{ duration: 0.55, delay: 0.35 + i * 0.06, ease }}
              >
                {ch}
              </motion.span>
            ))}
            <motion.span aria-hidden className="text-[#FF1E3C]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}>
              .
            </motion.span>
          </div>

          <motion.p
            aria-hidden
            className="mt-2 font-orbitron text-[11px] font-bold uppercase text-white/50"
            initial={{ opacity: 0, letterSpacing: "0.1em" }}
            animate={{ opacity: 1, letterSpacing: "0.6em" }}
            transition={{ duration: 0.9, delay: 0.7, ease }}
          >
            Agency
          </motion.p>

          {/* progress bar */}
          <div className="mt-8 h-[2px] w-40 overflow-hidden rounded-full bg-white/10" aria-hidden>
            <motion.div
              className="h-full bg-gradient-to-r from-[#63000F] via-[#D90429] to-[#FF1E3C] shadow-[0_0_10px_#FF1E3C]"
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: reduced ? 0.4 : HOLD_MS / 1000 - 0.1, ease: "easeInOut" }}
            />
          </div>

          <p className="absolute bottom-6 text-[10px] uppercase tracking-[0.3em] text-white/25">Click to skip</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
