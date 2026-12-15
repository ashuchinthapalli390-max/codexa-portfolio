"use client";

import React from "react";
import Link from "next/link";
import { Github, ArrowUp, Mail, Lock } from "lucide-react";
import { agency, NAV, SERVICES, FEATURED_PRODUCTS, SITES, INTERNSHIP, ECOSYSTEM, CONTACT, CONTACT_URL, LEGAL_PAGES } from "@/config/agency";
import { ecosystemHref, loginUrl, registerUrl } from "@/lib/site-urls";

const linkCls = "text-sm text-white/55 hover:text-white transition";

function Col({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h4 className="font-mono text-[10px] uppercase tracking-[0.3em] text-bright-red">{title}</h4>
      <ul className="mt-4 space-y-2">{children}</ul>
    </div>
  );
}

/** Footer (spec 17): logo, intro, quick links, services, products, internships, ecosystem, contact, socials, legal. */
export function SiteFooter() {
  const year = new Date().getFullYear();
  const toTop = () => {
    const lenis = (window as unknown as { __lenis?: { scrollTo: (t: number) => void } }).__lenis;
    if (lenis) lenis.scrollTo(0);
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative z-10 border-t border-white/[0.06] bg-[#050505]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <img src="/assets/images/logo.jpeg" alt="" className="h-9 w-9 rounded-lg object-cover ring-1 ring-white/10" />
              <span className="font-orbitron font-black tracking-[0.18em] text-white">
                CODEXA<span className="text-bright-red">.</span> AGENCY
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/50">
              {agency.tagline}. {agency.verticals.join(" · ")} — intelligent applications, high-performance websites and secure digital ecosystems.
            </p>
            <div className="mt-6 flex gap-2">
              <a href={agency.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="p-2.5 rounded-full border border-white/10 text-white/60 hover:text-white hover:border-bright-red transition">
                <Github className="w-4 h-4" />
              </a>
              <a href={`mailto:${CONTACT[1].email}`} aria-label="Email" className="p-2.5 rounded-full border border-white/10 text-white/60 hover:text-white hover:border-bright-red transition">
                <Mail className="w-4 h-4" />
              </a>
              <a href={loginUrl()} className="inline-flex items-center gap-1.5 px-4 rounded-xl bg-crimson hover:bg-bright-red text-[10px] font-orbitron font-bold uppercase tracking-[0.18em] text-white transition-colors">
                <Lock className="w-3.5 h-3.5" /> Login
              </a>
              <a href={registerUrl()} className="inline-flex items-center px-4 rounded-xl bg-white/[0.06] hover:bg-white/[0.1] text-[10px] font-orbitron font-bold uppercase tracking-[0.18em] text-white transition-colors">
                Sign up
              </a>
            </div>
          </div>

          <div className="lg:col-span-9 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8">
            <Col title="Quick links">
              {NAV.filter((n) => n.id !== "home").map((n) => (
                <li key={n.id}>
                  <Link href={`/#${n.id}`} className={linkCls}>{n.label}</Link>
                </li>
              ))}
              <li>
                <a href={CONTACT_URL} className={linkCls}>Contact ↗</a>
              </li>
            </Col>
            <Col title="Services">
              {SERVICES.slice(0, 9).map((s) => (
                <li key={s.title}>
                  <Link href="/#services" className={linkCls}>{s.title.replace(" Development", "")}</Link>
                </li>
              ))}
            </Col>
            <Col title="Products">
              {FEATURED_PRODUCTS.map((p) => (
                <li key={p.name}>
                  {p.url ? <a href={p.url} className={linkCls}>{p.name}</a> : <Link href="/#products" className={linkCls}>{p.name}</Link>}
                </li>
              ))}
              <li>
                <a href={SITES.store} className="text-sm text-bright-red hover:text-white transition">Visit Store →</a>
              </li>
            </Col>
            <Col title="Internships">
              <li><a href={INTERNSHIP.url} className={linkCls}>{INTERNSHIP.program}</a></li>
              {INTERNSHIP.domains.map((d) => (
                <li key={d.code}>
                  <a href={INTERNSHIP.url} className={linkCls}>{d.code} · {d.name.split(" ")[0]}</a>
                </li>
              ))}
            </Col>
            <Col title="Ecosystem">
              {ECOSYSTEM.slice(1).map((e) => (
                <li key={e.domain}>
                  <a href={ecosystemHref(e.domain)} className={linkCls}>{e.name.replace("CodeXa ", "")}</a>
                </li>
              ))}
            </Col>
          </div>
        </div>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {CONTACT.map((c) => (
            <a key={c.email} href={`mailto:${c.email}`} className="rounded-xl border border-white/[0.06] px-4 py-3 hover:border-bright-red/40 transition">
              <div className="font-mono text-[9px] uppercase tracking-[0.25em] text-white/35">{c.purpose}</div>
              <div className="text-xs text-white/75 break-all">{c.email}</div>
            </a>
          ))}
        </div>

        <div className="mt-12 pt-6 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/40">© {year} CodeXa Agency. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs">
            {LEGAL_PAGES.map((l) => (
              <Link key={l.href} href={l.href} className="text-white/50 hover:text-white transition">
                {l.label}
              </Link>
            ))}
            <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/35">{agency.motto.join(" · ")}</span>
          </div>
          <button onClick={toTop} aria-label="Back to top" className="p-2.5 rounded-full border border-white/10 text-white/60 hover:text-white hover:border-bright-red transition">
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
