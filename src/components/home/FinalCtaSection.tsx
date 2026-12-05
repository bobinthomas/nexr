"use client";

import { useRef } from "react";
import { HOME } from "@/content/home";
import CTAButton from "@/components/ui/CTAButton";
import Words from "@/components/ui/Words";
import Aperture, { setApertureOpenness } from "@/components/visuals/Aperture";
import { useScrollMotion } from "@/lib/motion";

const END_OPENNESS = 0.08;

/** The hero's aperture returns and closes to a point of blue light. Reused on every inner page. */
export default function FinalCtaSection() {
  const ref = useRef<HTMLElement>(null);
  const s = HOME.finalCta;

  useScrollMotion(ref, ({ gsap }) => {
    const ap = ref.current?.querySelector("[data-aperture]");
    if (!ap) return;
    const iris = { o: 0.6 };
    setApertureOpenness(ap, iris.o);
    gsap.to(iris, {
      o: END_OPENNESS,
      ease: "none",
      onUpdate: () => setApertureOpenness(ap, iris.o),
      scrollTrigger: { trigger: ref.current, start: "top 85%", end: "center 55%", scrub: 0.6 },
    });
    return () => setApertureOpenness(ap, END_OPENNESS);
  });

  return (
    <section ref={ref} id="partner-cta" className="relative overflow-hidden border-t border-nexr-hairline py-28 lg:py-44">
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 w-[min(120vw,760px)] -translate-x-1/2 -translate-y-1/2 opacity-70">
        <Aperture openness={END_OPENNESS} idPrefix="cta" className="aspect-square w-full" />
        <div className="absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgb(var(--nexr-accent-bright-rgb)/0.55),transparent_70%)]" />
      </div>
      <div className="relative mx-auto flex max-w-page flex-col items-center px-inset text-center">
        <h2 className="type-h2 max-w-[22ch] text-nexr-text">
          <Words text={s.headline} />
        </h2>
        <p className="type-body-lg mt-8 max-w-[40rem] text-nexr-text-2">{s.body}</p>
        <div className="mt-12">
          <CTAButton href={s.cta.href}>{s.cta.label}</CTAButton>
        </div>
      </div>
    </section>
  );
}
