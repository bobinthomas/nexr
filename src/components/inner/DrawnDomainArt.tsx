"use client";

import { useRef } from "react";
import type { DomainSlug } from "@/content/types";
import DomainArt from "@/components/visuals/DomainArt";
import { useScrollMotion } from "@/lib/motion";

/** Domain drawing whose lines draw themselves in when it scrolls into view (desktop, motion allowed). */
export default function DrawnDomainArt({ slug, className = "" }: { slug: DomainSlug; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useScrollMotion(ref, ({ gsap, desktop }) => {
    // Phones skip it; drawings already on screen when animation starts are left as they are.
    if (!desktop || !ref.current || ref.current.getBoundingClientRect().top < window.innerHeight) return;
    gsap.fromTo(
      "[data-draw]",
      { strokeDasharray: 1, strokeDashoffset: 1 },
      { strokeDashoffset: 0, duration: 1.6, stagger: 0.05, ease: "power2.out", scrollTrigger: { trigger: ref.current, start: "top 80%" } }
    );
  });
  return (
    <div ref={ref} className={className}>
      <DomainArt slug={slug} className="h-full w-full" />
    </div>
  );
}
