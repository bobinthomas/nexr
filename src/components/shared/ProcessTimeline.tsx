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

  useScrollMotion(ref, ({ gsap, desktop, pin }) => {
    if (!desktop || !ref.current) return;
    // Held by CSS when `pinned` and the window allows it; the scroll through the wrapper drives the timeline.
    const wrap = pinned && pin ? ref.current.closest("[data-pin-wrap]") : null;
    const tl = gsap.timeline({
      scrollTrigger: wrap
        ? { trigger: wrap, start: "top top", end: "bottom bottom", scrub: 0.6 }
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
      <div aria-hidden="true" className="relative hidden h-px bg-nexr-hairline lg:block">
        <div data-process-fill className="absolute inset-0 origin-left bg-nexr-accent-bright shadow-[0_0_12px_rgb(var(--nexr-accent-bright-rgb)/0.7)]" />
      </div>
      <ol className="grid gap-8 border-l border-nexr-hairline pl-6 lg:grid-cols-5 lg:gap-6 lg:border-l-0 lg:pl-0">
        {stages.map((s) => (
          <li key={s.title} data-process-stage className="relative lg:pt-10 pin:pt-6">
            <span aria-hidden="true" className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border border-nexr-accent-bright bg-nexr-canvas lg:-top-[5px] lg:left-0">
              <span data-process-glow className="absolute inset-[-1px] rounded-full bg-nexr-accent-bright shadow-[0_0_14px_rgb(var(--nexr-accent-bright-rgb)/0.9)]" />
            </span>
            <span className="type-eyebrow text-nexr-muted">{s.number}</span>
            {/* Body size between 1024 and 1280px so long single words ("INDUSTRIALISE") fit a fifth of the row. */}
            <h3 className="type-h3 mt-3 text-nexr-text lg:type-body lg:font-semibold xl:type-h3">{s.title}</h3>
            <p className="type-small mt-3 text-nexr-text-2">{s.body}</p>
          </li>
        ))}
      </ol>
      {closingLine ? (
        <p data-process-closing className="type-h2 mt-14 origin-left text-nexr-text md:mt-16 pin:mt-8 pin:type-h2-held">
          {closingLine}
        </p>
      ) : null}
    </div>
  );
}
