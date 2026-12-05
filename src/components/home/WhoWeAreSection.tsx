"use client";

import { useRef } from "react";
import { HOME } from "@/content/home";
import { PARENTS } from "@/content/site";
import CTAButton from "@/components/ui/CTAButton";
import SectionHeading from "@/components/ui/SectionHeading";
import { useScrollMotion } from "@/lib/motion";

/** Two beams, one per parent, meet in one point. Exported for reuse on /about. */
export function JointBeams() {
  return (
    <div aria-hidden="true" className="relative">
      <div className="type-eyebrow flex justify-between text-nexr-text-2">
        <span>{PARENTS[0].name}</span>
        <span>{PARENTS[1].name}</span>
      </div>
      <div className="relative mt-4 h-6">
        <div className="absolute inset-x-0 top-1/2 h-px bg-nexr-hairline" />
        <div data-beam-left className="absolute left-0 top-1/2 h-px w-1/2 origin-left bg-gradient-to-r from-nexr-accent/10 to-nexr-accent-bright" />
        <div data-beam-right className="absolute right-0 top-1/2 h-px w-1/2 origin-right bg-gradient-to-l from-nexr-accent/10 to-nexr-accent-bright" />
        <span
          data-beam-node
          className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-nexr-accent-bright shadow-[0_0_24px_6px_rgb(var(--nexr-accent-bright-rgb)/0.55)]"
        />
      </div>
      <p className="type-eyebrow mt-4 text-center text-nexr-text">NEXR Optronics</p>
    </div>
  );
}

export function useJointBeams(ref: React.RefObject<HTMLElement | null>) {
  useScrollMotion(ref, ({ gsap }) => {
    const tl = gsap.timeline({ scrollTrigger: { trigger: "[data-beam-left]", start: "top 85%", end: "top 45%", scrub: 0.6 } });
    tl.from("[data-beam-left]", { scaleX: 0, ease: "none" }, 0)
      .from("[data-beam-right]", { scaleX: 0, ease: "none" }, 0)
      .from("[data-beam-node]", { opacity: 0, scale: 0.2, duration: 0.3 }, 0.75);
  });
}

export default function WhoWeAreSection() {
  const ref = useRef<HTMLElement>(null);
  const s = HOME.whoWeAre;
  useJointBeams(ref);

  return (
    <section ref={ref} id="who-we-are" className="relative border-t border-nexr-hairline py-24 lg:py-40">
      <div className="mx-auto max-w-page px-inset">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading number={s.number} eyebrow={s.eyebrow} title={s.headline} />
            <p className="type-h3 mt-8 max-w-[36rem] text-nexr-text-2">{s.subhead}</p>
          </div>
          <div className="flex flex-col gap-5 lg:col-span-5 lg:pt-16">
            {s.body.map((b) => (
              <p key={b} className="type-body-lg text-nexr-text-2">
                {b}
              </p>
            ))}
            <div className="mt-4">
              <CTAButton variant="ghost" href={s.cta.href}>
                {s.cta.label}
              </CTAButton>
            </div>
          </div>
        </div>
        <div className="mt-20 lg:mt-28">
          <JointBeams />
        </div>
      </div>
    </section>
  );
}
