"use client";

import Link from "next/link";
import { useRef } from "react";
import { HOME_V2 } from "@/content/home-v2";
import { useScrollMotion } from "@/lib/motion";
import GradientHeading from "./GradientHeading";

export default function V2HeroSection() {
  const rootRef = useRef<HTMLElement>(null);
  const h = HOME_V2.hero;

  useScrollMotion(rootRef, ({ gsap }) => {
    const el = rootRef.current;
    if (!el) return;

    const headline = el.querySelector<HTMLElement>("[data-hero-headline]");
    if (headline) {
      gsap.fromTo(
        headline,
        { yPercent: 108 },
        { yPercent: 0, duration: 1.05, ease: "power3.out", clearProps: "transform" }
      );
    }

    const subline = el.querySelector<HTMLElement>("[data-hero-subline]");
    if (subline) {
      gsap.fromTo(
        subline,
        { yPercent: 40, opacity: 0.2 },
        { yPercent: 0, opacity: 1, duration: 0.95, delay: 0.2, ease: "power3.out" }
      );
    }

    const video = el.querySelector<HTMLElement>("[data-hero-video]");
    const copy = el.querySelector<HTMLElement>("[data-hero-copy]");
    if (video) {
      gsap.fromTo(
        video,
        { scale: 1.12, yPercent: -4 },
        {
          scale: 1,
          yPercent: 4,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: 1 },
        }
      );
    }
    if (copy) {
      gsap.fromTo(
        copy,
        { y: 0, opacity: 1 },
        {
          y: 44,
          opacity: 0.25,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: 1 },
        }
      );
    }
  });

  return (
    <section
      ref={rootRef}
      className="relative flex min-h-[min(92svh,860px)] flex-col justify-center overflow-hidden bg-nexr-canvas pt-[72px] text-nexr-text"
    >
      <video
        data-hero-video
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        width={1920}
        height={1080}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover"
        style={{ willChange: "transform" }}
      >
        <source src="/videos/nexr-hero.mp4" type="video/mp4" />
      </video>

      {/* Subtle blue atmospheric tint over the BW video */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-tr from-nexr-accent/25 via-nexr-accent-bright/15 to-transparent"
      />

      {/* Scrim so white/blue copy stays crisp over the BW video */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-r from-nexr-canvas/90 via-nexr-canvas/55 to-nexr-canvas/20"
      />

      <div data-hero-copy className="relative z-10 mx-auto w-full max-w-page px-inset py-20 md:py-28">
        <div className="max-w-[44rem]">
          <div className="overflow-hidden pb-1">
            <div data-hero-headline className="will-change-transform">
              <GradientHeading
                as="h1"
                text={h.headline}
                tone="dark"
                className="max-w-[18ch] text-[clamp(38px,4.8vw,64px)] font-semibold leading-[1.02] tracking-[-0.03em]"
              />
            </div>
          </div>
          <div aria-hidden="true" className="my-6 h-0.5 w-8 bg-nexr-accent-bright" />
          <div className="overflow-hidden">
            <p data-hero-subline className="type-h3 max-w-[34ch] text-nexr-text will-change-transform">
              {h.subline}
            </p>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href={h.primaryCta.href}
              className="type-small inline-flex items-center gap-2 rounded-full bg-nexr-accent-bright px-6 py-3 font-semibold text-nexr-ink transition-transform duration-300 ease-nexr hover:-translate-y-0.5"
            >
              {h.primaryCta.label}
              <span aria-hidden="true">→</span>
            </Link>
            {h.secondaryCta ? (
              <Link
                href={h.secondaryCta.href}
                className="type-small inline-flex items-center gap-2 rounded-full border border-nexr-accent-bright/60 bg-transparent px-6 py-3 font-medium text-nexr-accent-bright transition-colors hover:bg-nexr-accent-bright/10"
              >
                {h.secondaryCta.label}
              </Link>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
