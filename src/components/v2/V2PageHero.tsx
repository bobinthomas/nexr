"use client";

import Image from "next/image";
import { useRef } from "react";
import { useScrollMotion, type MotionApi } from "@/lib/motion";
import GradientHeading from "./GradientHeading";

/** Apple-style rise used across v2 pages: content is visible in server HTML, JS only eases it in. */
export function riseAll(root: HTMLElement | null, gsap: MotionApi["gsap"]) {
  root?.querySelectorAll<HTMLElement>("[data-apple-rise]").forEach((el) => {
    gsap.fromTo(
      el,
      { y: 32, opacity: 0.2 },
      { y: 0, opacity: 1, duration: 0.85, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 84%", once: true } }
    );
  });
}

export function V2Label({ children, tone = "light" }: { children: React.ReactNode; tone?: "light" | "dark" }) {
  return (
    <p className={`type-eyebrow flex items-center gap-3 ${tone === "dark" ? "text-nexr-text-2" : "text-nexr-ink-muted"}`}>
      <span aria-hidden="true" className="h-0.5 w-6 bg-nexr-accent-bright" />
      {children}
    </p>
  );
}

type Props = {
  eyebrow: string;
  headline: string;
  lead?: string;
  gradientWords?: number;
  children?: React.ReactNode;
};

/** Inner-page hero in the v2 homepage hero style: dark image stage, blue tint, gradient heading. */
export default function V2PageHero({ eyebrow, headline, lead, gradientWords, children }: Props) {
  const rootRef = useRef<HTMLElement>(null);

  useScrollMotion(rootRef, ({ gsap }) => {
    const media = rootRef.current?.querySelector<HTMLElement>("[data-hero-media]");
    const copy = rootRef.current?.querySelector<HTMLElement>("[data-hero-copy]");
    const st = { trigger: rootRef.current, start: "top top", end: "bottom top", scrub: true };
    if (media) gsap.fromTo(media, { scale: 1 }, { scale: 1.08, ease: "none", scrollTrigger: st });
    if (copy) gsap.fromTo(copy, { y: 0, opacity: 1 }, { y: 44, opacity: 0.25, ease: "none", scrollTrigger: st });
  });

  return (
    <section
      ref={rootRef}
      className="relative flex min-h-[min(80svh,760px)] flex-col justify-center overflow-hidden bg-nexr-canvas pt-[72px] text-nexr-text"
    >
      <div data-hero-media aria-hidden="true" className="absolute inset-0 z-0" style={{ willChange: "transform" }}>
        <Image src="/images/v2/joint-vision-bg.webp" alt="" fill priority sizes="100vw" className="object-cover opacity-60" />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-tr from-nexr-accent/30 via-nexr-accent-bright/15 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-r from-nexr-canvas/90 via-nexr-canvas/60 to-nexr-canvas/25"
      />

      <div data-hero-copy className="relative z-10 mx-auto w-full max-w-page px-inset py-20 md:py-28">
        <div className="max-w-[46rem]">
          <V2Label tone="dark">{eyebrow}</V2Label>
          <GradientHeading as="h1" text={headline} tone="dark" gradientWords={gradientWords} className="type-display mt-6 max-w-[16ch]" />
          <div aria-hidden="true" className="my-6 h-0.5 w-8 bg-nexr-accent-bright" />
          {lead ? <p className="type-h3 max-w-[36ch] text-nexr-text">{lead}</p> : null}
          {children}
        </div>
      </div>
    </section>
  );
}
