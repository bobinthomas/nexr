"use client";

import Image from "next/image";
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
};

/** Full-viewport editorial inner-page hero with masked line reveal & scroll-scrubbed scale-down parallax. */
export default function V2PageHero({ headline, lead, gradientWords = 2, children }: Props) {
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
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden bg-nexr-canvas pt-[72px] text-nexr-text"
    >
      <div data-hero-media aria-hidden="true" className="absolute inset-0 z-0 will-change-transform">
        <Image src="/images/v2/joint-vision-bg.webp" alt="" fill priority sizes="100vw" className="object-cover opacity-55" />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-tr from-nexr-accent/30 via-nexr-accent-bright/10 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-r from-nexr-canvas/95 via-nexr-canvas/65 to-nexr-canvas/25"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-page flex-1 flex-col justify-center px-inset py-24 md:py-36">
        <div className="max-w-[52rem]">
          <h1 className="type-display tracking-[-0.03em] text-nexr-text">
            {firstPart ? (
              <span className="block overflow-hidden pb-1">
                <span data-hero-line className="block will-change-transform">
                  {firstPart}
                </span>
              </span>
            ) : null}
            {accentPart ? (
              <span className="block overflow-hidden pb-1">
                <span data-hero-line className="block text-nexr-accent-bright will-change-transform">
                  {accentPart}
                </span>
              </span>
            ) : null}
          </h1>

          <div className="mt-8 grid items-end gap-6 lg:grid-cols-12">
            <div aria-hidden="true" className="hidden h-px bg-nexr-accent-bright/60 lg:col-span-3 lg:block" />
            <div className="overflow-hidden lg:col-span-9">
              {lead ? (
                <p data-hero-lead className="type-h3 max-w-[38ch] text-nexr-text">
                  {lead}
                </p>
              ) : null}
            </div>
          </div>

          {children}
        </div>
      </div>
    </section>
  );
}
