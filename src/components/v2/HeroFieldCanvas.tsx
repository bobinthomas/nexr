"use client";

import { useEffect, useRef } from "react";
import { rgbTriplet, tokens } from "@/lib/tokens";

const PERIOD = 12.5;
const LO = -1.15;
const HI = 1.95;
const LEVELS = 17;

const WAVES: [number, number, number, number, number][] = [
  [0.4, 1.9, 0.55, 1, 0.3],
  [2.2, 1.4, 0.32, -1, 1.7],
  [4.1, 2.6, 0.26, 2, 4.2],
  [5.3, 1.1, 0.38, 1, 2.6],
  [1.2, 3.3, 0.18, -2, 5.1],
  [3.3, 2.2, 0.24, -1, 0.9],
  [0.9, 4.4, 0.12, 1, 3.7],
];

const CELLS = [
  { x: 0.78, y: 0.42, rx: 0.07, ry: 0.1, m: 1, psi: 0.4, amp: 1.25, sigma: 0.24 },
  { x: 0.62, y: 0.72, rx: 0.06, ry: 0.06, m: -1, psi: 2.1, amp: -0.8, sigma: 0.26 },
  { x: 0.9, y: 0.2, rx: 0.04, ry: 0.06, m: 2, psi: 3.4, amp: 0.7, sigma: 0.13 },
  { x: 0.55, y: 0.25, rx: 0.05, ry: 0.04, m: 1, psi: 5.2, amp: 0.45, sigma: 0.16 },
];

const RADAR_CENTER = { x: 0.76, y: 0.48 };

const RADAR_NODES = [
  { x: 0.62, y: 0.32, title: "Node 01 · Collimation", sub: "OPTICAL · ALIGNED" },
  { x: 0.80, y: 0.22, title: "Node 02 · Boresight", sub: "PRECISION · CALIBRATED" },
  { x: 0.58, y: 0.70, title: "Node 03 · Cleanroom", sub: "1,200 SQ. FT. · ACTIVE" },
  { x: 0.76, y: 0.48, title: "Node 04 · Mahape Hub", sub: "BUILD-TO-PRINT · EO" },
];

const rgba = (rgbSpaced: string, alpha: number) => `rgb(${rgbSpaced} / ${alpha})`;

