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
  return <V2PageHero eyebrow={hero.eyebrow} headline={hero.headline} lead={hero.lead} gradientWords={2} />;
}

export function V2FacilityGlance() {
  const rootRef = useRef<HTMLElement>(null);
  const { glance } = FACILITY_V2;

  useScrollMotion(rootRef, ({ gsap }) => riseAll(rootRef.current, gsap));

  return (
    <section
      ref={rootRef}
      id="infrastructure"
      className="border-t border-nexr-hairline bg-nexr-slate-dark py-20 text-nexr-text lg:py-28"
    >
      <div className="mx-auto max-w-page px-inset">
        <div data-apple-rise className="max-w-[44rem]">
          <Label tone="dark">{glance.eyebrow}</Label>
          <GradientHeading as="h2" text={glance.headline} tone="dark" gradientWords={2} className="type-h1 mt-4" />
        </div>

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {glance.items.map((item) => (
            <li
              key={item.metric}
              data-apple-rise
              className="flex flex-col justify-between rounded-[14px] border border-nexr-hairline bg-nexr-bg-2/70 p-6"
            >
              <p className="font-mono text-2xl font-semibold tracking-tight text-nexr-accent-bright lg:text-[26px]">
                {item.metric}
              </p>
              <p className="type-small mt-4 text-nexr-text-2">{item.label}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function V2FacilityCleanroom() {
  const rootRef = useRef<HTMLElement>(null);
  const { cleanroom } = FACILITY_V2;

  useScrollMotion(rootRef, ({ gsap }) => riseAll(rootRef.current, gsap));

  return (
    <section ref={rootRef} id="cleanroom" className="bg-white py-20 text-nexr-ink lg:py-28">
      <div className="mx-auto max-w-page px-inset">
        <div data-apple-rise className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <Label>{cleanroom.eyebrow}</Label>
            <GradientHeading as="h2" text={cleanroom.headline} gradientWords={2} className="type-h1 mt-4" />
          </div>
          <p className="type-body-lg text-nexr-ink-2 lg:col-span-6">{cleanroom.body}</p>
        </div>

        <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {cleanroom.items.map((item) => (
            <li
              key={item.code}
              data-apple-rise
              className="flex flex-col justify-between rounded-[14px] border border-nexr-studio-border bg-nexr-studio-light p-7"
            >
              <span className="font-mono text-xs font-semibold tracking-[0.12em] text-nexr-accent-ink">
                {item.code}
              </span>
              <p className="type-body mt-5 text-nexr-ink">{item.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function V2FacilityAit() {
  const rootRef = useRef<HTMLElement>(null);
  const { ait } = FACILITY_V2;

  useScrollMotion(rootRef, ({ gsap }) => riseAll(rootRef.current, gsap));

  return (
    <section
      ref={rootRef}
      id="ait"
      className="border-t border-nexr-accent-ice/20 bg-gradient-to-br from-nexr-accent to-nexr-grad-end py-20 text-nexr-text lg:py-28"
    >
      <div className="mx-auto max-w-page px-inset">
        <div data-apple-rise className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <Label tone="dark">{ait.eyebrow}</Label>
            <GradientHeading as="h2" text={ait.headline} tone="dark" gradientWords={2} className="type-h1 mt-4" />
          </div>
          <p className="type-body-lg text-nexr-text-2 lg:col-span-6">{ait.body}</p>
        </div>

        <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {ait.items.map((item) => (
            <li
              key={item.number}
              data-apple-rise
              className="flex flex-col justify-between rounded-[14px] border border-nexr-accent-ice/25 bg-nexr-slate-dark/25 p-7 backdrop-blur-sm"
            >
              <span className="font-mono text-xs font-semibold text-nexr-accent-ice">{item.number}</span>
              <div>
                <h3 className="type-h3 mt-5 text-nexr-text">{item.title}</h3>
                <p className="type-small mt-3 text-nexr-text-2">{item.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function V2FacilityTesting() {
  const rootRef = useRef<HTMLElement>(null);
  const { testing } = FACILITY_V2;

  useScrollMotion(rootRef, ({ gsap }) => riseAll(rootRef.current, gsap));

  return (
    <section
      ref={rootRef}
      id="testing"
      className="border-t border-nexr-studio-border bg-nexr-studio-light py-20 text-nexr-ink lg:py-28"
    >
      <div className="mx-auto max-w-page px-inset">
        <div data-apple-rise className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <Label>{testing.eyebrow}</Label>
            <GradientHeading as="h2" text={testing.headline} gradientWords={2} className="type-h1 mt-4" />
          </div>
          <p className="type-body-lg text-nexr-ink-2 lg:col-span-6">{testing.body}</p>
        </div>

        <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {testing.items.map((item) => (
            <li
              key={item.code}
              data-apple-rise
              className="flex flex-col justify-between rounded-[14px] border border-nexr-studio-border bg-white p-6"
            >
              <span className="font-mono text-xs font-semibold tracking-[0.12em] text-nexr-accent-ink">
                {item.code}
              </span>
              <p className="type-small mt-4 text-nexr-ink-2">{item.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function V2FacilityGallery() {
  const rootRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const { gallery } = FACILITY_V2;

  useScrollMotion(rootRef, ({ gsap, desktop, pin }) => {
    const el = rootRef.current;
    const track = trackRef.current;
    if (!el || !track) return;

    riseAll(el, gsap);

    el.querySelectorAll<HTMLElement>("[data-facility-img]").forEach((img) => {
      gsap.fromTo(
        img,
        { yPercent: -8 },
        {
          yPercent: 8,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 1 },
        }
      );
    });

    if (desktop && pin) {
      const distance = () => Math.max(0, track.scrollWidth - el.clientWidth + 64);
      gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: () => `+=${Math.max(900, distance())}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });
    }
  });

  return (
    <section
      ref={rootRef}
      id="gallery"
      className="overflow-hidden bg-white py-20 text-nexr-ink lg:flex lg:min-h-[100svh] lg:flex-col lg:justify-center lg:py-24"
    >
      <div className="mx-auto w-full max-w-page px-inset">
        <div data-apple-rise className="max-w-[44rem] overflow-hidden">
          <Label>{gallery.eyebrow}</Label>
          <div data-mask-line className="will-change-transform">
            <GradientHeading as="h2" text={gallery.headline} gradientWords={2} className="type-h1 mt-4 tracking-[-0.03em]" />
          </div>
        </div>
      </div>

      <div className="mt-12 px-inset lg:px-0 lg:pl-[max(24px,calc((100vw-1360px)/2+24px))]">
        <div
          ref={trackRef}
          className="grid gap-6 sm:grid-cols-2 lg:flex lg:w-max lg:items-end lg:gap-8 lg:pr-16 will-change-transform"
        >
          {gallery.items.map((item, idx) => (
            <figure
              key={item.caption}
              className={`shrink-0 overflow-hidden rounded-[14px] border border-nexr-studio-border bg-nexr-studio-light max-lg:w-full ${
                idx % 2 === 0 ? "lg:w-[34vw]" : "lg:w-[27vw]"
              }`}
            >
              <div
                className={`nexr-duotone-blue relative w-full overflow-hidden ${
                  idx % 2 === 0 ? "aspect-[16/10]" : "aspect-[4/5]"
                }`}
              >
                <div data-facility-img className="relative -top-[9%] h-[118%] w-full will-change-transform">
                  <Image
                    src={item.image}
                    alt={item.caption}
                    fill
                    sizes="(min-width: 1024px) 36vw, 100vw"
                    className="object-cover"
                  />
                </div>
              </div>
              <figcaption className="type-small flex items-center justify-between border-t border-nexr-studio-border px-5 py-4 font-medium text-nexr-ink">
                <span>{item.caption}</span>
                <span className="font-mono text-xs text-nexr-accent-ink">0{idx + 1}</span>
              </figcaption>
            </figure>
          ))}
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
      className="border-t border-nexr-hairline bg-nexr-slate-dark py-20 text-nexr-text lg:py-28"
    >
      <div data-apple-rise className="mx-auto max-w-page px-inset text-center">
        <GradientHeading
          as="h2"
          text={closing.headline}
          tone="dark"
          gradientWords={1}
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
            className="type-small inline-flex items-center gap-2 rounded-full border border-nexr-accent-bright/60 bg-transparent px-6 py-3 font-medium text-nexr-accent-bright transition-colors hover:bg-nexr-accent-bright/10"
          >
            {closing.secondaryCta.label} →
          </Link>
        </div>
      </div>
    </section>
  );
}
