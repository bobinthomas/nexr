"use client";

import { useRef } from "react";
import { HOME } from "@/content/home";
import CTAButton from "@/components/ui/CTAButton";
import Aperture, { setApertureOpenness } from "@/components/visuals/Aperture";
import MeasureGrid from "@/components/visuals/MeasureGrid";
import Words from "@/components/ui/Words";
import { useScrollMotion } from "@/lib/motion";

const START_OPENNESS = 0.45;

export default function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const { hero } = HOME;

  useScrollMotion(ref, ({ gsap, pin }) => {
    const aperture = ref.current?.querySelector("[data-aperture]");
    const wrap = ref.current?.closest("[data-pin-wrap]");
    if (!aperture || !wrap) return;
    const iris = { o: START_OPENNESS };
    const apply = () => setApertureOpenness(aperture, iris.o);

    if (!pin) {
      gsap.to(iris, { o: 1, duration: 1.8, delay: 0.2, onUpdate: apply });
      return () => setApertureOpenness(aperture, START_OPENNESS);
    }

    // Held by CSS (sticky stage inside a taller wrapper); the scroll through the wrapper drives the timeline.
    const tl = gsap.timeline({ scrollTrigger: { trigger: wrap, start: "top top", end: "bottom bottom", scrub: 0.6 } });
    tl.to(iris, { o: 1, ease: "none", duration: 1, onUpdate: apply }, 0)
      .fromTo("[data-aperture-wrap]", { scale: 0.92 }, { scale: 1.08, ease: "none", duration: 1 }, 0)
      .fromTo("[data-aperture-glow]", { opacity: 0.5 }, { opacity: 1, ease: "none", duration: 1 }, 0)
      .to("[data-hero-copy]", { y: -48, ease: "none", duration: 1 }, 0)
      .to("[data-scroll-cue]", { opacity: 0, duration: 0.2 }, 0);
  });

  return (
    <div data-pin-wrap style={{ "--pin-length": "100svh" } as React.CSSProperties}>
    <section ref={ref} id="hero" data-pin-stage className="relative flex min-h-[100svh] items-center overflow-hidden">
      <MeasureGrid />
      <div
        data-aperture-wrap
        className="pointer-events-none absolute left-1/2 top-1/2 w-[min(140vw,620px)] -translate-x-1/2 -translate-y-1/2 opacity-60 md:left-auto md:right-[-6vw] md:w-[min(64vw,920px)] md:translate-x-0 md:opacity-100"
      >
        <Aperture openness={START_OPENNESS} idPrefix="hero" className="aspect-square w-full" />
      </div>

      <div data-hero-copy className="relative mx-auto w-full max-w-page px-inset pb-16 pt-28 pin:pb-6 pin:pt-[72px]">
        <h1 className="type-display max-w-[14ch] text-nexr-text">
          <Words text={hero.headline} />
        </h1>
        <p className="type-h3 mt-8 max-w-[34rem] text-nexr-text">
          {hero.subline}
        </p>
        <div className="mt-6 flex max-w-[34rem] flex-col gap-3">
          {hero.body.map((b) => (
            <p key={b} className="type-body text-nexr-text-2">
              {b}
            </p>
          ))}
        </div>
        <div className="mt-10">
          <CTAButton href={hero.cta.href}>{hero.cta.label}</CTAButton>
        </div>
      </div>

      <div data-scroll-cue aria-hidden="true" className="type-eyebrow absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 text-nexr-muted md:flex">
        Scroll
        <span className="h-10 w-px bg-gradient-to-b from-nexr-muted to-transparent" />
      </div>
    </section>
    </div>
  );
}
