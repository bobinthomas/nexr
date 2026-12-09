"use client";

import Link from "next/link";
import { useRef } from "react";
import { HOME_V2 } from "@/content/home-v2";
import { formatHeading } from "@/lib/format-heading";
import { useScrollMotion } from "@/lib/motion";
import GradientHeading from "./GradientHeading";

export default function V2CapabilitiesBento() {
  const rootRef = useRef<HTMLElement>(null);

  useScrollMotion(rootRef, ({ gsap, desktop }) => {
    const cards = rootRef.current?.querySelectorAll<HTMLElement>("[data-bento-card]");
    if (!cards?.length) return;

    if (desktop) {
      gsap.fromTo(
        cards,
        { y: 36, opacity: 0.25, rotateX: 8, transformPerspective: 1000 },
        {
          y: 0,
          opacity: 1,
          rotateX: 0,
          duration: 0.85,
          stagger: 0.1,
          ease: "expo.out",
          scrollTrigger: { trigger: rootRef.current, start: "top 75%", once: true },
        }
      );
      return;
    }

    cards.forEach((card) => {
      gsap.fromTo(
        card,
        { y: 28, opacity: 0.25, scale: 0.96 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.7,
          ease: "expo.out",
          scrollTrigger: { trigger: card, start: "top 88%", once: true },
        }
      );
    });
  });

  return (
    <section ref={rootRef} className="border-t border-nexr-hairline bg-nexr-slate-dark py-20 text-nexr-text lg:py-28">
      <div className="mx-auto max-w-page px-inset">
        <div className="max-w-[44rem]">
          <GradientHeading
            as="h2"
            text={HOME_V2.capabilities.headline}
            tone="dark"
            className="type-h1 max-w-[18ch]"
          />
          <p className="type-body-lg mt-4 max-w-[46ch] text-nexr-text-2">{HOME_V2.capabilities.intro}</p>
          <Link
            href={HOME_V2.capabilities.cta.href}
            className="type-small mt-6 inline-flex items-center gap-2 rounded-full bg-nexr-accent-bright px-6 py-3 font-semibold text-nexr-ink transition-transform duration-300 ease-nexr hover:-translate-y-0.5"
          >
            {HOME_V2.capabilities.cta.label} →
          </Link>
        </div>

        {/* Dark precision 3-discipline bento cards */}
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {HOME_V2.capabilities.items.map((item) => {
            return (
              <article
                key={item.number}
                data-bento-card
                className="flex flex-col justify-between overflow-hidden rounded-[16px] border border-nexr-hairline bg-nexr-slate-card p-8"
              >
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full border border-nexr-hairline bg-nexr-slate-dark px-3 py-1 font-mono text-[11px] font-medium text-nexr-text-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-nexr-accent-bright" aria-hidden="true" />
                    {item.number}
                  </span>
                  <h3 className="type-h3 mt-8 text-nexr-text">{formatHeading(item.title)}</h3>
                  <p className="type-body mt-3 max-w-[42ch] text-nexr-text-2">{item.body}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
