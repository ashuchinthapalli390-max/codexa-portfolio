"use client";

import React, { useEffect, useRef } from "react";
import type { MotionValue } from "framer-motion";

/**
 * A glossy "venom" core in the middle of a box, with living tendrils that reach out to
 * each node, particles that flow along them, and ambient particles pulled into the core.
 * Everything is drawn on one 2D canvas; the nodes are normal DOM placed on an ellipse
 * and kept in sync with the canvas every frame.
 */
export type VenomNode = { key: string; node: React.ReactNode };

type Props = {
  nodes: VenomNode[];
  /** ellipse radii as a fraction of the box size */
  rx: number;
  ry: number;
  /** extra rotation of the ring, in degrees */
  spin?: MotionValue<number>;
  /** 0 → 1: how far the tendrils have grown */
  grow?: MotionValue<number>;
  /** label drawn over the core */
  core: React.ReactNode;
  /** core radius in px */
  coreRadius: number;
  className?: string;
};

const TAU = Math.PI * 2;
const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const angleDiff = (a: number, b: number) => {
  let d = (a - b) % TAU;
  if (d > Math.PI) d -= TAU;
  if (d < -Math.PI) d += TAU;
  return d;
};

type Particle = { a: number; r: number; v: number; size: number; dir: number };

export function VenomNetwork({ nodes, rx, ry, spin, grow, core, coreRadius, className = "" }: Props) {
  const boxRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const nodeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const N = nodes.length;
  const baseAngle = (i: number) => (i / N) * TAU - Math.PI / 2;

  useEffect(() => {
    const boxEl = boxRef.current;
    const cvEl = canvasRef.current;
    const ctxEl = cvEl?.getContext("2d");
    if (!boxEl || !cvEl || !ctxEl) return;
    const box: HTMLDivElement = boxEl;
    const cv: HTMLCanvasElement = cvEl;
    const ctx: CanvasRenderingContext2D = ctxEl;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const R = coreRadius;
    let w = 0,
      h = 0,
      dpr = 1,
      raf = 0,
      visible = false;
    const t0 = performance.now();
    const pointer = { x: 0, y: 0, on: false };

    // per-tendril personality
    const T = Array.from({ length: N }, (_, i) => ({
      ph: i * 1.7 + 0.4,
      bow: (i % 2 ? 1 : -1) * (0.08 + ((i * 37) % 3) * 0.03),
      speed: 1.5 + ((i * 13) % 5) * 0.18,
    }));

    const spawn = (initial: boolean): Particle => ({
      a: Math.random() * TAU,
      r: R * (initial ? 1.2 + Math.random() * 3.2 : 3.2 + Math.random() * 1.4),
      v: 0.25 + Math.random() * 0.55,
      size: 0.6 + Math.random() * 1.7,
      dir: Math.random() < 0.5 ? -1 : 1,
    });
    const ambient = Array.from({ length: 80 }, () => spawn(true));

    const resize = () => {
      w = box.offsetWidth;
      h = box.offsetHeight;
      dpr = Math.min(2, window.devicePixelRatio || 1);
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(h * dpr);
      cv.style.width = `${w}px`;
      cv.style.height = `${h}px`;
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(box);

    const onMove = (e: PointerEvent) => {
      const r = box.getBoundingClientRect();
      const inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
      pointer.on = inside;
      if (inside) {
        // box may be scaled by a parent transform: map back to layout pixels
        pointer.x = ((e.clientX - r.left) / r.width) * w;
        pointer.y = ((e.clientY - r.top) / r.height) * h;
      }
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    let scheduled = false;
    const kick = () => {
      if (scheduled) return;
      scheduled = true;
      raf = requestAnimationFrame(frame);
    };

    function frame(now: number) {
      scheduled = false;
      const t = reduced ? 0 : (now - t0) / 1000;
      const g = grow ? clamp01(grow.get()) : 1;
      const sp = spin ? (spin.get() * Math.PI) / 180 : 0;
      const cx = w / 2;
      const cy = h / 2;

      // node positions (DOM + canvas share them)
      const pos = nodes.map((_, i) => {
        const a = baseAngle(i) + sp;
        const x = cx + Math.cos(a) * rx * w;
        const y = cy + Math.sin(a) * ry * h;
        const el = nodeRefs.current[i];
        if (el) {
          el.style.left = `${(x / w) * 100}%`;
          el.style.top = `${(y / h) * 100}%`;
        }
        return { x, y, a: Math.atan2(y - cy, x - cx) };
      });

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      /* ambient particles spiralling into the core */
      ctx.globalCompositeOperation = "lighter";
      for (const p of ambient) {
        if (!reduced) {
          p.a += p.dir * p.v * 0.008 * (R * 2.5 / Math.max(p.r, R));
          p.r -= p.v * 0.55;
        }
        if (p.r < R * 0.95) Object.assign(p, spawn(false));
        const fadeIn = clamp01((R * 4.6 - p.r) / (R * 0.8));
        const fadeOut = clamp01((p.r - R) / (R * 0.5));
        const alpha = 0.75 * fadeIn * fadeOut;
        const x = cx + Math.cos(p.a) * p.r;
        const y = cy + Math.sin(p.a) * p.r * 0.92;
        ctx.fillStyle = `rgba(255,60,80,${alpha})`;
        ctx.beginPath();
        ctx.arc(x, y, p.size, 0, TAU);
        ctx.fill();
      }
      ctx.globalCompositeOperation = "source-over";

      /* tendrils */
      const STEPS = 40;
      const lines: { x: number; y: number }[][] = [];
      const grown: number[] = [];
      pos.forEach((P, i) => {
        const gi = clamp01((g - i * 0.045) / 0.55);
        const eg = 1 - Math.pow(1 - gi, 3);
        grown.push(eg);
        lines.push([]);
        if (eg <= 0.001) return;

        const dx = P.x - cx;
        const dy = P.y - cy;
        const L = Math.hypot(dx, dy) || 1;
        const ux = dx / L;
        const uy = dy / L;
        const nx = -uy;
        const ny = ux;
        const sx = cx + ux * R * 0.6;
        const sy = cy + uy * R * 0.6;
        const LS = L - R * 0.6;
        const k = T[i];

        const pts: { x: number; y: number; w: number }[] = [];
        for (let j = 0; j <= STEPS; j++) {
          const s = (j / STEPS) * eg;
          const env = Math.sin(Math.PI * Math.min(1, s));
          const wave = Math.sin(s * 7.5 - t * k.speed + k.ph) * (8 + LS * 0.025) * env;
          const bow = k.bow * LS * env;
          let x = sx + ux * LS * s + nx * (wave + bow);
          let y = sy + uy * LS * s + ny * (wave + bow);
          if (pointer.on) {
            const px = pointer.x - x;
            const py = pointer.y - y;
            const d = Math.hypot(px, py) || 1;
            const pull = 46 * Math.exp(-d / 110) * env;
            x += (px / d) * pull;
            y += (py / d) * pull;
          }
          const bump = Math.pow(Math.max(0, Math.sin(s * 16 - t * 4.2 + k.ph)), 3) * 0.45;
          let wd = (Math.pow(1 - s, 0.85) * 15 + 2.4) * (1 + bump);
          if (eg < 1) wd *= Math.min(1, (eg - s) / 0.06 + 0.2);
          pts.push({ x, y, w: wd });
        }
        lines[i] = pts;

        // outline of the tendril body
        const left: { x: number; y: number }[] = [];
        const right: { x: number; y: number }[] = [];
        for (let j = 0; j < pts.length; j++) {
          const a = pts[Math.max(0, j - 1)];
          const b = pts[Math.min(pts.length - 1, j + 1)];
          let tx = b.x - a.x;
          let ty = b.y - a.y;
          const tl = Math.hypot(tx, ty) || 1;
          tx /= tl;
          ty /= tl;
          const hw = pts[j].w / 2;
          left.push({ x: pts[j].x - ty * hw, y: pts[j].y + tx * hw });
          right.push({ x: pts[j].x + ty * hw, y: pts[j].y - tx * hw });
        }
        const end = pts[pts.length - 1];
        const grad = ctx.createLinearGradient(sx, sy, end.x, end.y);
        grad.addColorStop(0, "#1a0206");
        grad.addColorStop(0.18, "#8a0016");
        grad.addColorStop(0.6, "#e0102e");
        grad.addColorStop(1, "#ff3a55");

        ctx.save();
        ctx.shadowColor = "rgba(255,30,60,0.65)";
        ctx.shadowBlur = 22;
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(left[0].x, left[0].y);
        for (let j = 1; j < left.length; j++) ctx.lineTo(left[j].x, left[j].y);
        for (let j = right.length - 1; j >= 0; j--) ctx.lineTo(right[j].x, right[j].y);
        ctx.closePath();
        ctx.fill();
        ctx.restore();

        // wet highlight along one edge
        ctx.strokeStyle = "rgba(255,210,215,0.28)";
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        for (let j = 2; j < pts.length - 2; j++) {
          const q = pts[j];
          const x = q.x * 0.7 + left[j].x * 0.3;
          const y = q.y * 0.7 + left[j].y * 0.3;
          if (j === 2) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();

        // pulsing tip where it latches onto the node
        if (eg > 0.98) {
          ctx.save();
          ctx.shadowColor = "#ff1e3c";
          ctx.shadowBlur = 18;
          ctx.fillStyle = "#ff4d63";
          ctx.beginPath();
          ctx.arc(end.x, end.y, 4.5 + Math.sin(t * 3 + k.ph) * 1.5, 0, TAU);
          ctx.fill();
          ctx.restore();
        }
      });

      /* venom core */
      const breathe = 1 + Math.sin(t * 1.5) * 0.025;
      const pointerAngle = Math.atan2(pointer.y - cy, pointer.x - cx);
      const pointerDist = Math.hypot(pointer.x - cx, pointer.y - cy);
      const pointerPull = pointer.on ? clamp01(1 - pointerDist / (R * 3.2)) : 0;
      ctx.beginPath();
      for (let j = 0; j <= 140; j++) {
        const th = (j / 140) * TAU;
        let r =
          R *
          breathe *
          (1 + 0.05 * Math.sin(3 * th + t * 1.2) + 0.035 * Math.sin(5 * th - t * 1.6 + 1) + 0.025 * Math.sin(8 * th + t * 2.3));
        pos.forEach((P, i) => {
          const d = angleDiff(th, P.a);
          r += R * 0.11 * Math.exp(-(d * d) / 0.06) * grown[i];
        });
        if (pointerPull) {
          const d = angleDiff(th, pointerAngle);
          r += R * 0.22 * Math.exp(-(d * d) / 0.12) * pointerPull;
        }
        const x = cx + Math.cos(th) * r;
        const y = cy + Math.sin(th) * r;
        if (j === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();

      const body = ctx.createRadialGradient(cx - R * 0.3, cy - R * 0.35, R * 0.05, cx, cy, R * 1.25);
      body.addColorStop(0, "#3d0710");
      body.addColorStop(0.45, "#120206");
      body.addColorStop(0.82, "#2b0009");
      body.addColorStop(1, "#7a0014");
      ctx.save();
      ctx.shadowColor = "rgba(255,30,60,0.85)";
      ctx.shadowBlur = 45;
      ctx.fillStyle = body;
      ctx.fill();
      ctx.restore();
      ctx.save();
      ctx.lineWidth = 2;
      ctx.strokeStyle = "rgba(255,40,70,0.9)";
      ctx.shadowColor = "#ff1e3c";
      ctx.shadowBlur = 20;
      ctx.stroke();
      ctx.restore();

      // inner glow + glossy highlight
      const inner = ctx.createRadialGradient(cx, cy, 0, cx, cy, R);
      inner.addColorStop(0, "rgba(255,30,60,0.22)");
      inner.addColorStop(1, "rgba(255,30,60,0)");
      ctx.fillStyle = inner;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, TAU);
      ctx.fill();

      ctx.save();
      ctx.translate(cx - R * 0.36, cy - R * 0.46);
      ctx.rotate(-0.55);
      const spec = ctx.createRadialGradient(0, 0, 0, 0, 0, R * 0.42);
      spec.addColorStop(0, "rgba(255,235,238,0.38)");
      spec.addColorStop(1, "rgba(255,235,238,0)");
      ctx.fillStyle = spec;
      ctx.scale(1, 0.45);
      ctx.beginPath();
      ctx.arc(0, 0, R * 0.42, 0, TAU);
      ctx.fill();
      ctx.restore();

      /* energy flowing out along the tendrils */
      ctx.globalCompositeOperation = "lighter";
      lines.forEach((pts, i) => {
        if (pts.length < 2 || grown[i] < 0.2) return;
        for (let q = 0; q < 3; q++) {
          const s = (t * 0.32 + q / 3 + T[i].ph * 0.13) % 1;
          const idx = s * (pts.length - 1);
          const a = pts[Math.floor(idx)];
          const b = pts[Math.min(pts.length - 1, Math.floor(idx) + 1)];
          const f = idx - Math.floor(idx);
          const x = a.x + (b.x - a.x) * f;
          const y = a.y + (b.y - a.y) * f;
          const glow = ctx.createRadialGradient(x, y, 0, x, y, 9);
          glow.addColorStop(0, "rgba(255,225,230,0.95)");
          glow.addColorStop(0.35, "rgba(255,60,85,0.6)");
          glow.addColorStop(1, "rgba(255,30,60,0)");
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(x, y, 9, 0, TAU);
          ctx.fill();
        }
      });
      ctx.globalCompositeOperation = "source-over";

      if (visible) kick();
    }

    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        if (visible) kick();
      },
      { rootMargin: "100px" }
    );
    io.observe(box);
    // first paint even before the observer fires
    kick();

    return () => {
      visible = false;
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
    // nodes only change by count; positions are read each frame
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [N, rx, ry, coreRadius, spin, grow]);

  return (
    <div ref={boxRef} className={`relative ${className}`}>
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" aria-hidden="true" />

      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none flex flex-col items-center justify-center text-center">
        {core}
      </div>

      {nodes.map((n, i) => {
        const a = baseAngle(i);
        return (
          <div
            key={n.key}
            ref={(el) => {
              nodeRefs.current[i] = el;
            }}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${50 + Math.cos(a) * rx * 100}%`, top: `${50 + Math.sin(a) * ry * 100}%` }}
          >
            {n.node}
          </div>
        );
      })}
    </div>
  );
}
