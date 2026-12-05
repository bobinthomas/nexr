"use client";

import Image from "next/image";
import { useRef } from "react";
import { useScrollMotion } from "@/lib/motion";

type Props = { src: string; alt: string; width: number; height: number; sizes: string; className?: string };

/** Image that drifts slightly against the scroll (desktop, motion allowed). The frame keeps its aspect ratio. */
export default function ParallaxImage({ src, alt, width, height, sizes, className = "" }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  useScrollMotion(ref, ({ gsap, desktop }) => {
    if (!desktop) return;
    gsap.fromTo("[data-parallax]", { yPercent: -6 }, { yPercent: 6, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true } });
  });
  return (
    <div ref={ref} className={`relative overflow-hidden bg-nexr-panel ${className}`}>
      <div data-parallax className="absolute inset-[-8%_0]">
        <Image src={src} alt={alt} width={width} height={height} sizes={sizes} className="h-full w-full object-cover" />
      </div>
    </div>
  );
}
