"use client";

import { useRef } from "react";
import type { Item } from "@/content/types";
import { useScrollMotion } from "@/lib/motion";

type Props = { stages: readonly Item[]; pinned?: boolean; closingLine?: string };

/**
 * Five-stage process line. Server output shows the finished state. With motion
 * on desktop the line fills as you scroll and stages light up in turn; when
 * `pinned`, the surrounding section holds in place while it plays.
 */
export default function ProcessTimeline({ stages, pinned = false, closingLine }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useScrollMotion(ref, ({ gsap, desktop }) => {
    if (!desktop || !ref.current) return;
    const section = ref.current.closest("section") ?? ref.current;
    const tl = gsap.timeline({
      scrollTrigger: pinned
        ? { trigger: section, start: "top top", end: "+=100%", pin: true, scrub: 0.6 }
        : { trigger: ref.current, start: "top 80%", end: "bottom 50%", scrub: 0.6 },
    });
    tl.fromTo("[data-process-fill]", { scaleX: 0 }, { scaleX: 1, ease: "none", duration: 1 }, 0);
    // Stages light up through their marker only; the text stays fully readable.
    gsap.utils.toArray<HTMLElement>("[data-process-glow]").forEach((el, i, all) => {
      tl.fromTo(el, { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.12 }, (i / Math.max(1, all.length - 1)) * 0.85);
    });
    if (closingLine) tl.fromTo("[data-process-closing]", { opacity: 0, scale: 1.15 }, { opacity: 1, scale: 1, duration: 0.2 }, 0.9);
  }, [pinned, closingLine]);

  return (
    <div ref={ref}>
      <div aria-hidden="true" className="relative hidden h-px bg-nexr-hairline md:block">
        <div data-process-fill className="absolute inset-0 origin-left bg-nexr-accent-bright shadow-[0_0_12px_rgba(76,141,255,0.7)]" />
      </div>
      <ol className="grid gap-8 border-l border-nexr-hairline pl-6 md:grid-cols-5 md:gap-6 md:border-l-0 md:pl-0">
        {stages.map((s) => (
          <li key={s.title} data-process-stage className="relative md:pt-10">
            <span aria-hidden="true" className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border border-nexr-accent-bright bg-nexr-canvas md:-top-[5px] md:left-0">
              <span data-process-glow className="absolute inset-[-1px] rounded-full bg-nexr-accent-bright shadow-[0_0_14px_rgba(76,141,255,0.9)]" />
            </span>
            <span className="type-eyebrow text-nexr-muted">{s.number}</span>
            <h3 className="type-h3 mt-3 text-nexr-text">{s.title}</h3>
            <p className="type-small mt-3 text-nexr-text-2">{s.body}</p>
          </li>
        ))}
      </ol>
      {closingLine ? (
        <p data-process-closing className="type-h2 mt-14 origin-left text-nexr-text md:mt-16">
          {closingLine}
        </p>
      ) : null}
    </div>
  );
}
