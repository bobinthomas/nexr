"use client";

import { useRef } from "react";
import { HOME } from "@/content/home";
import CTAButton from "@/components/ui/CTAButton";
import SectionHeading from "@/components/ui/SectionHeading";
import Beam from "@/components/visuals/Beam";
import { useScrollMotion } from "@/lib/motion";

/** One beam passing through the four stages, lighting each as it passes. Exported for /technology-ecosystem. */
export function EcosystemBeam({ stages }: { stages: readonly { title: string; body: string; detail?: string }[] }) {
  const ref = useRef<HTMLDivElement>(null);

  useScrollMotion(ref, ({ gsap }) => {
    const stops = gsap.utils.toArray<HTMLElement>("[data-beam-stop]");
    const labels = gsap.utils.toArray<HTMLElement>("[data-eco-stage]");
    const light = (p: number) => {
      const n = Math.floor(p * (stops.length - 1) + 0.02) + 1;
      stops.forEach((s, i) => (s.dataset.lit = i < n ? "true" : "false"));
      labels.forEach((l, i) => (l.dataset.lit = i < n ? "true" : "false"));
    };
    light(0);
    gsap.fromTo(
      "[data-beam-fill]",
      { scaleX: 0 },
      {
        scaleX: 1,
        ease: "none",
        scrollTrigger: { trigger: ref.current, start: "top 75%", end: "bottom 45%", scrub: 0.6, onUpdate: (st) => light(st.progress) },
      }
    );
    return () => light(1);
  });

  return (
    <div ref={ref}>
      <Beam points={stages.length} className="hidden md:block" />
      <ol className="mt-8 grid gap-8 md:grid-cols-4 md:gap-6">
        {stages.map((st, i) => (
          <li
            key={st.title}
            data-eco-stage
            data-lit="true"
            className="group/stage border-l border-nexr-hairline pl-5 md:border-l-0 md:pl-0"
          >
            {/* Lit state shows on this marker only; the text stays fully readable. */}
            <span aria-hidden="true" className="mb-4 block h-px w-10 bg-nexr-hairline transition-colors duration-500 group-data-[lit=true]/stage:bg-nexr-accent-bright" />
            <span className="type-eyebrow text-nexr-muted">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="type-h3 mt-3 text-nexr-text">{st.title}</h3>
            <p className="type-small mt-3 text-nexr-text-2">{st.body}</p>
            {st.detail ? <p className="type-small mt-3 text-nexr-muted">{st.detail}</p> : null}
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function EcosystemSection() {
  const s = HOME.ecosystem;
  return (
    <section id="ecosystem" className="relative border-t border-nexr-hairline py-24 lg:py-40">
      <div className="mx-auto max-w-page px-inset">
        <div className="grid gap-10 lg:grid-cols-12">
          <SectionHeading className="lg:col-span-7" number={s.number} eyebrow={s.eyebrow} title={s.headline} />
          <div className="flex flex-col gap-4 lg:col-span-5 lg:pt-14">
            <p className="type-body-lg text-nexr-text">{s.intro}</p>
            <p className="type-body text-nexr-text-2">{s.body}</p>
          </div>
        </div>
        <div className="mt-16 lg:mt-24">
          <EcosystemBeam stages={s.stages} />
        </div>
        <div className="mt-12">
          <CTAButton variant="ghost" href={s.cta.href}>
            {s.cta.label}
          </CTAButton>
        </div>
      </div>
    </section>
  );
}
