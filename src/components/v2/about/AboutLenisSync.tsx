"use client";

import { useEffect } from "react";
import { loadGsap, prefersReducedMotion } from "@/lib/motion";

export default function AboutLenisSync() {
  useEffect(() => {
    if (prefersReducedMotion()) return;

    let cancelled = false;
    let lenisInstance: { destroy: () => void } | null = null;
    let tickerFn: ((time: number) => void) | null = null;
    let gsapRef: Awaited<ReturnType<typeof loadGsap>>["gsap"] | null = null;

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

    return () => {
      cancelled = true;
      if (gsapRef && tickerFn) {
        gsapRef.ticker.remove(tickerFn);
      }
      lenisInstance?.destroy();
    };
  }, []);

  return null;
}
