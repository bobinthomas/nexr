"use client";

import { useEffect, type RefObject } from "react";
import type { gsap as GsapType } from "gsap";
import type { ScrollTrigger as ScrollTriggerType } from "gsap/ScrollTrigger";

type Gsap = typeof GsapType;
type ST = typeof ScrollTriggerType;

/**
 * GSAP is loaded on demand, after the page is idle, so it never competes with
 * first paint or hydration. Every caller shares one load.
 */
let loading: Promise<{ gsap: Gsap; ScrollTrigger: ST }> | null = null;
export function loadGsap() {
  loading ??= Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([g, st]) => {
    g.gsap.registerPlugin(st.ScrollTrigger);
    g.gsap.defaults({ ease: "expo.out" });
    return { gsap: g.gsap, ScrollTrigger: st.ScrollTrigger };
  });
  return loading;
}

function whenIdle(cb: () => void): () => void {
  if (typeof window.requestIdleCallback === "function") {
    const id = window.requestIdleCallback(cb, { timeout: 1200 });
    return () => window.cancelIdleCallback(id);
  }
  const id = window.setTimeout(cb, 150);
  return () => window.clearTimeout(id);
}

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Pinning, canvas and heavy drawing animation only run at 768px and wider. */
export function isMotionViewport(): boolean {
  return typeof window !== "undefined" && window.innerWidth >= 768;
}

type MotionApi = { gsap: Gsap; ScrollTrigger: ST; desktop: boolean };
type Setup = (api: MotionApi) => void | (() => void);

/**
 * The one way to run scroll animation on this site. Skips entirely for reduced
 * motion, waits for an idle moment, scopes selectors to `scope`, reverts
 * everything on unmount, and rebuilds when the window crosses 768px.
 */
export function useScrollMotion(scope: RefObject<HTMLElement | null>, setup: Setup, deps: unknown[] = []): void {
  useEffect(() => {
    const el = scope.current;
    if (!el || prefersReducedMotion()) return;

    let cancelled = false;
    let ctx: ReturnType<Gsap["context"]> | null = null;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let onResize: (() => void) | null = null;

    const cancelIdle = whenIdle(() => {
      loadGsap().then(({ gsap, ScrollTrigger }) => {
        if (cancelled) return;
        let desktop = isMotionViewport();
        ctx = gsap.context(() => setup({ gsap, ScrollTrigger, desktop }), el);
        onResize = () => {
          clearTimeout(timer);
          timer = setTimeout(() => {
            // Crossing the 768px line rebuilds the animations for the new layout.
            if (isMotionViewport() !== desktop) {
              ctx?.revert();
              desktop = isMotionViewport();
              ctx = gsap.context(() => setup({ gsap, ScrollTrigger, desktop }), el);
            }
            ScrollTrigger.refresh();
          }, 150);
        };
        window.addEventListener("resize", onResize);
      });
    });

    return () => {
      cancelled = true;
      cancelIdle();
      clearTimeout(timer);
      if (onResize) window.removeEventListener("resize", onResize);
      ctx?.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
