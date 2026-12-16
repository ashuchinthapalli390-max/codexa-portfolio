"use client";

import { useEffect, useState } from "react";

/**
 * Animated hand-off between CodeXa sites.
 * - Leaving: a click on a link to another CodeXa site (main, auth, dash, apply, intern) shows a
 *   short "Opening CodeXa …" screen with the logo and a progress bar, then navigates.
 * - Arriving: when the visitor comes from another CodeXa site, the same screen lifts away.
 * Same-site links, new-tab clicks (Ctrl/Cmd/Shift/middle click, target=_blank) and downloads
 * are left alone. Reduced motion: no delay, no animation.
 */

const LEAVE_MS = 650;

function isCodexaHost(u: URL): boolean {
  const h = u.hostname.toLowerCase();
  if (h === "codxa-agency.online" || h.endsWith(".codxa-agency.online")) return true;
  return process.env.NODE_ENV !== "production" && (h === "localhost" || h === "127.0.0.1");
}

function siteName(u: URL): string {
  const h = u.hostname.toLowerCase();
  const sub = h.endsWith(".codxa-agency.online") ? h.split(".")[0] : "";
  const key = sub || { "3001": "main", "3002": "auth", "3003": "dash", "3004": "apply", "3006": "intern", "3007": "admin", "3008": "api" }[u.port] || (h === "codxa-agency.online" ? "main" : "");
  return (
    { main: "CodeXa Agency", www: "CodeXa Agency", auth: "CodeXa Sign-in", dash: "CodeXa Workspace", apply: "CodeXa Apply", intern: "CodeXa Intern Portal", admin: "CodeXa Admin", api: "CodeXa API", contact: "CodeXa Contact" } as Record<string, string>
  )[key] || "CodeXa";
}

export default function SiteTransition({ logo }: { logo: string }) {
  const [phase, setPhase] = useState<"idle" | "leaving" | "arriving">("idle");
  const [label, setLabel] = useState("");

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // arriving from another CodeXa site → reveal
    try {
      if (document.referrer && !reduced) {
        const ref = new URL(document.referrer);
        if (isCodexaHost(ref) && ref.origin !== window.location.origin) {
          setLabel(siteName(new URL(window.location.href)));
          setPhase("arriving");
          setTimeout(() => setPhase("idle"), 700);
        }
      }
    } catch {}

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
      let url: URL;
      try {
        url = new URL(a.href, window.location.href);
      } catch {
        return;
      }
      if (!/^https?:$/.test(url.protocol) || url.origin === window.location.origin || !isCodexaHost(url)) return;
      e.preventDefault();
      if (reduced) {
        window.location.href = url.toString();
        return;
      }
      setLabel(siteName(url));
      setPhase("leaving");
      setTimeout(() => {
        window.location.href = url.toString();
      }, LEAVE_MS);
    };
    // back/forward cache restores the page with the overlay still up
    const onShow = (e: PageTransitionEvent) => e.persisted && setPhase("idle");

    // programmatic redirects (after sign-in, Discord connect, …) get the same hand-off
    (window as any).__cxaNavigate = (href: string, replace = false) => {
      const go = () => (replace ? window.location.replace(href) : (window.location.href = href));
      let url: URL;
      try {
        url = new URL(href, window.location.href);
      } catch {
        return go();
      }
      if (reduced || url.origin === window.location.origin || !isCodexaHost(url)) return go();
      setLabel(siteName(url));
      setPhase("leaving");
      setTimeout(go, LEAVE_MS);
    };

    document.addEventListener("click", onClick);
    window.addEventListener("pageshow", onShow);
    return () => {
      document.removeEventListener("click", onClick);
      delete (window as any).__cxaNavigate;
      window.removeEventListener("pageshow", onShow);
    };
  }, []);

  if (phase === "idle") return null;
  const leaving = phase === "leaving";

  return (
    <div className={`cxt-root ${leaving ? "cxt-in" : "cxt-out"}`} role="status" aria-live="polite">
      <style>{`
        .cxt-root{position:fixed;inset:0;z-index:2147483000;display:flex;flex-direction:column;align-items:center;justify-content:center;background:#050505;color:#fff;font-family:Orbitron,Inter,system-ui,sans-serif}
        .cxt-in{animation:cxt-wipe-in .45s cubic-bezier(.76,0,.24,1) both}
        .cxt-out{animation:cxt-wipe-out .65s cubic-bezier(.76,0,.24,1) .05s both}
        @keyframes cxt-wipe-in{from{clip-path:inset(100% 0 0 0)}to{clip-path:inset(0 0 0 0)}}
        @keyframes cxt-wipe-out{from{clip-path:inset(0 0 0 0)}to{clip-path:inset(0 0 100% 0)}}
        .cxt-glow{position:absolute;width:360px;height:360px;border-radius:9999px;background:rgba(217,4,41,.25);filter:blur(100px)}
        .cxt-mark{position:relative;width:86px;height:86px}
        .cxt-ring{position:absolute;inset:0;border-radius:9999px;border:2px solid rgba(255,255,255,.08);border-top-color:#FF1E3C;box-shadow:0 0 18px rgba(255,30,60,.35);animation:cxt-spin .8s linear infinite}
        .cxt-logo{position:absolute;inset:16%;width:68%;height:68%;border-radius:14px;object-fit:cover;animation:cxt-pop .5s cubic-bezier(.16,1,.3,1) both}
        .cxt-label{margin-top:22px;font-size:12px;font-weight:700;letter-spacing:.3em;text-transform:uppercase;color:rgba(255,255,255,.55)}
        .cxt-name{margin-top:6px;font-size:18px;font-weight:900;letter-spacing:.12em}
        .cxt-bar{margin-top:18px;width:150px;height:2px;border-radius:9999px;background:rgba(255,255,255,.1);overflow:hidden}
        .cxt-bar>i{display:block;height:100%;background:linear-gradient(90deg,#63000F,#D90429,#FF1E3C);box-shadow:0 0 10px #FF1E3C;animation:cxt-fill ${LEAVE_MS}ms ease-in-out both}
        @keyframes cxt-spin{to{transform:rotate(360deg)}}
        @keyframes cxt-pop{from{transform:scale(.6) rotate(-10deg);opacity:0}to{transform:none;opacity:1}}
        @keyframes cxt-fill{from{width:0}to{width:100%}}
      `}</style>
      <div className="cxt-glow" aria-hidden />
      <div className="cxt-mark" aria-hidden>
        <span className="cxt-ring" />
        <img className="cxt-logo" src={logo} alt="" />
      </div>
      <p className="cxt-label">{leaving ? "Opening" : "Welcome to"}</p>
      <p className="cxt-name">{label}</p>
      {leaving && (
        <div className="cxt-bar" aria-hidden>
          <i />
        </div>
      )}
    </div>
  );
}
