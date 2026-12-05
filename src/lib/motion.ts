"use client";

import { useEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let registered = false;
function register() {
  if (registered || typeof window === "undefined") return;
  gsap.registerPlugin(ScrollTrigger);
  gsap.defaults({ ease: "expo.out" });
  registered = true;
}

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Pinning, canvas and heavy drawing animation only run at 768px and wider. */
export function isMotionViewport(): boolean {
  return typeof window !== "undefined" && window.innerWidth >= 768;
}

type MotionApi = { gsap: typeof gsap; ScrollTrigger: typeof ScrollTrigger; desktop: boolean };

/**
 * The one way to run scroll animation on this site. Skips entirely for reduced
 * motion, scopes selectors to `scope`, reverts everything on unmount, and
 * refreshes ScrollTrigger after resizes.
 */
export function useScrollMotion(scope: RefObject<HTMLElement | null>, setup: (api: MotionApi) => void, deps: unknown[] = []): void {
  useEffect(() => {
    const el = scope.current;
    if (!el || prefersReducedMotion()) return;
    register();

    let desktop = isMotionViewport();
    let ctx = gsap.context(() => setup({ gsap, ScrollTrigger, desktop }), el);

    let timer: ReturnType<typeof setTimeout> | undefined;
    const onResize = () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        // Crossing the 768px line rebuilds the animations for the new layout.
        if (isMotionViewport() !== desktop) {
          ctx.revert();
          desktop = isMotionViewport();
          ctx = gsap.context(() => setup({ gsap, ScrollTrigger, desktop }), el);
        }
        ScrollTrigger.refresh();
      }, 150);
    };
    window.addEventListener("resize", onResize);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", onResize);
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
