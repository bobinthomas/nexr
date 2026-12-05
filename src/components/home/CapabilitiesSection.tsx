"use client";

import { useRef } from "react";
import { HOME } from "@/content/home";
import CTAButton from "@/components/ui/CTAButton";
import SectionHeading from "@/components/ui/SectionHeading";
import CornerTicks from "@/components/visuals/CornerTicks";
import { useScrollMotion } from "@/lib/motion";

export default function CapabilitiesSection() {
  const ref = useRef<HTMLElement>(null);
  const s = HOME.capabilities;

  useScrollMotion(ref, ({ gsap }) => {
    // Already on screen when animation starts: leave it, rather than hide it and play it again.
    const grid = ref.current?.querySelector("[data-capability-grid]");
    if (!grid || grid.getBoundingClientRect().top < window.innerHeight) return;
    gsap.from("[data-rail]", { scaleX: 0, duration: 1.2, scrollTrigger: { trigger: "[data-rail]", start: "top 85%" } });
    gsap.from("[data-capability]", {
      x: -56,
      opacity: 0,
      duration: 1,
      stagger: 0.12,
      scrollTrigger: { trigger: "[data-capability-grid]", start: "top 80%" },
    });
  });

  return (
    <section ref={ref} id="capabilities" className="relative border-t border-nexr-hairline py-24 lg:py-40">
      <div className="mx-auto max-w-page px-inset">
        <SectionHeading number={s.number} eyebrow={s.eyebrow} title={s.headline} intro={s.intro} />
        <div data-rail aria-hidden="true" className="mt-16 h-px origin-left bg-gradient-to-r from-nexr-accent-bright via-nexr-hairline to-nexr-hairline lg:mt-24" />
        <ol data-capability-grid className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {s.items.map((item) => (
            <li key={item.title} data-capability className="relative flex flex-col bg-nexr-panel p-6 lg:min-h-[320px] lg:p-8">
              <CornerTicks />
              <span className="type-eyebrow text-nexr-muted">{item.number}</span>
              <h3 className="type-h3 mt-10 text-nexr-text lg:mt-auto">{item.title}</h3>
              <p className="type-small mt-4 text-nexr-text-2">{item.body}</p>
            </li>
          ))}
        </ol>
        <div className="mt-12">
          <CTAButton variant="ghost" href={s.cta.href}>
            {s.cta.label}
          </CTAButton>
        </div>
      </div>
    </section>
  );
}
