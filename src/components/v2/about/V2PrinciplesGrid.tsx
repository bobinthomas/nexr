"use client";

import { useRef } from "react";
import { ABOUT } from "@/content/pages/about";
import { useScrollMotion } from "@/lib/motion";
import GradientHeading from "../GradientHeading";
import { V2Label as Label } from "../V2PageHero";

function PrincipleVisual({ index }: { index: number }) {
  if (index === 0) {
    // 01: Dotted 3D optical hemisphere globe
    return (
      <svg viewBox="0 0 260 150" aria-hidden="true" className="h-[150px] w-[260px] overflow-visible">
        <defs>
          <radialGradient id="nexr-dome-fade" cx="50%" cy="38%" r="60%">
            <stop offset="0%" stopColor="var(--nexr-accent-ice)" stopOpacity="1" />
            <stop offset="72%" stopColor="var(--nexr-accent-ice)" stopOpacity="0.72" />
            <stop offset="100%" stopColor="var(--nexr-accent-ice)" stopOpacity="0.22" />
          </radialGradient>
        </defs>
        <g data-p-dome>
          {[0, 1, 2, 3, 4, 5].map((idx) => (
            <ellipse
              key={idx}
              data-p-dome-flow
              cx="130"
              cy={124 - idx * 14}
              rx={Math.max(18, 92 - idx * idx * 2.5)}
              ry={Math.max(6, 28 - idx * 3.8)}
              fill="none"
              stroke="url(#nexr-dome-fade)"
              strokeWidth="1.5"
              strokeDasharray="2.5 4.5"
            />
          ))}
          {[-72, -48, -24, 0, 24, 48, 72].map((dx) => (
            <path
              key={dx}
              data-p-dome-flow
              d={`M ${130 + dx * 1.25} 124 A 92 92 0 0 ${dx >= 0 ? 0 : 1} 130 28`}
              fill="none"
              stroke="url(#nexr-dome-fade)"
              strokeWidth="1.4"
              strokeDasharray="2.5 4.5"
            />
          ))}
          <circle data-p-pulse-ring cx="130" cy="28" r="4" fill="none" stroke="var(--nexr-accent-ice)" strokeWidth="1.5" />
          <circle data-p-pulse cx="130" cy="28" r="4" fill="var(--nexr-accent-ice)" />
        </g>
      </svg>
    );
  }

  if (index === 1) {
    // 02: Dotted coordinate grid with travelling precision node
    return (
      <svg viewBox="0 0 260 150" aria-hidden="true" className="h-[150px] w-[260px]">
        {[20, 46, 72, 98, 124].map((y) => (
          <line
            key={y}
            x1="34"
            y1={y}
            x2="226"
            y2={y}
            stroke="var(--nexr-accent-ice)"
            strokeOpacity="0.32"
            strokeWidth="1"
            strokeDasharray="2 4"
          />
        ))}
        {[34, 66, 98, 130, 162, 194, 226].map((x) => (
          <line
            key={x}
            x1={x}
            y1="20"
            x2={x}
            y2="124"
            stroke="var(--nexr-accent-ice)"
            strokeOpacity="0.32"
            strokeWidth="1"
            strokeDasharray="2 4"
          />
        ))}
        <circle data-p-grid-dot cx="66" cy="98" r="4" fill="var(--nexr-accent-ice)" />
        <circle data-p-grid-halo cx="66" cy="98" r="10" fill="var(--nexr-accent-bright)" fillOpacity="0.22" />
      </svg>
    );
  }

  if (index === 2) {
    // 03: Horizontal dotted datum lines with rising calibration S-curve
    return (
      <svg viewBox="0 0 260 150" aria-hidden="true" className="h-[150px] w-[260px]">
        {[22, 36, 50, 64, 78, 92, 106, 120].map((y) => (
          <line
            key={y}
            x1="24"
            y1={y}
            x2="236"
            y2={y}
            stroke="var(--nexr-accent-ice)"
            strokeOpacity="0.28"
            strokeWidth="1"
            strokeDasharray="2 4"
          />
        ))}
        <path
          data-p-curve
          d="M 24 92 C 95 92, 125 92, 155 56 C 178 28, 200 22, 236 22"
          fill="none"
          stroke="var(--nexr-accent-ice)"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  // 04: Interlocking coupled optical rings
  return (
    <svg viewBox="0 0 260 150" aria-hidden="true" className="h-[150px] w-[260px]">
      <g data-p-ring-left>
        <circle
          cx="102"
          cy="75"
          r="46"
          fill="none"
          stroke="var(--nexr-accent-ice)"
          strokeOpacity="0.55"
          strokeWidth="1.25"
          strokeDasharray="3 5"
        />
        <circle cx="148" cy="75" r="3.5" fill="var(--nexr-accent-bright)" />
      </g>
      <g data-p-ring-right>
        <circle
          cx="158"
          cy="75"
          r="46"
          fill="none"
          stroke="var(--nexr-accent-ice)"
          strokeOpacity="0.55"
          strokeWidth="1.25"
          strokeDasharray="3 5"
        />
        <circle cx="112" cy="75" r="3.5" fill="var(--nexr-accent-ice)" />
      </g>
    </svg>
  );
}

export default function V2PrinciplesGrid() {
  const rootRef = useRef<HTMLElement>(null);
  const { principles } = ABOUT;

  useScrollMotion(rootRef, ({ gsap }) => {
    const el = rootRef.current;
    if (!el) return;

    // 01 Dome energetic rotation, flowing dots & apex beacon
    const dome = el.querySelector<HTMLElement>("[data-p-dome]");
    const domeFlows = el.querySelectorAll<SVGElement>("[data-p-dome-flow]");
    const pulse = el.querySelector<HTMLElement>("[data-p-pulse]");
    const pulseRing = el.querySelector<HTMLElement>("[data-p-pulse-ring]");
    if (dome) {
      gsap.to(dome, { rotate: 8, svgOrigin: "130 85", duration: 2.2, repeat: -1, yoyo: true, ease: "sine.inOut" });
    }
    if (domeFlows.length > 0) {
      gsap.to(domeFlows, { strokeDashoffset: -28, duration: 1.1, repeat: -1, ease: "none" });
    }
    if (pulse) {
      gsap.to(pulse, { attr: { r: 6 }, opacity: 0.7, duration: 0.75, repeat: -1, yoyo: true, ease: "sine.inOut" });
    }
    if (pulseRing) {
      gsap.fromTo(
        pulseRing,
        { attr: { r: 4 }, opacity: 0.9 },
        { attr: { r: 16 }, opacity: 0, duration: 1.1, repeat: -1, ease: "power2.out" },
      );
    }

    // 02 Grid travelling dot stepping along intersections
    const dot = el.querySelector<HTMLElement>("[data-p-grid-dot]");
    const halo = el.querySelector<HTMLElement>("[data-p-grid-halo]");
    if (dot && halo) {
      const tl = gsap.timeline({ repeat: -1, defaults: { duration: 1.1, ease: "power2.inOut" } });
      const points = [
        { cx: 66, cy: 98 },
        { cx: 130, cy: 98 },
        { cx: 130, cy: 46 },
        { cx: 194, cy: 46 },
        { cx: 194, cy: 72 },
        { cx: 66, cy: 98 },
      ];
      points.forEach((pt) => {
        tl.to([dot, halo], { attr: pt });
      });
    }

    // 03 Calibration S-curve draw loop
    const curve = el.querySelector<SVGPathElement>("[data-p-curve]");
    if (curve) {
      const len = curve.getTotalLength?.() || 260;
      gsap.set(curve, { strokeDasharray: len, strokeDashoffset: len });
      gsap.to(curve, {
        strokeDashoffset: 0,
        duration: 2.8,
        repeat: -1,
        repeatDelay: 0.9,
        ease: "power2.inOut",
      });
    }

    // 04 Coupled rings counter-rotation
    const rLeft = el.querySelector<HTMLElement>("[data-p-ring-left]");
    const rRight = el.querySelector<HTMLElement>("[data-p-ring-right]");
    if (rLeft && rRight) {
      gsap.to(rLeft, { rotate: 360, svgOrigin: "102 75", duration: 18, repeat: -1, ease: "none" });
      gsap.to(rRight, { rotate: -360, svgOrigin: "158 75", duration: 18, repeat: -1, ease: "none" });
    }
  });

  return (
    <section
      ref={rootRef}
      id="principles"
      className="border-t border-nexr-accent-ice/20 bg-gradient-to-br from-nexr-accent to-nexr-grad-end py-20 text-nexr-text lg:py-24"
    >
      <div className="mx-auto grid max-w-page items-center gap-12 px-inset lg:grid-cols-12">
        {/* Left column: Eyebrow, Heading & Copy */}
        <div className="lg:col-span-5">
          <Label tone="dark">{principles.eyebrow}</Label>
          <GradientHeading
            as="h2"
            text={principles.headline}
            tone="dark"
            gradientWords={2}
            className="type-h1 mt-4"
          />
          <p className="type-body-lg mt-5 max-w-[38ch] text-nexr-text-2">{principles.intro}</p>
        </div>

        {/* Right column: Full-bounded 2x2 Grid with compact animated SVG cards */}
        <div className="lg:col-span-7">
          <div className="grid overflow-hidden rounded-[14px] border border-nexr-accent-ice/25 bg-nexr-slate-dark/15 sm:grid-cols-2">
            {principles.items.map((item, i) => (
              <article
                key={item.title}
                className={`flex flex-col items-center justify-between px-5 py-7 text-center ${
                  i % 2 === 0 ? "sm:border-r sm:border-nexr-accent-ice/25" : ""
                } ${i < 2 ? "border-b border-nexr-accent-ice/25" : i === 2 ? "border-b border-nexr-accent-ice/25 sm:border-b-0" : ""}`}
              >
                <div className="flex h-[104px] w-full items-center justify-center [&>svg]:h-[104px] [&>svg]:w-[180px]">
                  <PrincipleVisual index={i} />
                </div>

                <div className="mt-4 max-w-[28ch]">
                  <h3 className="type-body font-semibold text-nexr-text">{item.title}</h3>
                  <p className="type-small mt-1.5 text-nexr-text-2">{item.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
