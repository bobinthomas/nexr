"use client";

import Link from "next/link";
import { useRef } from "react";
import { SERVICES_V2 } from "@/content/pages/services";
import { useScrollMotion } from "@/lib/motion";
import GradientHeading from "../GradientHeading";
import V2PageHero, { V2Label as Label, riseAll } from "../V2PageHero";

export function V2ServicesHero() {
  const { hero } = SERVICES_V2;
  return <V2PageHero eyebrow={hero.eyebrow} headline={hero.headline} lead={hero.lead} gradientWords={2} />;
}

export function V2ServicesEngagement() {
  const rootRef = useRef<HTMLElement>(null);
  const { engagement } = SERVICES_V2;

  useScrollMotion(rootRef, ({ gsap }) => riseAll(rootRef.current, gsap));

  return (
    <section ref={rootRef} id="engagement-models" className="bg-white py-20 text-nexr-ink lg:py-28">
      <div className="mx-auto max-w-page px-inset">
        <div data-apple-rise className="max-w-[44rem]">
          <Label>{engagement.eyebrow}</Label>
          <GradientHeading as="h2" text={engagement.headline} gradientWords={2} className="type-h1 mt-4" />
        </div>

        <ol className="mt-12 grid gap-6 lg:grid-cols-3">
          {engagement.items.map((item, idx) => {
            const isFeatured = idx === 1;
            return (
              <li
                key={item.code}
                data-apple-rise
                className={`flex flex-col justify-between rounded-[16px] border p-8 ${
                  isFeatured
                    ? "border-nexr-accent-ice/30 bg-gradient-to-br from-nexr-accent to-nexr-grad-end text-nexr-text"
                    : "border-nexr-studio-border bg-nexr-studio-light text-nexr-ink"
                }`}
              >
                <div>
                  <span
                    className={`inline-block rounded-full border px-3 py-1 font-mono text-xs font-semibold tracking-[0.12em] ${
                      isFeatured
                        ? "border-nexr-accent-ice/35 text-nexr-accent-ice"
                        : "border-nexr-studio-border text-nexr-accent-ink"
                    }`}
                  >
                    {item.code}
                  </span>
                  <h3 className={`type-h3 mt-5 ${isFeatured ? "text-nexr-text" : "text-nexr-ink"}`}>
                    {item.title}
                  </h3>
                  <p className={`type-body mt-3 ${isFeatured ? "text-nexr-text-2" : "text-nexr-ink-2"}`}>
                    {item.body}
                  </p>
                </div>
                <div
                  className={`mt-8 h-px w-full ${
                    isFeatured ? "bg-nexr-accent-ice/30" : "bg-nexr-studio-border"
                  }`}
                />
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

export function V2ServicesStages() {
  const rootRef = useRef<HTMLElement>(null);
  const { stages } = SERVICES_V2;

  useScrollMotion(rootRef, ({ gsap }) => riseAll(rootRef.current, gsap));

  return (
    <section
      ref={rootRef}
      id="services-stages"
      className="border-t border-nexr-hairline bg-nexr-slate-dark py-20 text-nexr-text lg:py-28"
    >
      <div className="mx-auto max-w-page px-inset">
        <div data-apple-rise className="max-w-[44rem]">
          <Label tone="dark">{stages.eyebrow}</Label>
          <GradientHeading as="h2" text={stages.headline} tone="dark" gradientWords={2} className="type-h1 mt-4" />
        </div>

        <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-6">
          {stages.items.map((item, idx) => {
            const spanClass = idx < 2 ? "lg:col-span-3" : "lg:col-span-2";
            return (
              <li
                key={item.code}
                data-apple-rise
                className={`flex flex-col justify-between rounded-[14px] border border-nexr-hairline bg-nexr-bg-2/70 p-7 ${spanClass}`}
              >
                <span className="font-mono text-xs font-semibold tracking-[0.12em] text-nexr-accent-bright">
                  {item.code}
                </span>
                <p className="type-body-lg mt-5 text-nexr-text">{item.body}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

export function V2ServicesQuality() {
  const rootRef = useRef<HTMLElement>(null);
  const { quality } = SERVICES_V2;

  useScrollMotion(rootRef, ({ gsap }) => riseAll(rootRef.current, gsap));

  return (
    <section
      ref={rootRef}
      id="quality-execution"
      className="border-t border-nexr-studio-border bg-nexr-studio-light py-20 text-nexr-ink lg:py-28"
    >
      <div className="mx-auto max-w-page px-inset">
        <div data-apple-rise className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Label>{quality.eyebrow}</Label>
            <GradientHeading as="h2" text={quality.headline} gradientWords={2} className="type-h1 mt-4" />
          </div>
          <p className="type-body-lg text-nexr-ink-2 lg:col-span-5">{quality.intro}</p>
        </div>

        <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {quality.steps.map((step) => (
            <li
              key={step.code}
              data-apple-rise
              className="flex flex-col justify-between rounded-[14px] border border-nexr-studio-border bg-white p-6"
            >
              <span className="font-mono text-xs font-semibold tracking-[0.12em] text-nexr-accent-ink">
                {step.code}
              </span>
              <p className="type-small mt-5 text-nexr-ink-2">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function V2ServicesClosing() {
  const rootRef = useRef<HTMLElement>(null);
  const { closing } = SERVICES_V2;

  useScrollMotion(rootRef, ({ gsap }) => riseAll(rootRef.current, gsap));

  return (
    <section
      ref={rootRef}
      className="border-t border-nexr-accent-ice/20 bg-gradient-to-br from-nexr-accent to-nexr-grad-end py-20 text-nexr-text lg:py-28"
    >
      <div data-apple-rise className="mx-auto max-w-page px-inset text-center">
        <GradientHeading
          as="h2"
          text={closing.headline}
          tone="dark"
          gradientWords={2}
          className="type-h1 mx-auto max-w-[20ch]"
        />
        <p className="type-body-lg mx-auto mt-5 max-w-[54ch] text-nexr-text-2">{closing.body}</p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            href={closing.primaryCta.href}
            className="type-small inline-flex items-center gap-2 rounded-full bg-nexr-accent-bright px-6 py-3 font-semibold text-nexr-ink transition-transform duration-300 ease-nexr hover:-translate-y-0.5"
          >
            {closing.primaryCta.label} →
          </Link>
          <Link
            href={closing.secondaryCta.href}
            className="type-small inline-flex items-center gap-2 rounded-full border border-nexr-accent-ice/50 bg-transparent px-6 py-3 font-medium text-nexr-text transition-colors hover:bg-nexr-accent-ice/15"
          >
            {closing.secondaryCta.label} →
          </Link>
        </div>
      </div>
    </section>
  );
}
