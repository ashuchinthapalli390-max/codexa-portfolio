"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Globe, Smartphone, Monitor, Layers, Cpu, Bot, ShieldCheck, MessageSquareText, Palette, Cloud, Code2, Database,
  Workflow, Boxes, ShoppingCart, Building2, Terminal, Radio, Gamepad2, Box, LifeBuoy, Rocket, Briefcase,
  GraduationCap, Users, Lightbulb, Search, PenTool, Send, PenLine, FileText, BookOpen, Library, Megaphone,
  GitBranch, Bell, HelpCircle, Sparkles, CreditCard, Download, MessagesSquare, LucideIcon,
} from "lucide-react";

const ICONS: Record<string, LucideIcon> = {
  Globe, Smartphone, Monitor, Layers, Cpu, Bot, ShieldCheck, MessageSquareText, Palette, Cloud, Code2, Database,
  Workflow, Boxes, ShoppingCart, Building2, Terminal, Radio, Gamepad2, Box, LifeBuoy, Rocket, Briefcase,
  GraduationCap, Users, Lightbulb, Search, PenTool, Send, PenLine, FileText, BookOpen, Library, Megaphone,
  GitBranch, Bell, HelpCircle, Sparkles, CreditCard, Download, MessagesSquare,
};

export function Icon({ name, className = "w-5 h-5" }: { name: string; className?: string }) {
  const C = ICONS[name] || Sparkles;
  return <C className={className} />;
}

export const EASE = [0.16, 1, 0.3, 1] as const;

/** Section eyebrow + title. `accent` is drawn as a red outline word. */
export function SectionHead({
  index,
  label,
  title,
  accent,
  intro,
  align = "left",
}: {
  index: string;
  label: string;
  title: string;
  accent?: string;
  intro?: string;
  align?: "left" | "center";
}) {
  const center = align === "center";
  return (
    <div className={center ? "text-center mx-auto max-w-3xl" : "max-w-3xl"} style={{ perspective: 900 }}>
      <motion.div
        initial={{ opacity: 0, x: center ? 0 : -24 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-10%" }}
        transition={{ duration: 0.7, ease: EASE }}
        className={`flex items-center gap-3 mb-4 ${center ? "justify-center" : ""}`}
      >
        <span className="h-px w-10 bg-bright-red" />
        <span className="font-mono text-[11px] uppercase tracking-[0.35em] text-bright-red">
          {index} — {label}
        </span>
        {center && <span className="h-px w-10 bg-bright-red" />}
      </motion.div>
      <motion.h2
        initial={{ opacity: 0, rotateX: -60, y: 40 }}
        whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
        viewport={{ once: true, margin: "-10%" }}
        transition={{ duration: 1, ease: EASE }}
        style={{ transformOrigin: "50% 100%" }}
        className="font-orbitron font-black uppercase text-white text-3xl sm:text-5xl lg:text-6xl leading-[0.95] tracking-tight"
      >
        {title}{" "}
        {accent && <span className="text-transparent [-webkit-text-stroke:1.5px_#FF1E3C]">{accent}</span>}
      </motion.h2>
      {intro && (
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.15, ease: EASE }}
          className={`mt-5 text-white/60 leading-relaxed ${center ? "mx-auto" : ""} max-w-2xl`}
        >
          {intro}
        </motion.p>
      )}
    </div>
  );
}

/** A link button that leaves for another CodeXa site (opens in the same tab). */
export function OutLink({
  href,
  children,
  variant = "primary",
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "ghost";
  className?: string;
}) {
  const base =
    "group relative inline-flex items-center gap-2 overflow-hidden rounded-full px-7 py-3.5 font-orbitron text-xs font-bold uppercase tracking-[0.2em] transition";
  const look =
    variant === "primary"
      ? "bg-crimson text-white"
      : "border border-white/25 bg-white/5 text-white backdrop-blur-md hover:border-bright-red hover:bg-crimson/10";
  return (
    <a href={href} className={`${base} ${look} ${className}`}>
      {variant === "primary" && (
        <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
      )}
      <span className="relative inline-flex items-center gap-2">{children}</span>
    </a>
  );
}
