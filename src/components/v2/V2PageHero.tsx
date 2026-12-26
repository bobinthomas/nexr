"use client";

import TopoLines from "./TopoLines";
import { useRef } from "react";
import { useScrollMotion, type MotionApi } from "@/lib/motion";

/** Masked line/block reveal: content is visible in server HTML, JS reveals with power3.out. */
export function maskedReveal(root: HTMLElement | null, gsap: MotionApi["gsap"]) {
  if (!root) return;
  root.querySelectorAll<HTMLElement>("[data-mask-line]").forEach((el, idx) => {
    gsap.fromTo(
      el,
      { yPercent: 108 },
      {
        yPercent: 0,
        duration: 0.95,
        delay: (idx % 4) * 0.06,
        ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 88%", once: true },
      }
    );
  });
}

/** Apple-style rise used across v2 pages: content is visible in server HTML, JS only eases it in. */
export function riseAll(root: HTMLElement | null, gsap: MotionApi["gsap"]) {
  maskedReveal(root, gsap);
  root?.querySelectorAll<HTMLElement>("[data-apple-rise]").forEach((el) => {
    gsap.fromTo(
      el,
      { y: 28, opacity: 0.2 },
      { y: 0, opacity: 1, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 86%", once: true } }
    );
  });
}

export function V2Label({ children: _children, tone: _tone = "light" }: { children: React.ReactNode; tone?: "light" | "dark" }) {
  return null;
}

type Props = {
  eyebrow: string;
  headline: string;
  lead?: string;
  gradientWords?: number;
  children?: React.ReactNode;
  /** Hairline under the hero. Off when a full-bleed film follows directly. */
  divider?: boolean;
};

/** Full-viewport editorial inner-page hero with masked line reveal & scroll-scrubbed scale-down parallax. */
export default function V2PageHero({ headline, lead, gradientWords = 2, children, divider = true }: Props) {
  const rootRef = useRef<HTMLElement>(null);

  useScrollMotion(rootRef, ({ gsap }) => {
    const el = rootRef.current;
    if (!el) return;

    const lines = el.querySelectorAll<HTMLElement>("[data-hero-line]");
    if (lines.length > 0) {
      gsap.fromTo(
        lines,
        { yPercent: 112 },
        { yPercent: 0, duration: 1.05, stagger: 0.1, ease: "power3.out", clearProps: "transform" }
      );
    }

    const leadEl = el.querySelector<HTMLElement>("[data-hero-lead]");
    if (leadEl) {
      gsap.fromTo(
        leadEl,
        { yPercent: 36, opacity: 0.2 },
        { yPercent: 0, opacity: 1, duration: 0.95, delay: 0.22, ease: "power3.out" }
      );
    }

    const media = el.querySelector<HTMLElement>("[data-hero-media]");
    if (media) {
      gsap.fromTo(
        media,
        { scale: 1.15, yPercent: -6 },
        {
          scale: 1,
          yPercent: 6,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: 1 },
        }
      );
    }
  });

  const words = headline.trim().split(/\s+/);
  const splitAt = Math.max(1, words.length - gradientWords);
  const firstPart = words.slice(0, splitAt).join(" ");
  const accentPart = words.slice(splitAt).join(" ");

  return (
    <section
      ref={rootRef}
      className={`relative flex min-h-[80svh] flex-col justify-center overflow-hidden ${
        divider ? "border-b border-nexr-studio-border" : ""
      } bg-white pb-24 pt-[136px] text-nexr-ink lg:pb-28 lg:pt-[160px]`}
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        <TopoLines opacity={0.22} />
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/85 to-transparent" />
      </div>
      <div className="relative z-10 mx-auto w-full max-w-page px-inset">
        <div className="max-w-[46rem]">
          <h1 className="type-h1 tracking-[0.02em] text-nexr-ink">
            <span className="block overflow-hidden pb-1">
              <span data-hero-line className="block will-change-transform">
                {firstPart.includes("Purpose-Built") ? (
                  <>
                    {firstPart.split("Purpose-Built")[0]}
                    <span className="whitespace-nowrap">Purpose-Built</span>
                    {firstPart.split("Purpose-Built")[1]}
                  </>
                ) : (
                  firstPart
                )}{" "}
                {accentPart ? <span className="text-nexr-accent-ink">{accentPart}</span> : null}
              </span>
            </span>
          </h1>

          <div aria-hidden="true" className="my-6 h-0.5 w-8 bg-nexr-accent-bright" />
          {lead ? (
            <div className="overflow-hidden">
              <p data-hero-lead className="type-body-lg max-w-[48ch] text-nexr-ink-2">
                {lead}
              </p>
            </div>
          ) : null}

          {children}
        </div>
      </div>
    </section>
  );
}
