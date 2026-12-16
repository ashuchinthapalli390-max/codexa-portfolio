import type { Metadata } from "next";
import { maintenanceFor } from "@/lib/maintenance-gate";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Back soon", robots: { index: false } };

const SITE = "main";

/** Shown while this site is in maintenance (switched from the CodeXa admin console). */
export default async function MaintenancePage() {
  const m = await maintenanceFor(SITE);
  return (
    <main style={{ position: "fixed", inset: 0, zIndex: 50, display: "flex", alignItems: "center", justifyContent: "center", background: "#050505", color: "#fff", padding: 24, fontFamily: "Inter, system-ui, sans-serif" }}>
      <style>{`@keyframes mt-spin{to{transform:rotate(360deg)}}@keyframes mt-in{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}`}</style>
      <div aria-hidden style={{ position: "absolute", width: 420, height: 420, borderRadius: 9999, background: "rgba(217,4,41,.22)", filter: "blur(110px)" }} />
      <div style={{ position: "relative", maxWidth: 460, textAlign: "center", animation: "mt-in .6s cubic-bezier(.16,1,.3,1) both" }}>
        <div style={{ position: "relative", width: 92, height: 92, margin: "0 auto" }}>
          <span style={{ position: "absolute", inset: 0, borderRadius: 9999, border: "2px solid rgba(255,255,255,.08)", borderTopColor: "#FF1E3C", boxShadow: "0 0 18px rgba(255,30,60,.35)", animation: "mt-spin 1.2s linear infinite" }} />
          <img src="/assets/images/logo.jpeg" alt="CodeXa" style={{ position: "absolute", inset: "16%", width: "68%", height: "68%", borderRadius: 16, objectFit: "cover" }} />
        </div>
        <p style={{ marginTop: 28, fontFamily: "Orbitron, Inter, sans-serif", fontSize: 12, fontWeight: 700, letterSpacing: ".3em", textTransform: "uppercase", color: "#FF1E3C" }}>Scheduled maintenance</p>
        <h1 style={{ marginTop: 10, fontSize: 30, fontWeight: 800, letterSpacing: "-.01em" }}>We&apos;ll be right back</h1>
        <p style={{ marginTop: 12, fontSize: 15, lineHeight: 1.6, color: "rgba(255,255,255,.6)" }}>
          {m?.message || "We're making CodeXa better. This page will be back shortly — thanks for your patience."}
        </p>
        <a href="https://codxa-agency.online" style={{ display: "inline-block", marginTop: 26, padding: "12px 22px", borderRadius: 12, background: "#D90429", color: "#fff", fontSize: 14, fontWeight: 700, textDecoration: "none", boxShadow: "0 8px 26px -10px rgba(217,4,41,.8)" }}>
          Visit codxa-agency.online
        </a>
      </div>
    </main>
  );
}