export default function HeroFieldCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const nightRgb = rgbTriplet(tokens.colors.canvas);
    const slateRgb = rgbTriplet(tokens.colors.slateDark);
    const baseBlueRgb = rgbTriplet(tokens.colors.accent);
    const iceRgb = rgbTriplet(tokens.colors.accentIce);
    const brightBlueRgb = rgbTriplet(tokens.colors.accentBright);
    const whiteRgb = rgbTriplet(tokens.colors.textPrimary);
    const mutedRgb = rgbTriplet(tokens.colors.textSecondary);

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let dpr = 1;
    let raf = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = Math.max(1, Math.round(rect.width));
      h = Math.max(1, Math.round(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const waveK = WAVES.map(([ang, k, amp, n, p0]) => ({
      kx: Math.cos(ang) * k * Math.PI,
      ky: Math.sin(ang) * k * Math.PI,
      amp,
      n,
      p0,
    }));

    const start = performance.now();

    const draw = (now: number) => {
      const t = reduced ? 0 : ((now - start) / 1000) % PERIOD;
      const phase = (2 * Math.PI * t) / PERIOD;

      ctx.fillStyle = tokens.colors.canvas;
      ctx.fillRect(0, 0, w, h);

      // 1. Faint 40px dot graticule under lines
      ctx.fillStyle = rgba(iceRgb, 0.07);
      for (let gx = 20; gx < w; gx += 40) {
        for (let gy = 20; gy < h; gy += 40) {
          ctx.fillRect(gx - 0.6, gy - 0.6, 1.2, 1.2);
        }
      }

      // 2. Sample scalar field on 8px grid (10px under 700px wide)
      const step = w < 700 ? 10 : 8;
      const cols = Math.ceil(w / step) + 1;
      const rows = Math.ceil(h / step) + 1;
      const grid = new Float32Array(cols * rows);
      const invH = 1 / Math.max(1, h);
      const aspect = w * invH;

      const cellState = CELLS.map((c) => {
        const cxFrac = c.x + c.rx * Math.cos(c.m * phase + c.psi);
        const cyFrac = c.y + c.ry * Math.sin(c.m * phase + c.psi);
        return {
          u: cxFrac * aspect,
          v: cyFrac,
          px: cxFrac * w,
          py: cyFrac * h,
          amp: c.amp,
          invS2: 1 / (c.sigma * c.sigma),
        };
      });

      const invRange = 1 / (HI - LO);
      for (let r = 0; r < rows; r++) {
        const v = r * step * invH;
        for (let c = 0; c < cols; c++) {
          const u = c * step * invH;
          let val = 0;
          for (let i = 0; i < waveK.length; i++) {
            const wv = waveK[i];
            val += wv.amp * Math.sin(wv.kx * u + wv.ky * v + wv.n * phase + wv.p0);
          }
          for (let i = 0; i < cellState.length; i++) {
            const cl = cellState[i];
            const du = u - cl.u;
            const dv = v - cl.v;
            val += cl.amp * Math.exp(-(du * du + dv * dv) * cl.invS2);
          }
          const norm = (val - LO) * invRange;
          grid[r * cols + c] = norm < 0 ? 0 : norm > 1 ? 1 : norm;
        }
      }

      // 3. Marching squares across 17 levels
      for (let l = 0; l < LEVELS; l++) {
        const iso = (l + 1) / (LEVELS + 1);
        const isTop3 = l >= LEVELS - 3;
        const isIce = l >= 10 && l < LEVELS - 3;

        ctx.beginPath();
        for (let r = 0; r < rows - 1; r++) {
          const y0 = r * step;
          const y1 = y0 + step;
          const rowOff = r * cols;
          const nextOff = rowOff + cols;

          for (let c = 0; c < cols - 1; c++) {
            const v0 = grid[rowOff + c];
            const v1 = grid[rowOff + c + 1];
            const v2 = grid[nextOff + c + 1];
            const v3 = grid[nextOff + c];

            const idx =
              (v0 >= iso ? 8 : 0) |
              (v1 >= iso ? 4 : 0) |
              (v2 >= iso ? 2 : 0) |
              (v3 >= iso ? 1 : 0);
            if (idx === 0 || idx === 15) continue;

            const x0 = c * step;
            const x1 = x0 + step;
            const interp = (a: number, b: number) => (Math.abs(b - a) < 1e-6 ? 0.5 : (iso - a) / (b - a));

            const topX = x0 + interp(v0, v1) * step;
            const rightY = y0 + interp(v1, v2) * step;
            const botX = x0 + interp(v3, v2) * step;
            const leftY = y0 + interp(v0, v3) * step;

            const seg = (ax: number, ay: number, bx: number, by: number) => {
              ctx.moveTo(ax, ay);
              ctx.lineTo(bx, by);
            };

            switch (idx) {
              case 1:
              case 14:
                seg(x0, leftY, botX, y1);
                break;
              case 2:
              case 13:
                seg(botX, y1, x1, rightY);
                break;
              case 3:
              case 12:
                seg(x0, leftY, x1, rightY);
                break;
              case 4:
              case 11:
                seg(topX, y0, x1, rightY);
                break;
              case 5:
                seg(x0, leftY, topX, y0);
                seg(botX, y1, x1, rightY);
                break;
              case 6:
              case 9:
                seg(topX, y0, botX, y1);
                break;
              case 7:
              case 8:
                seg(x0, leftY, topX, y0);
                break;
              case 10:
                seg(topX, y0, x1, rightY);
                seg(x0, leftY, botX, y1);
                break;
            }
          }
        }

        if (isTop3) {
          ctx.strokeStyle = rgba(brightBlueRgb, 0.72 + (l - (LEVELS - 3)) * 0.12);
          ctx.lineWidth = 1.6;
          ctx.shadowBlur = 10;
          ctx.shadowColor = tokens.colors.accentBright;
        } else if (isIce) {
          ctx.strokeStyle = rgba(iceRgb, 0.42);
          ctx.lineWidth = 1;
          ctx.shadowBlur = 0;
        } else {
          const alpha = 0.16 + (l / 10) * 0.27;
          ctx.strokeStyle = rgba(baseBlueRgb, alpha);
          ctx.lineWidth = 1;
          ctx.shadowBlur = 0;
        }
        ctx.stroke();
      }
      ctx.shadowBlur = 0;

      // 4. Fixed-position radar sweep on wide screens + pulsing EO nodes
      if (w >= 768) {
        const rcx = RADAR_CENTER.x * w;
        const rcy = RADAR_CENTER.y * h;
        const rad = 0.32 * Math.min(w, h);
        const sweepAngle = (2 * phase) % (Math.PI * 2);

        const conic = ctx.createConicGradient(sweepAngle, rcx, rcy);
        conic.addColorStop(0, rgba(brightBlueRgb, 0.22));
        conic.addColorStop(0.14, rgba(brightBlueRgb, 0));
        conic.addColorStop(1, rgba(brightBlueRgb, 0));

        ctx.save();
        ctx.beginPath();
        ctx.arc(rcx, rcy, rad, 0, Math.PI * 2);
        ctx.fillStyle = conic;
        ctx.fill();

        ctx.strokeStyle = rgba(iceRgb, 0.1);
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(rcx, rcy, rad * 0.5, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(rcx, rcy, rad, 0, Math.PI * 2);
        ctx.stroke();

        // Draw target dots and detail cards that illuminate as the sweep passes
        for (let i = 0; i < RADAR_NODES.length; i++) {
          const node = RADAR_NODES[i];
          const nx = node.x * w;
          const ny = node.y * h;
          const dx = nx - rcx;
          const dy = ny - rcy;
          const isCenter = Math.hypot(dx, dy) < 2;

          let ping = isCenter ? 0.25 + 0.35 * (0.5 + 0.5 * Math.sin(sweepAngle * 2)) : 0;
          if (!isCenter) {
            const nodeAngle = (Math.atan2(dy, dx) + Math.PI * 2) % (Math.PI * 2);
            const diff = (sweepAngle - nodeAngle + Math.PI * 2) % (Math.PI * 2);
            if (diff < 1.35) {
              ping = Math.pow(1 - diff / 1.35, 1.8);
            }
          }

          // Outer pulse ring (faded until swept)
          ctx.beginPath();
          ctx.arc(nx, ny, 8 + ping * 8, 0, Math.PI * 2);
          ctx.strokeStyle = rgba(brightBlueRgb, 0.07 + ping * 0.78);
          ctx.lineWidth = 1 + ping * 0.6;
          ctx.stroke();

          // Center dot (subtle at rest, glowing on sweep)
          ctx.save();
          ctx.shadowBlur = ping * 16;
          ctx.shadowColor = tokens.colors.accentBright;
          ctx.fillStyle = rgba(whiteRgb, 0.22 + ping * 0.78);
          ctx.beginPath();
          ctx.arc(nx, ny, 3 + ping * 1.6, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();

          // Detail card pill beside the dot (faded until radar sweep reaches it)
          const cardW = 196;
          const cardH = 42;
          const cardX = Math.min(nx + 16, w - cardW - 24);
          const cardY = ny - 21;

          ctx.fillStyle = rgba(slateRgb, 0.32 + ping * 0.56);
          ctx.strokeStyle = rgba(brightBlueRgb, 0.08 + ping * 0.68);
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.roundRect(cardX, cardY, cardW, cardH, 6);
          ctx.fill();
          ctx.stroke();

          ctx.font = "500 11px ui-monospace, SFMono-Regular, Menlo, monospace";
          ctx.fillStyle = rgba(whiteRgb, 0.26 + ping * 0.7);
          ctx.fillText(node.title, cardX + 11, cardY + 17);

          ctx.font = "400 10px ui-monospace, SFMono-Regular, Menlo, monospace";
          ctx.fillStyle = ping > 0.25 ? rgba(brightBlueRgb, 0.35 + ping * 0.62) : rgba(mutedRgb, 0.18 + ping * 0.4);
          ctx.fillText(node.sub, cardX + 11, cardY + 32);
        }
        ctx.restore();
      }

      // 5. Shade layers: left-to-right night to transparent by 66%, bottom 22%, top 16%
      const lr = ctx.createLinearGradient(0, 0, w * 0.66, 0);
      lr.addColorStop(0, rgba(nightRgb, 0.96));
      lr.addColorStop(0.6, rgba(nightRgb, 0.55));
      lr.addColorStop(1, rgba(nightRgb, 0));
      ctx.fillStyle = lr;
      ctx.fillRect(0, 0, w, h);

      const topFade = ctx.createLinearGradient(0, 0, 0, h * 0.16);
      topFade.addColorStop(0, rgba(nightRgb, 0.9));
      topFade.addColorStop(1, rgba(nightRgb, 0));
      ctx.fillStyle = topFade;
      ctx.fillRect(0, 0, w, h * 0.16);

      const botFade = ctx.createLinearGradient(0, h * 0.78, 0, h);
      botFade.addColorStop(0, rgba(nightRgb, 0));
      botFade.addColorStop(1, rgba(nightRgb, 0.95));
      ctx.fillStyle = botFade;
      ctx.fillRect(0, h * 0.78, w, h * 0.22);

      if (!reduced) {
        raf = requestAnimationFrame(draw);
      }
    };

    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 h-full w-full"
    />
  );
}
