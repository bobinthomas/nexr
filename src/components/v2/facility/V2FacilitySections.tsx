"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { FACILITY_V2 } from "@/content/pages/facility";
import { useScrollMotion } from "@/lib/motion";
import GradientHeading from "../GradientHeading";
import V2PageHero, { V2Label as Label, riseAll } from "../V2PageHero";

export function V2FacilityHero() {
  const { hero } = FACILITY_V2;
  return (
    <V2PageHero eyebrow={hero.eyebrow} headline={hero.headline} lead={hero.lead} gradientWords={3}>
      <div className="mt-8 flex flex-wrap items-center gap-3">
        <Link
          href={hero.primaryCta.href}
          className="type-small inline-flex items-center gap-2 rounded-full bg-nexr-accent-bright px-6 py-3 font-semibold text-nexr-ink transition-transform duration-300 ease-nexr hover:-translate-y-0.5"
        >
          {hero.primaryCta.label} →
        </Link>
        <Link
          href={hero.secondaryCta.href}
          className="type-small inline-flex items-center gap-2 rounded-full border border-nexr-accent-bright/60 bg-transparent px-6 py-3 font-medium text-nexr-accent-bright transition-colors hover:bg-nexr-accent-bright/10"
        >
          {hero.secondaryCta.label}
        </Link>
      </div>
    </V2PageHero>
  );
}

export function V2FacilityOverview() {
  const rootRef = useRef<HTMLElement>(null);
  const { overview } = FACILITY_V2;

  useScrollMotion(rootRef, ({ gsap }) => riseAll(rootRef.current, gsap));

  return (
    <section ref={rootRef} className="border-t border-nexr-hairline bg-nexr-slate-dark py-16 text-nexr-text lg:py-24">
      <div className="mx-auto grid max-w-page items-center gap-10 px-inset lg:grid-cols-12">
        <div data-apple-rise className="lg:col-span-5">
          <Label tone="dark">{overview.eyebrow}</Label>
          <GradientHeading as="h2" text={overview.headline} tone="dark" gradientWords={2} className="type-h1 mt-4" />
        </div>
        <p data-apple-rise className="type-body-lg text-nexr-text-2 lg:col-span-7">
          {overview.body}
        </p>
      </div>
    </section>
  );
}

