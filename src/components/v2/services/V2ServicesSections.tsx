"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { SERVICES_V2 } from "@/content/pages/services";
import { useScrollMotion } from "@/lib/motion";
import GradientHeading from "../GradientHeading";
import V2PageHero, { V2Label as Label, riseAll } from "../V2PageHero";

export function V2ServicesHero() {
  const { hero } = SERVICES_V2;
  return <V2PageHero eyebrow={hero.eyebrow} headline={hero.headline} lead={hero.lead} gradientWords={2} />;
}

/* Full-bleed brand film after the hero. The poster is in the server HTML; the video
   loads only near the viewport, plays only while visible, and never under reduced motion. */
export function V2ServicesFilm() {
  const rootRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState<string | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        const video = videoRef.current;
        if (entry.isIntersecting) {
          setSrc(
            (current) =>
              current ??
              (window.innerWidth < 768 ? "/videos/manufacturing-film-960.mp4" : "/videos/manufacturing-film.mp4")
          );
          video?.play().catch(() => {});
        } else {
          video?.pause();
        }
      },
      { rootMargin: "200px 0px" }
    );
    io.observe(root);
    return () => io.disconnect();
  }, []);

  return (
    <section
      ref={rootRef}
      aria-label={SERVICES_V2.film.label}
      className="relative w-full overflow-hidden bg-nexr-canvas"
    >
      <div className="relative aspect-video w-full">
        <Image
          src="/images/v2/manufacturing/film-poster.webp"
          alt=""
          fill
          loading="eager"
          sizes="100vw"
          className="object-cover"
        />
        {src ? (
          <video
            ref={videoRef}
            src={src}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            width={1920}
            height={1080}
            aria-hidden="true"
            onCanPlay={() => setReady(true)}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
              ready ? "opacity-100" : "opacity-0"
            }`}
          />
        ) : null}
      </div>
    </section>
  );
}

const STAGE_IMAGES = [
  "/images/v2/manufacturing/mechanical.webp",
  "/images/v2/manufacturing/optical-assembly.webp",
  "/images/v2/manufacturing/electronics.webp",
  "/images/v2/manufacturing/ait.webp",
];

export function V2ServicesStages() {
  const rootRef = useRef<HTMLElement>(null);
  const { stages } = SERVICES_V2;
  const [first, second, third, fourth] = stages.items;

  useScrollMotion(rootRef, ({ gsap }) => riseAll(rootRef.current, gsap));

  return (
    <section
      ref={rootRef}
      id="precision-manufacturing"
      className="bg-white py-20 text-nexr-ink lg:py-28"
    >
      <div className="mx-auto max-w-page px-inset">
        <div data-apple-rise className="max-w-none">
          <Label>{stages.eyebrow}</Label>
          <h2 className="type-h1 mt-4 tracking-[-0.03em]">
            <span className="nexr-gradient-text block sm:whitespace-nowrap">
              Precision Manufacturing.
            </span>
            <span className="block text-nexr-ink sm:whitespace-nowrap">
              Purpose-Built for Electro-Optics.
            </span>
          </h2>
        </div>

        {/* 4-card asymmetric bento matching reference */}
        <div className="mt-12 grid gap-5 lg:grid-cols-12">
          {/* Card 1 (Top-Left, 5 cols): Copy on top, image below */}
          {first ? (
            <article
              data-apple-rise
              className="group flex flex-col justify-between overflow-hidden rounded-[18px] border border-nexr-studio-border bg-nexr-studio-light lg:col-span-5"
            >
              <div className="p-7 pb-4 lg:p-8 lg:pb-5">
                <h3 className="type-h3 font-semibold tracking-[-0.02em] text-nexr-ink">
                  {first.title}
                </h3>
                <p className="type-body mt-2.5 max-w-[34ch] text-nexr-ink-2">{first.body}</p>
              </div>
              <div className="nexr-duotone-blue relative mt-2 h-[220px] w-full overflow-hidden lg:h-[240px]">
                <Image
                  src={STAGE_IMAGES[0]}
                  alt={first.title}
                  fill
                  sizes="(min-width: 1024px) 38vw, 100vw"
                  className="object-cover object-center transition-transform duration-700 ease-nexr group-hover:scale-105"
                />
              </div>
            </article>
          ) : null}

          {/* Card 2 (Top-Right, 7 cols): Copy left, image right */}
          {second ? (
            <article
              data-apple-rise
              className="group grid overflow-hidden rounded-[18px] border border-nexr-studio-border bg-nexr-studio-light sm:grid-cols-12 lg:col-span-7"
            >
              <div className="flex flex-col justify-center p-7 sm:col-span-6 lg:p-9">
                <span className="inline-flex w-fit items-center rounded-full border border-nexr-studio-border bg-white px-3 py-1 font-mono text-[11px] font-medium text-nexr-accent-ink">
                  Precision Optics
                </span>
                <h3 className="type-h2 mt-5 font-semibold leading-[1.12] tracking-[-0.02em] text-nexr-ink">
                  {second.title}
                </h3>
                <p className="type-body mt-3 text-nexr-ink-2">{second.body}</p>
              </div>
              <div className="nexr-duotone-blue relative min-h-[240px] overflow-hidden sm:col-span-6 sm:min-h-full">
                <Image
                  src={STAGE_IMAGES[1]}
                  alt={second.title}
                  fill
                  sizes="(min-width: 1024px) 32vw, 100vw"
                  className="object-cover object-center transition-transform duration-700 ease-nexr group-hover:scale-105"
                />
              </div>
            </article>
          ) : null}

          {/* Card 3 (Bottom-Left, 7 cols): Image left, copy right */}
          {third ? (
            <article
              data-apple-rise
              className="group grid overflow-hidden rounded-[18px] border border-nexr-studio-border bg-nexr-studio-light sm:grid-cols-12 lg:col-span-7"
            >
              <div className="nexr-duotone-blue relative min-h-[210px] overflow-hidden sm:col-span-5">
                <Image
                  src={STAGE_IMAGES[2]}
                  alt={third.title}
                  fill
                  sizes="(min-width: 1024px) 26vw, 100vw"
                  className="object-cover object-center transition-transform duration-700 ease-nexr group-hover:scale-105"
                />
              </div>
              <div className="flex flex-col justify-center p-7 sm:col-span-7 lg:p-8">
                <h3 className="type-h3 font-semibold tracking-[-0.02em] text-nexr-ink">
                  {third.title}
                </h3>
                <p className="type-body mt-2.5 text-nexr-ink-2">{third.body}</p>
              </div>
            </article>
          ) : null}

          {/* Card 4 (Bottom-Right, 5 cols): Image left, copy right — matching Card 3 */}
          {fourth ? (
            <article
              data-apple-rise
              className="group grid overflow-hidden rounded-[18px] border border-nexr-studio-border bg-nexr-studio-light sm:grid-cols-12 lg:col-span-5"
            >
              <div className="nexr-duotone-blue relative min-h-[210px] overflow-hidden sm:col-span-5">
                <Image
                  src={STAGE_IMAGES[3]}
                  alt={fourth.title}
                  fill
                  sizes="(min-width: 1024px) 20vw, 100vw"
                  className="object-cover object-center transition-transform duration-700 ease-nexr group-hover:scale-105"
                />
              </div>
              <div className="flex flex-col justify-center p-7 sm:col-span-7 lg:p-7">
                <h3 className="type-h3 font-semibold tracking-[-0.02em] text-nexr-ink">
                  {fourth.title}
                </h3>
                <p className="type-body mt-2.5 text-nexr-ink-2">{fourth.body}</p>
              </div>
            </article>
          ) : null}
        </div>
      </div>
    </section>
  );
}

const EXECUTION_IMAGES = [
  "/images/facility/optical-assembly.webp",
  "/images/v2/manufacturing/mechanical.webp",
  "/images/v2/manufacturing/electronics.webp",
  "/images/v2/manufacturing/ait.webp",
  "/images/facility/ess-chamber.webp",
];

function parseStepCode(code: string) {
  const [rawNum = "", rawTitle = ""] = code.split("·").map((s) => s.trim());
  const title = rawTitle
    ? rawTitle.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase())
    : code;
  return { num: rawNum, title };
}

export function V2ServicesQuality() {
  const rootRef = useRef<HTMLElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const { quality } = SERVICES_V2;
  const activeStep = quality.steps[activeIdx] ?? quality.steps[0];
  const activeImg = EXECUTION_IMAGES[activeIdx] ?? EXECUTION_IMAGES[0];

  useScrollMotion(rootRef, ({ gsap }) => riseAll(rootRef.current, gsap));

  return (
    <section
      ref={rootRef}
      id="industrial-execution"
      className="border-t border-nexr-hairline bg-nexr-slate-dark py-20 text-nexr-text lg:py-28"
    >
      <div className="mx-auto max-w-page px-inset">
        <div
          data-apple-rise
          className="border-b border-nexr-hairline pb-8"
        >
          <div className="max-w-[44rem]">
            <Label tone="dark">{quality.eyebrow}</Label>
            <GradientHeading
              as="h2"
              text={quality.headline}
              tone="dark"
              gradientWords={2}
              className="type-h1 mt-4 tracking-[-0.03em]"
            />
          </div>
        </div>

        <div className="mt-10 grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Interactive numbered list */}
          <ol className="flex flex-col gap-3 lg:col-span-7">
            {quality.steps.map((step, idx) => {
              const { num, title } = parseStepCode(step.code);
              const isActive = idx === activeIdx;
              return (
                <li key={step.code}>
                  <button
                    type="button"
                    onMouseEnter={() => setActiveIdx(idx)}
                    onClick={() => setActiveIdx(idx)}
                    className={`group flex w-full items-baseline gap-8 rounded-[12px] px-3 py-3 text-left transition-colors duration-300 sm:gap-14 ${
                      isActive ? "text-nexr-text" : "text-nexr-text-2/35 hover:text-nexr-text/75"
                    }`}
                  >
                    <span
                      className={`font-mono text-2xl font-medium transition-colors lg:text-3xl ${
                        isActive ? "text-nexr-accent-bright" : "text-inherit"
                      }`}
                    >
                      {num}
                    </span>
                    <span className="text-[clamp(24px,2.8vw,38px)] font-semibold leading-[1.1] tracking-[-0.02em]">
                      {title}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>

          {/* Right: Preview image + active step description + CTA */}
          <div className="lg:col-span-5">
            <div className="nexr-duotone-blue relative aspect-[16/10] w-full overflow-hidden rounded-[12px] border border-nexr-hairline bg-nexr-slate-card">
              <Image
                key={activeImg}
                src={activeImg}
                alt={parseStepCode(activeStep.code).title}
                fill
                sizes="(min-width: 1024px) 38vw, 100vw"
                className="object-cover"
              />
            </div>
            <p className="type-body mt-5 max-w-[44ch] text-nexr-text-2">{activeStep.body}</p>
            <div className="mt-6">
              <Link
                href={quality.cta.href}
                className="type-small inline-flex items-center gap-2 rounded-full bg-nexr-accent-bright px-6 py-3 font-semibold text-nexr-ink transition-transform duration-300 ease-nexr hover:-translate-y-0.5"
              >
                {quality.cta.label} →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function V2ServicesEngagement() {
  const rootRef = useRef<HTMLElement>(null);
  const [activeIdx, setActiveIdx] = useState(1);
  const { engagement } = SERVICES_V2;

  useScrollMotion(rootRef, ({ gsap }) => riseAll(rootRef.current, gsap));

  return (
    <section
      ref={rootRef}
      id="working-with-nexr"
      className="border-t border-nexr-studio-border bg-nexr-studio-light py-20 text-nexr-ink lg:py-28"
    >
      <div className="mx-auto max-w-page px-inset">
        <div data-apple-rise className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-[38rem]">
            <Label>{engagement.eyebrow}</Label>
            <GradientHeading
              as="h2"
              text={engagement.headline}
              gradientWords={2}
              className="type-h1 mt-4 tracking-[-0.03em]"
            />
          </div>
          <Link
            href="/partner"
            className="type-small inline-flex items-center gap-2 rounded-full bg-nexr-slate-dark px-6 py-3 font-semibold text-nexr-text transition-transform duration-300 ease-nexr hover:-translate-y-0.5"
          >
            Partner With Us →
          </Link>
        </div>

        {/* Interactive 4-card spotlight (hover/tap expands card vertically & horizontally) */}
        <div className="mt-14 flex flex-col items-stretch gap-4 lg:h-[440px] lg:flex-row lg:items-center">
          {engagement.items.map((item, idx) => {
            const isActive = idx === activeIdx;
            const img = STAGE_IMAGES[idx % STAGE_IMAGES.length];

            return (
              <div
                key={item.code}
                onMouseEnter={() => setActiveIdx(idx)}
                onClick={() => setActiveIdx(idx)}
                className={`group relative flex cursor-pointer flex-col justify-end overflow-hidden rounded-[18px] border bg-white transition-[flex-grow,height,box-shadow,border-color] duration-500 ease-nexr ${
                  isActive
                    ? "min-h-[360px] border-nexr-accent-bright/50 p-7 shadow-xl lg:h-[440px] lg:flex-[1.9] lg:p-8"
                    : "border-nexr-studio-border p-6 hover:border-nexr-accent-bright/40 lg:h-[340px] lg:flex-1"
                }`}
              >
                {isActive ? (
                  <>
                    {/* Edge-to-edge background image immersed with bottom white fade */}
                    <div aria-hidden="true" className="nexr-duotone-blue pointer-events-none absolute inset-0 z-0">
                      <Image
                        src={img}
                        alt={item.title}
                        fill
                        sizes="(min-width: 1024px) 36vw, 100vw"
                        className="object-cover object-top"
                      />
                    </div>
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-b from-transparent via-white/80 via-45% to-white"
                    />
                    <div className="relative z-10 pt-32">
                      <h3 className="type-h2 font-semibold leading-[1.15] tracking-[-0.02em] text-nexr-ink">
                        {item.title}
                      </h3>
                      <p className="type-small mt-3 text-nexr-ink-2">{item.body}</p>
                    </div>
                  </>
                ) : (
                  <div className="relative z-10">
                    <h3 className="type-h3 font-medium leading-[1.2] tracking-[-0.02em] text-nexr-ink">
                      {item.title}
                    </h3>
                  </div>
                )}
              </div>
            );
          })}
        </div>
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
