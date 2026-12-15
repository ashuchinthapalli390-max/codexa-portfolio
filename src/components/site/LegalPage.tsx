"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Mail, ArrowUpRight } from "lucide-react";
import { PageShell } from "./PageShell";
import { scrollToId } from "@/lib/scroll-store";
import { LEGAL_PAGES, LEGAL_UPDATED, CONTACT, CONTACT_URL } from "@/config/agency";

/** A section: paragraphs, and optionally a bullet list after them. */
export type LegalSection = { h: string; p: string[]; list?: string[] };

const slug = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

/** Reading layout shared by the Privacy Policy, Terms, Cookie Policy and Disclaimer. */
export function LegalPage({ title, intro, sections }: { title: string; intro: string; sections: LegalSection[] }) {
  const path = usePathname();
  const general = CONTACT.find((c) => c.purpose === "General Inquiries")!.email;

  return (
    <PageShell>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-24">
        {/* legal page tabs */}
        <nav aria-label="Legal pages" className="flex flex-wrap gap-2">
          {LEGAL_PAGES.map((l) => {
            const on = path === l.href;
            return (
              <Link
                key={l.href}
                href={l.href}
                aria-current={on ? "page" : undefined}
                className={`px-4 py-2 rounded-full border font-orbitron text-[10px] font-bold uppercase tracking-[0.18em] transition ${
                  on ? "border-bright-red bg-crimson text-white" : "border-white/10 text-white/55 hover:text-white hover:border-white/30"
                }`}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>

        <div className="mt-12 grid lg:grid-cols-12 gap-12">
          <article className="lg:col-span-8">
            <div className="font-mono text-[11px] uppercase tracking-[0.35em] text-bright-red">Legal</div>
            <motion.h1
              initial={{ opacity: 0, rotateX: -60, y: 30 }}
              animate={{ opacity: 1, rotateX: 0, y: 0 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformPerspective: 900, transformOrigin: "50% 100%" }}
              className="mt-4 font-orbitron font-black uppercase text-white text-4xl sm:text-5xl tracking-tight"
            >
              {title}
            </motion.h1>
            <p className="mt-3 font-mono text-xs text-white/40">Last updated: {LEGAL_UPDATED}</p>
            <p className="mt-8 text-white/70 leading-relaxed">{intro}</p>

            {sections.map((s, i) => (
              <motion.section
                key={s.h}
                id={slug(s.h)}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="mt-12 scroll-mt-28"
              >
                <h2 className="font-orbitron font-bold uppercase text-white tracking-wide">
                  <span className="text-bright-red font-mono text-xs mr-3">{String(i + 1).padStart(2, "0")}</span>
                  {s.h}
                </h2>
                {s.p.map((p, k) => (
                  <p key={k} className="mt-3 text-white/60 leading-relaxed">
                    {p}
                  </p>
                ))}
                {s.list && (
                  <ul className="mt-4 space-y-2">
                    {s.list.map((li) => (
                      <li key={li} className="flex gap-3 text-white/60 leading-relaxed">
                        <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-bright-red" />
                        <span>{li}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </motion.section>
            ))}
          </article>

          {/* on this page + contact */}
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-28 space-y-6">
              <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5">
                <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/40">On this page</div>
                <ol className="mt-4 space-y-2">
                  {sections.map((s, i) => (
                    <li key={s.h}>
                      <a
                        href={`#${slug(s.h)}`}
                        onClick={(e) => {
                          // smooth scroll owns the page, so jump through it instead of the native anchor
                          e.preventDefault();
                          scrollToId(slug(s.h), false, -110);
                          history.replaceState(null, "", `#${slug(s.h)}`);
                        }}
                        className="flex gap-3 text-sm text-white/60 hover:text-white transition">
                        <span className="font-mono text-[11px] text-bright-red">{String(i + 1).padStart(2, "0")}</span>
                        {s.h}
                      </a>
                    </li>
                  ))}
                </ol>
              </div>
              <div className="rounded-2xl border border-bright-red/25 bg-crimson/[0.06] p-5">
                <div className="font-orbitron font-bold uppercase text-sm text-white tracking-wide">Questions?</div>
                <p className="mt-2 text-sm text-white/55 leading-relaxed">Write to us about this policy or your information.</p>
                <a href={`mailto:${general}`} className="mt-4 flex items-center gap-2 font-mono text-[13px] text-white hover:text-bright-red transition">
                  <Mail className="w-4 h-4 text-bright-red" /> {general}
                </a>
                <a href={CONTACT_URL} className="mt-2 flex items-center gap-2 font-mono text-[13px] text-white/60 hover:text-white transition">
                  <ArrowUpRight className="w-4 h-4 text-bright-red" /> {CONTACT_URL.replace("https://", "")}
                </a>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </PageShell>
  );
}
