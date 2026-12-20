"use client";

import { useEffect, useRef } from "react";
import { tokens } from "@/lib/tokens";

type Props = {
  className?: string;
  opacity?: number;
};

/** Subtle animated topographic contour lines in NEXR accent colors for light hero backgrounds. */
export default function TopoLines({ className = "", opacity = 0.22 }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let visible = true;
    let pageVisible = document.visibilityState !== "hidden";
    let width = 1;
    let height = 1;
    let dpr = 1;
    let t = 0;
    const pointer = { x: -9999, y: -9999, tx: -9999, ty: -9999, active: 0, tActive: 0 };

    const resize = () => {
      const rect = canvas.parentElement?.getBoundingClientRect();
      width = Math.max(1, Math.round(rect?.width || window.innerWidth));
      height = Math.max(1, Math.round(rect?.height || 600));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const field = (x: number, y: number, time: number) => {
      const nx = x * 0.0028;
      const ny = y * 0.0028;
      let val =
        Math.sin(nx * 2.1 + time * 0.35) * Math.cos(ny * 1.9 - time * 0.28) +
        0.55 * Math.sin((nx + ny) * 2.6 - time * 0.22) +
        0.35 * Math.cos((nx - ny) * 3.1 + time * 0.18);
      if (pointer.active > 0.01) {
        const dx = x - pointer.x;
        const dy = y - pointer.y;
        const distSq = dx * dx + dy * dy;
        val += pointer.active * 0.75 * Math.exp(-distSq / 26000);
      }
      return val;
    };

    const draw = () => {
      raf = 0;
      pointer.x += (pointer.tx - pointer.x) * 0.14;
      pointer.y += (pointer.ty - pointer.y) * 0.14;
      pointer.active += (pointer.tActive - pointer.active) * 0.12;
      ctx.clearRect(0, 0, width, height);

      const cell = 18;
      const cols = Math.ceil(width / cell) + 1;
      const rows = Math.ceil(height / cell) + 1;
      const grid = new Float32Array(cols * rows);

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          grid[r * cols + c] = field(c * cell, r * cell, t);
        }
      }

      const levels = [-1.1, -0.75, -0.4, -0.05, 0.3, 0.65, 1.0];
      ctx.lineWidth = 1.1;

      levels.forEach((level, idx) => {
        ctx.strokeStyle = idx % 2 === 0 ? tokens.colors.accentBright : tokens.colors.accent;
        ctx.globalAlpha = opacity * (idx % 2 === 0 ? 0.9 : 0.55);
        ctx.beginPath();

        for (let r = 0; r < rows - 1; r++) {
          for (let c = 0; c < cols - 1; c++) {
            const v0 = grid[r * cols + c];
            const v1 = grid[r * cols + c + 1];
            const v2 = grid[(r + 1) * cols + c + 1];
            const v3 = grid[(r + 1) * cols + c];

            const pts: [number, number][] = [];
            const x0 = c * cell;
            const y0 = r * cell;

            const interp = (a: number, b: number) => (level - a) / (b - a || 1e-6);

            if ((v0 < level) !== (v1 < level)) pts.push([x0 + interp(v0, v1) * cell, y0]);
            if ((v1 < level) !== (v2 < level)) pts.push([x0 + cell, y0 + interp(v1, v2) * cell]);
            if ((v2 < level) !== (v3 < level)) pts.push([x0 + (1 - interp(v2, v3)) * cell, y0 + cell]);
            if ((v3 < level) !== (v0 < level)) pts.push([x0, y0 + (1 - interp(v3, v0)) * cell]);

            if (pts.length >= 2) {
              ctx.moveTo(pts[0][0], pts[0][1]);
              ctx.lineTo(pts[1][0], pts[1][1]);
              if (pts.length === 4) {
                ctx.moveTo(pts[2][0], pts[2][1]);
                ctx.lineTo(pts[3][0], pts[3][1]);
              }
            }
          }
        }
        ctx.stroke();
      });

      ctx.globalAlpha = 1;
      if (!reduced && visible && pageVisible) {
        t += 0.012;
        raf = requestAnimationFrame(draw);
      }
    };

    const wake = () => {
      if (!raf && visible && pageVisible) raf = requestAnimationFrame(draw);
    };

    const ro = new ResizeObserver(() => {
      resize();
      if (reduced) draw();
    });
    if (canvas.parentElement) ro.observe(canvas.parentElement);

    const io = new IntersectionObserver((entries) => {
      visible = entries.some((e) => e.isIntersecting);
      if (visible) wake();
      else if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    });
    io.observe(canvas);

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const inside = e.clientX >= rect.left && e.clientX <= rect.right && e.clientY >= rect.top && e.clientY <= rect.bottom;
      if (inside) {
        pointer.tx = e.clientX - rect.left;
        pointer.ty = e.clientY - rect.top;
        pointer.tActive = 1;
        if (pointer.x < -1000) {
          pointer.x = pointer.tx;
          pointer.y = pointer.ty;
        }
      } else {
        pointer.tActive = 0;
      }
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    const onVis = () => {
      pageVisible = document.visibilityState !== "hidden";
      if (pageVisible) wake();
    };
    document.addEventListener("visibilitychange", onVis);

    resize();
    if (reduced) draw();
    else wake();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [opacity]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}
