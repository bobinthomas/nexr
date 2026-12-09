"use client";

import Link from "next/link";
import { useRef } from "react";
import { HOME_V2 } from "@/content/home-v2";
import { formatHeading } from "@/lib/format-heading";
import { useScrollMotion } from "@/lib/motion";
import GradientHeading from "./GradientHeading";

export default function V2ProductDomainsDeck() {
  const rootRef = useRef<HTMLElement>(null);
  const s = HOME_V2.requirements;

  useScrollMotion(rootRef, ({ gsap, desktop }) => {
    if (!rootRef.current) return;
    const cards = rootRef.current.querySelectorAll<HTMLElement>("[data-req-card]");
    if (!cards.length) return;

    if (desktop) {
      gsap.fromTo(
        cards,
        { y: 28, opacity: 0.25, rotateX: 6, transformPerspective: 1000 },
        {
          y: 0,
          opacity: 1,
          rotateX: 0,
          duration: 0.75,
          stagger: 0.1,
          ease: "expo.out",
          scrollTrigger: { trigger: rootRef.current, start: "top 78%", once: true },
        }
      );
      return;
    }

    cards.forEach((card) => {
      gsap.fromTo(
        card,
        { y: 24, opacity: 0.25, scale: 0.97 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.65,
          ease: "expo.out",
          scrollTrigger: { trigger: card, start: "top 88%", once: true },
        }
      );
    });
  });

  return (
    <section ref={rootRef} className="border-t border-nexr-hairline bg-nexr-slate-dark py-20 text-nexr-text lg:py-28">
      <div className="mx-auto max-w-page px-inset">
        <div className="max-w-[46rem]">
          <GradientHeading
            as="h2"
            text={s.headline}
            tone="dark"
            className="type-h1"
          />
          <p className="type-body-lg mt-4 text-nexr-text-2">{s.intro}</p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {s.items.map((item) => (
            <article
              key={item.number}
              data-req-card
              className="flex flex-col justify-between rounded-[14px] border border-nexr-hairline bg-nexr-slate-card p-7"
            >
              <div>
                <span className="font-mono text-[12px] font-medium text-nexr-muted">
                  {item.number}
                </span>
                <h3 className="type-h3 mt-4 text-nexr-text">{item.title}</h3>
                <p className="type-h3 mt-4 font-semibold tracking-[0.02em] text-nexr-accent-bright">
                  {item.keyword}
                </p>
                <p className="type-body mt-3 text-nexr-text-2">{item.body}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-6 border-t border-nexr-hairline pt-10">
          <h3 className="type-h2 text-nexr-text">{formatHeading(s.closingHeadline)}</h3>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href={s.primaryCta.href}
              className="type-small inline-flex items-center gap-2 rounded-full bg-nexr-accent-bright px-6 py-3 font-semibold text-nexr-ink transition-transform duration-300 ease-nexr hover:-translate-y-0.5"
            >
              {s.primaryCta.label} →
            </Link>
            <Link
              href={s.secondaryCta.href}
              className="type-small inline-flex items-center gap-2 rounded-full border border-nexr-accent-bright/60 bg-transparent px-6 py-3 font-medium text-nexr-accent-bright transition-colors hover:bg-nexr-accent-bright/10"
            >
              {s.secondaryCta.label}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
