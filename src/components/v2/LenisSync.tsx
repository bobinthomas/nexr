"use client";

import { useEffect } from "react";
import { loadGsap, prefersReducedMotion } from "@/lib/motion";

export default function LenisSync() {
  useEffect(() => {
    if (prefersReducedMotion()) return;

    let cancelled = false;
    let started = false;
    let lenisInstance: { destroy: () => void } | null = null;
    let tickerFn: ((time: number) => void) | null = null;
    let gsapRef: Awaited<ReturnType<typeof loadGsap>>["gsap"] | null = null;
    let nativeScrollHandler: (() => void) | null = null;
    let idleTimer: number | undefined;
    let idleId: number | undefined;

    const init = () => {
      if (cancelled || started) return;
      started = true;
      cleanupTriggers();
      const isTouchPrimary =
        window.matchMedia("(pointer: coarse)").matches || window.innerWidth < 768;

      if (isTouchPrimary) {
        loadGsap().then(({ ScrollTrigger }) => {
          if (cancelled) return;
          const onScroll = () => ScrollTrigger.update();
          nativeScrollHandler = onScroll;
          window.addEventListener("scroll", onScroll, { passive: true });
        });
        return;
      }

      Promise.all([import("lenis"), loadGsap()]).then(([{ default: Lenis }, { gsap, ScrollTrigger }]) => {
        if (cancelled) return;

        const lenis = new Lenis({
          duration: 1.15,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          smoothWheel: true,
        });

        lenis.on("scroll", ScrollTrigger.update);

        const tick = (time: number) => {
          lenis.raf(time * 1000);
        };

        gsap.ticker.add(tick);
        gsap.ticker.lagSmoothing(0);

        lenisInstance = lenis;
        tickerFn = tick;
        gsapRef = gsap;
      });
    };

    const events = ["wheel", "touchstart", "pointerdown", "keydown"] as const;
    const cleanupTriggers = () => {
      events.forEach((ev) => window.removeEventListener(ev, init));
      if (idleTimer !== undefined) window.clearTimeout(idleTimer);
      const w = window as Window & { cancelIdleCallback?: (id: number) => void };
      if (idleId !== undefined) w.cancelIdleCallback?.(idleId);
    };

    events.forEach((ev) => window.addEventListener(ev, init, { once: true, passive: true }));
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
    };
    if (typeof w.requestIdleCallback === "function") {
      idleId = w.requestIdleCallback(init, { timeout: 2500 });
    } else {
      idleTimer = window.setTimeout(init, 1500);
    }

    return () => {
      cancelled = true;
      cleanupTriggers();
      if (nativeScrollHandler) {
        window.removeEventListener("scroll", nativeScrollHandler);
      }
      if (gsapRef && tickerFn) {
        gsapRef.ticker.remove(tickerFn);
      }
      lenisInstance?.destroy();
    };
  }, []);

  return null;
}
