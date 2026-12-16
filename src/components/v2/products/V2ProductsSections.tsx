"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { PRODUCTS_V2 } from "@/content/pages/products";
import { useScrollMotion } from "@/lib/motion";
import GradientHeading from "../GradientHeading";
import V2PageHero, { V2Label as Label, riseAll } from "../V2PageHero";

export function V2ProductsHero() {
  const { hero, portfolio } = PRODUCTS_V2;
  return (
    <V2PageHero eyebrow={hero.eyebrow} headline={hero.headline} lead={hero.lead} gradientWords={3}>
      <div className="mt-8 flex flex-wrap items-center gap-2.5">
        {portfolio.items.map((item) => (
          <a
            key={item.slug}
            href={`#${item.slug}`}
            className="type-small inline-flex items-center gap-2 rounded-full border border-nexr-hairline bg-nexr-bg-2/70 px-4 py-2 font-mono text-nexr-text-2 transition-colors hover:border-nexr-accent-bright/60 hover:text-nexr-text"
          >
            <span className="text-nexr-accent-bright">{item.number}</span>
            <span>{item.title}</span>
          </a>
        ))}
      </div>
    </V2PageHero>
  );
}

const BENTO_SPANS = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-5", "lg:col-span-7"] as const;

export function V2ProductPortfolio() {
  const rootRef = useRef<HTMLElement>(null);
  const [activeSlug, setActiveSlug] = useState<string | null>(null);
  const { portfolio } = PRODUCTS_V2;

  useScrollMotion(rootRef, ({ gsap }) => riseAll(rootRef.current, gsap));

  return (
    <section ref={rootRef} id="portfolio" className="bg-white py-20 text-nexr-ink lg:py-28">
      <div className="mx-auto max-w-page px-inset">
        <div data-apple-rise className="flex flex-wrap items-end justify-between gap-4">
          <Label>{portfolio.eyebrow}</Label>
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-nexr-ink-2">
            Hover or tap a card to explore product families
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {portfolio.items.map((item, idx) => {
            const isActive = activeSlug === item.slug;
            const spanClass = BENTO_SPANS[idx % BENTO_SPANS.length];

            return (
              <article
                key={item.slug}
                id={item.slug}
                data-apple-rise
                tabIndex={0}
                onClick={() => setActiveSlug((prev) => (prev === item.slug ? null : item.slug))}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveSlug((prev) => (prev === item.slug ? null : item.slug));
                  }
                }}
                className={`group relative flex min-h-[380px] cursor-pointer scroll-mt-28 flex-col justify-end overflow-hidden rounded-[16px] border border-nexr-studio-border bg-nexr-slate-dark outline-none focus-visible:ring-2 focus-visible:ring-nexr-accent-bright lg:min-h-[420px] ${spanClass}`}
              >
                {/* Background image with duotone treatment + zoom on hover */}
                <div className="nexr-duotone-blue absolute inset-0 overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes={spanClass.includes("col-span-7") ? "(min-width: 1024px) 56vw, 100vw" : "(min-width: 1024px) 40vw, 100vw"}
                    className={`object-cover transition-transform duration-700 ease-nexr group-hover:scale-105 ${
                      isActive ? "scale-105" : ""
                    }`}
                  />
                </div>

                {/* Resting gradient scrim */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-nexr-slate-dark via-nexr-slate-dark/35 to-transparent" />

                {/* Resting state header (fades out on hover/active) */}
                <div
                  className={`relative z-10 flex h-full flex-col justify-between p-7 transition-opacity duration-300 ease-nexr group-hover:opacity-0 group-focus-within:opacity-0 lg:p-8 ${
                    isActive ? "opacity-0" : "opacity-100"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded-full border border-nexr-accent-ice/25 bg-nexr-slate-dark/70 px-3 py-1 font-mono text-xs font-semibold tracking-widest text-nexr-accent-ice backdrop-blur-sm">
                      {item.number}
                    </span>
                    <span className="rounded-full border border-nexr-accent-ice/25 bg-nexr-slate-dark/70 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-nexr-text-2 backdrop-blur-sm">
                      {item.families.length} Families ↗
                    </span>
                  </div>

                  <div>
                    <h2 className="type-h2 text-nexr-text">{item.title}</h2>
                  </div>
                </div>

                {/* Hover / Tap reveal panel */}
                <div
                  className={`absolute inset-0 z-20 flex flex-col justify-between bg-nexr-slate-dark/92 p-7 backdrop-blur-md transition-all duration-300 ease-nexr group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100 lg:p-8 ${
                    isActive ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs font-semibold tracking-widest text-nexr-accent-bright">
                        {item.number}
                      </span>
                      <span className="h-px flex-1 bg-nexr-hairline" />
                    </div>
                    <h2 className="type-h2 mt-3 text-nexr-text">{item.title}</h2>
                    <p className="type-body mt-2.5 text-nexr-text-2">{item.body}</p>
                  </div>

                  <div className="mt-5 border-t border-nexr-hairline pt-4">
                    <p className="font-mono text-xs uppercase tracking-[0.14em] text-nexr-accent-bright">
                      {portfolio.familiesLabel}
                    </p>
                    <ul className="mt-3 grid gap-x-4 gap-y-2 sm:grid-cols-2">
                      {item.families.map((family) => (
                        <li key={family} className="type-small flex items-start gap-2 text-nexr-text">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-nexr-accent-bright" />
                          <span>{family}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function V2ManufacturingScope() {
  const rootRef = useRef<HTMLElement>(null);
  const { scope } = PRODUCTS_V2;

  useScrollMotion(rootRef, ({ gsap }) => riseAll(rootRef.current, gsap));

  return (
    <section
      ref={rootRef}
      id="manufacturing-scope"
      className="border-t border-nexr-hairline bg-nexr-slate-dark py-20 text-nexr-text lg:py-28"
    >
      <div className="mx-auto max-w-page px-inset">
        <div data-apple-rise className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Label tone="dark">{scope.eyebrow}</Label>
            <GradientHeading as="h2" text={scope.headline} tone="dark" gradientWords={3} className="type-h1 mt-4" />
          </div>
          <p className="type-body-lg text-nexr-text-2 lg:col-span-5">{scope.intro}</p>
        </div>

        <ol className="mt-12 grid gap-6 lg:grid-cols-3">
          {scope.items.map((item) => (
            <li
              key={item.number}
              data-apple-rise
              className="flex flex-col justify-between rounded-[14px] border border-nexr-hairline bg-nexr-bg-2/60 p-7"
            >
              <div>
                <span className="font-mono text-sm font-semibold text-nexr-accent-bright">{item.number}</span>
                <h3 className="type-h3 mt-4 text-nexr-text">{item.title}</h3>
                <p className="type-body mt-3 text-nexr-text-2">{item.body}</p>
              </div>
              <div className="mt-8 h-px w-full bg-nexr-accent-bright/25" />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function V2ProductsClosing() {
  const rootRef = useRef<HTMLElement>(null);
  const { cta } = PRODUCTS_V2;

  useScrollMotion(rootRef, ({ gsap }) => riseAll(rootRef.current, gsap));

  return (
    <section
      ref={rootRef}
      className="border-t border-nexr-accent-ice/20 bg-gradient-to-br from-nexr-accent to-nexr-grad-end py-20 text-nexr-text lg:py-28"
    >
      <div data-apple-rise className="mx-auto max-w-page px-inset text-center">
        <GradientHeading
          as="h2"
          text={cta.headline}
          tone="dark"
          gradientWords={2}
          className="type-h1 mx-auto max-w-[20ch]"
        />
        <p className="type-body-lg mx-auto mt-5 max-w-[54ch] text-nexr-text-2">{cta.body}</p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            href={cta.primaryCta.href}
            className="type-small inline-flex items-center gap-2 rounded-full bg-nexr-accent-bright px-6 py-3 font-semibold text-nexr-ink transition-transform duration-300 ease-nexr hover:-translate-y-0.5"
          >
            {cta.primaryCta.label} →
          </Link>
          <Link
            href={cta.secondaryCta.href}
            className="type-small inline-flex items-center gap-2 rounded-full border border-nexr-accent-ice/50 bg-transparent px-6 py-3 font-medium text-nexr-text transition-colors hover:bg-nexr-accent-ice/15"
          >
            {cta.secondaryCta.label} →
          </Link>
        </div>
      </div>
    </section>
  );
}
