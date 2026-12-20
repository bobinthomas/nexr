"use client";

import { useEffect, type RefObject } from "react";
import type { gsap as GsapType } from "gsap";
import type { ScrollTrigger as ScrollTriggerType } from "gsap/ScrollTrigger";
import { PIN_QUERY } from "./motion-config";

type Gsap = typeof GsapType;
type ST = typeof ScrollTriggerType;
type Ctx = ReturnType<Gsap["context"]>;

export type MotionApi = {
  gsap: Gsap;
  ScrollTrigger: ST;
  /** 768px and wider. */
  desktop: boolean;
  /** Sections are held in place (html[data-pin="on"], see motion-config.ts). */
  pin: boolean;
};
type Setup = (api: MotionApi) => void | (() => void);
type Entry = { scope: HTMLElement; setup: Setup; ctx: Ctx | null };

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Pinning, canvas and heavy drawing animation only run at 768px and wider. */
export function isMotionViewport(): boolean {
  return typeof window !== "undefined" && window.innerWidth >= 768;
}

/** GSAP is loaded on demand, once, after the page is idle. */
let loading: Promise<{ gsap: Gsap; ScrollTrigger: ST }> | null = null;
export function loadGsap() {
  loading ??= Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([g, st]) => {
    g.gsap.registerPlugin(st.ScrollTrigger);
    st.ScrollTrigger.config({ ignoreMobileResize: true });
    g.gsap.defaults({ ease: "expo.out" });
    return { gsap: g.gsap, ScrollTrigger: st.ScrollTrigger };
  });
  return loading;
}

function whenIdle(cb: () => void) {
  if (typeof window.requestIdleCallback === "function") window.requestIdleCallback(cb, { timeout: 1200 });
  else window.setTimeout(cb, 150);
}

/* One shared scheduler for every animated section on the page. */
const entries = new Set<Entry>();
let lib: { gsap: Gsap; ScrollTrigger: ST } | null = null;
let scheduled = false;
let mode = { desktop: false, pin: false };
let resizeTimer: ReturnType<typeof setTimeout> | undefined;

const readMode = () => ({ desktop: isMotionViewport(), pin: document.documentElement.dataset.pin === "on" });

function build(e: Entry) {
  if (!lib) return;
  const { gsap, ScrollTrigger } = lib;
  e.ctx = gsap.context(() => e.setup({ gsap, ScrollTrigger, ...mode }), e.scope);
}

function onResize() {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    document.documentElement.dataset.pin = window.matchMedia(PIN_QUERY).matches ? "on" : "off";
    const next = readMode();
    if (next.desktop === mode.desktop && next.pin === mode.pin) return; // ScrollTrigger refreshes itself on resize
    mode = next;
    entries.forEach((e) => {
      e.ctx?.revert();
      build(e);
    });
    lib?.ScrollTrigger.refresh();
  }, 150);
}

function schedule() {
  if (scheduled) return;
  scheduled = true;
  whenIdle(() => {
    loadGsap().then((l) => {
      lib = l;
      mode = readMode();
      entries.forEach(build);
      l.ScrollTrigger.refresh();
      if (document.readyState !== "complete") {
        window.addEventListener("load", () => l.ScrollTrigger.refresh(), { once: true });
      }
      window.addEventListener("resize", onResize);
      document.documentElement.dataset.motion = "ready";
    });
  });
}

/**
 * The one way to run scroll animation on this site. Skips entirely for reduced
 * motion. All sections set up together once the page is idle, scoped to
 * `scope`, revert on unmount, and rebuild when the layout mode changes.
 */
export function useScrollMotion(scope: RefObject<HTMLElement | null>, setup: Setup, deps: unknown[] = []): void {
  useEffect(() => {
    const el = scope.current;
    if (!el) return;
    if (prefersReducedMotion()) {
      document.documentElement.dataset.motion = "off";
      return;
    }
    const entry: Entry = { scope: el, setup, ctx: null };
    entries.add(entry);
    if (lib) {
      build(entry);
      lib.ScrollTrigger.refresh();
    } else schedule();
    return () => {
      entries.delete(entry);
      entry.ctx?.revert();
      entry.ctx = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
