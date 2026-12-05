"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "@/lib/motion";

interface Props {
  target: number;
  suffix?: string;
  prefix?: string;
  /** Seconds. */
  duration?: number;
  className?: string;
}

const format = (n: number) => Math.max(0, Math.round(n)).toLocaleString("en-US");

/**
 * Renders the final value on the server (readable without JavaScript), then,
 * only for figures still below the fold, counts up from 0 once when they scroll into view.
 */
export default function AnimatedCounter({ target, suffix = "", prefix = "", duration = 1.8, className = "" }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const finalText = `${prefix}${format(target)}${suffix}`;

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return;
    gsap.registerPlugin(ScrollTrigger);

    const obj = { val: 0 };
    el.textContent = `${prefix}0${suffix}`;
    const st = ScrollTrigger.create({
      trigger: el,
      start: "top 90%",
      once: true,
      onEnter: () =>
        gsap.to(obj, {
          val: target,
          duration,
          ease: "power2.out",
          onUpdate: () => {
            el.textContent = `${prefix}${format(obj.val)}${suffix}`;
          },
          onComplete: () => {
            el.textContent = finalText;
          },
        }),
    });
    return () => {
      st.kill();
      gsap.killTweensOf(obj);
      el.textContent = finalText;
    };
  }, [target, suffix, prefix, duration, finalText]);

  return (
    <span className={className}>
      <span ref={ref} data-counter-display aria-hidden="true" className="tabular-nums">
        {finalText}
      </span>
      <span className="sr-only">{finalText}</span>
    </span>
  );
}