export function V2FacilityInfrastructure() {
  const rootRef = useRef<HTMLElement>(null);
  const { infrastructure } = FACILITY_V2;

  useScrollMotion(rootRef, ({ gsap }) => riseAll(rootRef.current, gsap));

  return (
    <section ref={rootRef} id="infrastructure" className="bg-white py-20 text-nexr-ink lg:py-28">
      <div className="mx-auto max-w-page px-inset">
        <div data-apple-rise className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Label>{infrastructure.eyebrow}</Label>
            <GradientHeading as="h2" text={infrastructure.headline} gradientWords={2} className="type-h1 mt-4" />
          </div>
          <Link
            href={infrastructure.cta.href}
            className="type-small inline-flex items-center gap-2 rounded-full bg-nexr-accent-bright px-6 py-3 font-semibold text-nexr-ink transition-transform duration-300 ease-nexr hover:-translate-y-0.5"
          >
            {infrastructure.cta.label} →
          </Link>
        </div>

        <ul className="mt-12 grid gap-6 sm:grid-cols-2">
          {infrastructure.items.map((item) => (
            <li
              key={item.title}
              data-apple-rise
              className="overflow-hidden rounded-[14px] border border-nexr-studio-border bg-nexr-studio-light"
            >
              <div className="nexr-duotone-blue relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(min-width: 640px) 48vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <p className="font-mono text-sm font-semibold text-nexr-accent-ink">{item.metric}</p>
                <h3 className="type-h3 mt-2 text-nexr-ink">{item.title}</h3>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function V2FacilityCapabilities() {
  const rootRef = useRef<HTMLElement>(null);
  const { capabilities } = FACILITY_V2;

  useScrollMotion(rootRef, ({ gsap }) => riseAll(rootRef.current, gsap));

  return (
    <section ref={rootRef} id="capabilities" className="border-t border-nexr-hairline bg-nexr-slate-dark py-20 text-nexr-text lg:py-28">
      <div className="mx-auto max-w-page px-inset">
        <div data-apple-rise className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Label tone="dark">{capabilities.eyebrow}</Label>
            <GradientHeading as="h2" text={capabilities.headline} tone="dark" gradientWords={2} className="type-h1 mt-4" />
          </div>
          <Link
            href={capabilities.cta.href}
            className="type-small inline-flex items-center gap-2 rounded-full bg-nexr-accent-bright px-6 py-3 font-semibold text-nexr-ink transition-transform duration-300 ease-nexr hover:-translate-y-0.5"
          >
            {capabilities.cta.label} →
          </Link>
        </div>

        <ol className="mt-12 grid gap-6 lg:grid-cols-3">
          {capabilities.items.map((item) => (
            <li
              key={item.number}
              data-apple-rise
              className="rounded-[14px] border border-nexr-hairline bg-nexr-slate-card p-8"
            >
              <span className="font-mono text-xs text-nexr-accent-bright">{item.number}</span>
              <h3 className="type-h3 mt-4 text-nexr-text">{item.title}</h3>
              <p className="type-body mt-3 text-nexr-text-2">{item.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function V2FacilityValidationAndBuiltToPrint() {
  const rootRef = useRef<HTMLElement>(null);
  const { testing, builtToPrint } = FACILITY_V2;

  useScrollMotion(rootRef, ({ gsap }) => riseAll(rootRef.current, gsap));

  return (
    <section ref={rootRef} className="border-t border-nexr-studio-border bg-nexr-studio-light py-20 text-nexr-ink lg:py-28">
      <div className="mx-auto max-w-page space-y-16 px-inset">
        {/* 05. Testing & Validation */}
        <div data-apple-rise className="grid items-center gap-10 rounded-[16px] border border-nexr-studio-border bg-white p-8 lg:grid-cols-12 lg:p-12">
          <div className="lg:col-span-6">
            <Label>{testing.eyebrow}</Label>
            <GradientHeading as="h2" text={testing.headline} gradientWords={3} className="type-h1 mt-4" />
            <p className="type-body-lg mt-5 text-nexr-ink-2">{testing.body}</p>
          </div>
          <div className="lg:col-span-6">
            <div className="nexr-duotone-blue relative aspect-[16/10] w-full overflow-hidden rounded-[12px]">
              <Image
                src={testing.image}
                alt={testing.headline}
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        {/* 06. Built to Print */}
        <div data-apple-rise className="grid items-center gap-8 border-t border-nexr-studio-border pt-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Label>{builtToPrint.eyebrow}</Label>
            <GradientHeading as="h2" text={builtToPrint.headline} gradientWords={3} className="type-h1 mt-4" />
          </div>
          <p className="type-body-lg text-nexr-ink-2 lg:col-span-6">{builtToPrint.body}</p>
        </div>
      </div>
    </section>
  );
}

export function V2FacilityClosing() {
  const rootRef = useRef<HTMLElement>(null);
  const { closing } = FACILITY_V2;

  useScrollMotion(rootRef, ({ gsap }) => riseAll(rootRef.current, gsap));

  return (
    <section
      ref={rootRef}
      className="border-t border-nexr-studio-border bg-gradient-to-b from-nexr-studio-silver-bottom to-nexr-studio-silver-top py-24 text-nexr-ink lg:py-32"
    >
      <div className="mx-auto max-w-page px-inset">
        <div data-apple-rise className="mx-auto max-w-[46rem] text-center">
          <Label>{closing.eyebrow}</Label>
          <GradientHeading as="h2" text={closing.headline} gradientWords={3} className="type-h1 mt-4" />
          <p className="type-body-lg mt-5 text-nexr-ink-2">{closing.body}</p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {closing.audiences.map((aud) => (
            <Link
              key={aud.label}
              href={aud.href}
              data-apple-rise
              className="group flex items-center justify-between gap-4 rounded-[14px] border border-nexr-studio-border bg-white p-7 transition-colors hover:border-nexr-accent-bright"
            >
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.08em] text-nexr-ink-2">{aud.label}</p>
                <p className="type-h3 mt-2 text-nexr-ink">{aud.action}</p>
              </div>
              <span className="font-mono text-lg text-nexr-accent-ink transition-transform group-hover:translate-x-1">→</span>
            </Link>
          ))}
        </div>

        <div data-apple-rise className="mt-10 flex justify-center">
          <Link
            href={closing.cta.href}
            className="type-small inline-flex items-center gap-2 rounded-full bg-nexr-accent-bright px-8 py-4 font-semibold text-nexr-ink transition-transform duration-300 ease-nexr hover:-translate-y-0.5"
          >
            {closing.cta.label} →
          </Link>
        </div>
      </div>
    </section>
  );
}
