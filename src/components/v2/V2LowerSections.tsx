"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { FACILITY_IMAGES, MOSAIC } from "@/content/facility-images";
import { HOME_V2 } from "@/content/home-v2";
import { CONTACT, SITE, V2_NAV } from "@/content/site";
import { formatHeading } from "@/lib/format-heading";
import { useScrollMotion } from "@/lib/motion";
import TextOrPlaceholder from "@/components/ui/TextOrPlaceholder";
import GradientHeading from "./GradientHeading";

const PARTNER_LOGOS: Record<string, string> = {
  KIRO: "/images/v2/logos/kiro.webp",
  XTEND: "/images/v2/logos/xtend.webp",
  FRENEL: "/images/v2/logos/frenel.webp",
  ORCA: "/images/v2/logos/orca.webp",
};

const JV_LOGOS = [
  { name: "NEXR Optronics", src: "/images/v2/nexr-logo.png" },
  { name: "Rayonix", src: "/images/v2/logos/rayonix.webp" },
];

export function V2JointVisionSection() {
  const jvRef = useRef<HTMLElement>(null);
  const { jointVision } = HOME_V2;

  useScrollMotion(jvRef, ({ gsap }) => {
    const el = jvRef.current;
    if (!el) return;
    const body = el.querySelector<HTMLElement>("[data-jv-body]");
    if (body) {
      gsap.fromTo(
        body,
        { y: 28, opacity: 0.2 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 80%", once: true },
        }
      );
    }
    const bg = el.querySelector<HTMLElement>("[data-jv-bg]");
    if (bg) {
      gsap.fromTo(
        bg,
        { yPercent: -8, scale: 1.08 },
        {
          yPercent: 8,
          scale: 1,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 1 },
        }
      );
    }
  });

  return (
    <section ref={jvRef} className="relative overflow-hidden border-t border-nexr-hairline bg-nexr-canvas py-24 text-nexr-text lg:py-32">
      <div data-jv-bg aria-hidden="true" className="pointer-events-none absolute -top-[8%] inset-x-0 z-0 h-[116%] will-change-transform">
        <Image
          src="/images/v2/joint-vision-bg.webp"
          alt=""
          fill
          className="object-cover opacity-55"
        />
      </div>
      {/* Subtle blue gradient tinge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-tr from-nexr-accent/35 via-nexr-accent-bright/15 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-r from-nexr-canvas/85 via-nexr-canvas/65 to-nexr-canvas/55"
      />

      <div data-jv-body className="relative z-10 mx-auto max-w-page px-inset">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <GradientHeading
              as="h2"
              text={jointVision.headline}
              tone="dark"
              className="type-h1"
            />
            <p className="type-body-lg mt-4 max-w-[44ch] text-nexr-text-2">{jointVision.body}</p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {jointVision.pillars.map((pillar) => (
                <div
                  key={pillar.title}
                  className="rounded-[12px] border border-nexr-hairline bg-nexr-slate-dark/65 p-5 backdrop-blur-sm"
                >
                  <p className="font-mono text-xs font-semibold tracking-[0.12em] text-nexr-accent-bright">
                    {pillar.title}
                  </p>
                  <p className="type-small mt-2 text-nexr-text-2">{pillar.body}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="flex flex-col items-start gap-5 lg:col-span-6 lg:items-end">
            <div className="grid w-full max-w-[440px] grid-cols-2 gap-4">
              {JV_LOGOS.map((logo) => (
                <div
                  key={logo.name}
                  className="flex h-[88px] items-center justify-center rounded-[12px] border border-nexr-studio-border bg-white p-5"
                >
                  <Image
                    src={logo.src}
                    alt={logo.name}
                    width={180}
                    height={56}
                    className="max-h-10 w-auto object-contain"
                  />
                </div>
              ))}
            </div>
            <Link
              href={jointVision.cta.href}
              className="type-small inline-flex items-center gap-2 rounded-full bg-nexr-accent-bright px-6 py-3 font-semibold text-nexr-ink transition-transform duration-300 ease-nexr hover:-translate-y-0.5"
            >
              {jointVision.cta.label} →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function V2HomePeopleSection() {
  const peopleRef = useRef<HTMLElement>(null);
  const { people } = HOME_V2;

  useScrollMotion(peopleRef, ({ gsap }) => {
    const el = peopleRef.current;
    if (!el) return;
    gsap.fromTo(
      el.querySelector("[data-people-inner]"),
      { y: 24, opacity: 0.2 },
      {
        y: 0,
        opacity: 1,
        duration: 0.85,
        ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 82%", once: true },
      }
    );
  });

  return (
    <section ref={peopleRef} className="border-t border-nexr-studio-border bg-nexr-studio-light py-20 text-nexr-ink lg:py-24">
      <div
        data-people-inner
        className="mx-auto flex max-w-page flex-wrap items-center justify-between gap-8 px-inset"
      >
        <div>
          <GradientHeading as="h2" text={people.headline} gradientWords={2} className="type-h1" />
          <p className="type-body-lg mt-4 max-w-[46ch] text-nexr-ink-2">{people.body}</p>
        </div>
        <Link
          href={people.cta.href}
          className="type-small inline-flex items-center gap-2 rounded-full bg-nexr-accent-bright px-6 py-3 font-semibold text-nexr-ink transition-transform duration-300 ease-nexr hover:-translate-y-0.5"
        >
          {people.cta.label} →
        </Link>
      </div>
    </section>
  );
}

export function V2EcosystemSection() {
  const ecoRef = useRef<HTMLElement>(null);
  const { ecosystem } = HOME_V2;

  useScrollMotion(ecoRef, ({ gsap, desktop }) => {
    if (!ecoRef.current) return;
    const cards = ecoRef.current.querySelectorAll<HTMLElement>("[data-eco-card]");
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
          stagger: 0.08,
          ease: "expo.out",
          scrollTrigger: { trigger: ecoRef.current, start: "top 78%", once: true },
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
    <section ref={ecoRef} className="border-t border-nexr-studio-border bg-nexr-studio-light py-20 text-nexr-ink lg:py-28">
      <div className="mx-auto max-w-page px-inset">
        {/* 07. International Technology Ecosystem */}
        <div className="grid items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <GradientHeading
              as="h2"
              text={ecosystem.headline}
              tone="light"
              className="type-h1 max-w-[18ch]"
            />
          </div>
          <div className="lg:col-span-5">
            <p className="type-body text-nexr-ink-2">{ecosystem.body}</p>
            <Link
              href={ecosystem.cta.href}
              className="type-small mt-5 inline-flex items-center gap-2 rounded-full bg-nexr-accent-bright px-6 py-3 font-semibold text-nexr-ink transition-transform duration-300 ease-nexr hover:-translate-y-0.5"
            >
              {ecosystem.cta.label} →
            </Link>
          </div>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ecosystem.partners.map((name, i) => (
            <div
              key={name}
              data-eco-card
              className="flex min-h-[156px] flex-col justify-between rounded-[14px] border border-nexr-studio-border bg-white p-7"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[12px] font-medium text-nexr-accent-ink">
                  0{i + 1}
                </span>
                <span className="font-mono text-[11px] text-nexr-ink-muted">{name}</span>
              </div>
              <div className="mt-5 flex h-12 items-center">
                <Image
                  src={PARTNER_LOGOS[name]}
                  alt={`${name} logo`}
                  width={180}
                  height={64}
                  className="max-h-11 w-auto max-w-[160px] object-contain"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Exact v1 FacilityMosaic layout in v2 light studio tokens with interactive highlight linking. */
const CELLS = ["col-span-2 lg:col-span-7", "row-span-2 lg:col-span-5 lg:row-span-2", "lg:col-span-3", "lg:col-span-4"];

export function V2FacilitySection() {
  const mosaicRef = useRef<HTMLDivElement>(null);
  const [activeHighlight, setActiveHighlight] = useState<number | null>(null);

  useScrollMotion(mosaicRef, ({ gsap, desktop }) => {
    if (!mosaicRef.current) return;
    if (desktop) {
      gsap.utils.toArray<HTMLElement>("[data-v2-parallax]").forEach((el) => {
        gsap.fromTo(
          el,
          { yPercent: -8 },
          {
            yPercent: 8,
            ease: "none",
            scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true },
          }
        );
      });
      return;
    }
    mosaicRef.current.querySelectorAll<HTMLElement>("figure").forEach((fig) => {
      gsap.fromTo(
        fig,
        { y: 20, opacity: 0.3, scale: 0.97 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.65,
          ease: "expo.out",
          scrollTrigger: { trigger: fig, start: "top 90%", once: true },
        }
      );
    });
  });

  const s = HOME_V2.infrastructure;

  return (
    <section className="bg-nexr-studio-light py-24 text-nexr-ink lg:py-36">
      <div className="mx-auto max-w-page px-inset">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <GradientHeading
              as="h2"
              text={s.headline}
              tone="light"
              className="type-h1"
            />
          </div>
          <p className="type-body-lg text-nexr-ink-2 lg:col-span-5 lg:pt-4">{s.body}</p>
        </div>

        <div className="mt-16 grid gap-12 lg:mt-20 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h3 className="type-h3 text-nexr-ink">{s.listTitle}</h3>
            <ol className="mt-6 border-t border-nexr-studio-border" onMouseLeave={() => setActiveHighlight(null)}>
              {s.highlights.map((item, i) => {
                const active = activeHighlight === item.highlight;
                return (
                  <li
                    key={item.label}
                    onMouseEnter={() => setActiveHighlight(item.highlight)}
                    className={`type-body flex cursor-pointer items-baseline gap-4 border-b border-nexr-studio-border py-4 transition-colors duration-300 ${
                      active ? "text-nexr-accent-ink" : activeHighlight ? "text-nexr-ink-muted" : "text-nexr-ink"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setActiveHighlight(active ? null : item.highlight)}
                      className="flex w-full items-baseline gap-4 text-left"
                    >
                      <span
                        className={`font-mono text-[12px] font-medium transition-colors ${
                          active ? "text-nexr-accent" : "text-nexr-accent-ink"
                        }`}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span>{item.label}</span>
                    </button>
                  </li>
                );
              })}
            </ol>
            <div className="mt-10">
              <Link
                href={s.cta.href}
                className="type-small inline-flex items-center gap-2 rounded-full bg-nexr-accent-bright px-6 py-3 font-semibold text-nexr-ink transition-transform duration-300 ease-nexr hover:-translate-y-0.5"
              >
                {s.cta.label} →
              </Link>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div
              ref={mosaicRef}
              onMouseLeave={() => setActiveHighlight(null)}
              className="grid grid-cols-2 gap-3 lg:auto-rows-[240px] lg:grid-cols-12"
            >
              {MOSAIC.map(({ image: key, highlight }, pos) => {
                const img = FACILITY_IMAGES[key];
                const isMatch = activeHighlight === highlight;
                const dimmed = activeHighlight !== null && !isMatch;
                return (
                  <figure
                    key={key}
                    onMouseEnter={() => setActiveHighlight(highlight)}
                    className={`nexr-duotone-blue relative overflow-hidden rounded-[12px] border transition-all duration-300 ${
                      isMatch
                        ? "border-nexr-accent ring-2 ring-nexr-accent/40"
                        : "border-nexr-studio-border"
                    } ${dimmed ? "opacity-45" : "opacity-100"} ${
                      key === "ess-chamber" ? "aspect-[3/5] lg:aspect-auto" : "aspect-[4/3] lg:aspect-auto"
                    } ${CELLS[pos]}`}
                  >
                    <div data-v2-parallax className="absolute inset-[-10%_0]">
                      <Image
                        src={img.src}
                        alt={img.alt}
                        width={img.width}
                        height={img.height}
                        sizes="(min-width: 1024px) 40vw, 50vw"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <figcaption
                      className={`absolute left-3 top-3 z-10 flex h-7 min-w-7 items-center justify-center rounded-full border px-2 font-mono text-[11px] font-medium transition-colors ${
                        isMatch
                          ? "border-nexr-accent-bright bg-nexr-accent text-white"
                          : "border-white/30 bg-nexr-slate-dark/75 text-white"
                      }`}
                    >
                      {String(highlight).padStart(2, "0")}
                    </figcaption>
                  </figure>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Exact v1 QualitySection + ProcessTimeline layout in v2 dark slate design system (no eyebrows). */
export function V2QualityAndCtaSection() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const s = HOME_V2.execution;

  useScrollMotion(wrapRef, ({ gsap, desktop, pin }) => {
    if (!wrapRef.current) return;
    if (!desktop) {
      wrapRef.current.querySelectorAll<HTMLElement>("li").forEach((li) => {
        gsap.fromTo(
          li,
          { x: -14, opacity: 0.3 },
          {
            x: 0,
            opacity: 1,
            duration: 0.6,
            ease: "expo.out",
            scrollTrigger: { trigger: li, start: "top 88%", once: true },
          }
        );
      });
      const closing = wrapRef.current.querySelector<HTMLElement>("[data-v2-process-closing]");
      if (closing) {
        gsap.fromTo(
          closing,
          { y: 20, opacity: 0.3 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: "expo.out",
            scrollTrigger: { trigger: closing, start: "top 90%", once: true },
          }
        );
      }
      return;
    }
    const tl = gsap.timeline({
      scrollTrigger: pin
        ? { trigger: wrapRef.current, start: "top top", end: "bottom bottom", scrub: 0.15 }
        : { trigger: wrapRef.current, start: "top 80%", end: "bottom 50%", scrub: 0.15 },
    });
    tl.fromTo("[data-v2-process-fill]", { scaleX: 0 }, { scaleX: 1, ease: "none", duration: 1 }, 0);
    gsap.utils.toArray<HTMLElement>("[data-v2-process-glow]").forEach((el, i, all) => {
      tl.fromTo(
        el,
        { opacity: 0, scale: 0.4 },
        { opacity: 1, scale: 1, duration: 0.12 },
        (i / Math.max(1, all.length - 1)) * 0.85
      );
    });
    tl.fromTo("[data-v2-process-closing]", { opacity: 0, scale: 1.15 }, { opacity: 1, scale: 1, duration: 0.2 }, 0.9);
  });

  return (
    <>
      <div ref={wrapRef} data-pin-wrap style={{ "--pin-length": "80svh" } as React.CSSProperties}>
        <section
          data-pin-stage
          className="relative flex min-h-[100svh] flex-col justify-center border-t border-nexr-hairline bg-nexr-slate-dark py-24 text-nexr-text lg:py-20 pin:justify-start pin:pb-6 pin:pt-[96px]"
        >
          <div className="mx-auto w-full max-w-page px-inset">
            <div className="grid items-end gap-6 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <GradientHeading
                  as="h2"
                  text={s.headline}
                  tone="dark"
                  className="type-h1 max-w-[18ch]"
                />
              </div>
              <div className="lg:col-span-5 lg:text-right">
                <Link
                  href={s.cta.href}
                  className="type-small inline-flex items-center gap-2 rounded-full bg-nexr-accent-bright px-6 py-3 font-semibold text-nexr-ink transition-transform duration-300 ease-nexr hover:-translate-y-0.5"
                >
                  {s.cta.label} →
                </Link>
              </div>
            </div>

            <div className="mt-14 pin:mt-10">
              <div aria-hidden="true" className="relative hidden h-px bg-nexr-hairline lg:block">
                <div
                  data-v2-process-fill
                  className="absolute inset-0 origin-left bg-nexr-accent-bright shadow-[0_0_12px_rgb(var(--nexr-accent-bright-rgb)/0.7)]"
                />
              </div>
              <ol className="grid gap-8 border-l border-nexr-hairline pl-6 lg:grid-cols-5 lg:gap-6 lg:border-l-0 lg:pl-0">
                {s.stages.map((stage) => (
                  <li key={stage.title} className="relative lg:pt-10 pin:pt-6">
                    <span
                      aria-hidden="true"
                      className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border border-nexr-accent-bright bg-nexr-slate-dark lg:-top-[5px] lg:left-0"
                    >
                      <span
                        data-v2-process-glow
                        className="absolute inset-[-1px] rounded-full bg-nexr-accent-bright shadow-[0_0_14px_rgb(var(--nexr-accent-bright-rgb)/0.9)]"
                      />
                    </span>
                    <span className="font-mono text-[12px] font-medium text-nexr-accent-bright">{stage.number}</span>
                    <h3 className="type-h3 mt-3 text-nexr-text lg:type-body lg:font-semibold xl:type-h3">
                      {formatHeading(stage.title)}
                    </h3>
                    <p className="type-small mt-3 text-nexr-text-2">{stage.body}</p>
                  </li>
                ))}
              </ol>
              <p
                data-v2-process-closing
                className="type-h2 mt-14 origin-left text-nexr-text md:mt-16 pin:mt-8 pin:type-h2-held"
              >
                {formatHeading(s.closingLine)}
              </p>
            </div>
          </div>
        </section>
      </div>

      <V2FinalCtaSection />
    </>
  );
}

type FinalCta = {
  headline: string;
  body?: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
};

export function V2FinalCtaSection({ content = HOME_V2.finalCta }: { content?: FinalCta } = {}) {
  const ctaRef = useRef<HTMLElement>(null);

  useScrollMotion(ctaRef, ({ gsap }) => {
    const ring = ctaRef.current?.querySelector<HTMLElement>("[data-cta-ring]");
    const body = ctaRef.current?.querySelector<HTMLElement>("[data-cta-body]");
    if (ring) {
      gsap.fromTo(
        ring,
        { scale: 0.45, opacity: 0.1 },
        {
          scale: 1.15,
          opacity: 0.85,
          ease: "expo.out",
          scrollTrigger: { trigger: ctaRef.current, start: "top 85%", end: "top 25%", scrub: true },
        }
      );
    }
    if (body) {
      gsap.fromTo(
        body,
        { y: 42, scale: 0.92, opacity: 0.15 },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          duration: 0.9,
          ease: "expo.out",
          scrollTrigger: { trigger: ctaRef.current, start: "top 78%", once: true },
        }
      );
    }
  });

  return (
    <section
      ref={ctaRef}
      className="relative overflow-hidden border-t border-nexr-studio-border bg-gradient-to-b from-nexr-studio-silver-bottom to-nexr-studio-silver-top py-28 text-nexr-ink lg:py-36"
    >
      {/* Dramatic expanding optical aperture glow */}
      <div
        data-cta-ring
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-nexr-accent-bright/40 bg-nexr-accent-bright/15 blur-2xl"
      />
      <div data-cta-body className="relative z-10 mx-auto max-w-page px-inset text-center">
        <GradientHeading
          as="h2"
          text={content.headline}
          className="type-h1 mx-auto max-w-[20ch]"
        />
        {content.body ? <p className="type-body-lg mx-auto mt-6 max-w-[48ch] text-nexr-ink-2">{content.body}</p> : null}
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link
            href={content.primaryCta.href}
            className="type-small inline-flex items-center gap-2 rounded-full bg-nexr-accent-bright px-8 py-4 font-semibold text-nexr-ink transition-transform duration-300 ease-nexr hover:-translate-y-0.5"
          >
            {content.primaryCta.label} →
          </Link>
          <Link
            href={content.secondaryCta.href}
            className="type-small inline-flex items-center gap-2 rounded-full border border-nexr-accent-bright/60 bg-transparent px-8 py-4 font-medium text-nexr-accent-bright transition-colors hover:bg-nexr-accent-bright/10"
          >
            {content.secondaryCta.label}
          </Link>
        </div>
      </div>
    </section>
  );
}

const WORDMARK_CHARS = "neXr OPTRONICS".split("");

export function V2Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const year = new Date().getFullYear();

  useScrollMotion(footerRef, ({ gsap, ScrollTrigger, desktop }) => {
    const el = footerRef.current;
    if (!el || !desktop) return;
    const chars = Array.from(el.querySelectorAll<HTMLElement>("[data-wordmark-char]"));
    if (chars.length === 0) return;

    const mid = (chars.length - 1) / 2;
    let resetTimer: ReturnType<typeof setTimeout> | undefined;

    ScrollTrigger.create({
      trigger: el,
      start: "top bottom",
      end: "bottom bottom",
      onUpdate: (self) => {
        const vel = Math.max(-1800, Math.min(1800, self.getVelocity()));
        const spread = (Math.abs(vel) / 1800) * 6;
        chars.forEach((char, idx) => {
          const offset = (idx - mid) * spread;
          gsap.to(char, { x: offset, duration: 0.4, ease: "power3.out", overwrite: "auto" });
        });
        clearTimeout(resetTimer);
        resetTimer = setTimeout(() => {
          gsap.to(chars, { x: 0, duration: 0.75, ease: "power3.out", overwrite: "auto" });
        }, 120);
      },
    });

    return () => clearTimeout(resetTimer);
  });

  return (
    <footer ref={footerRef} className="overflow-hidden border-t border-nexr-hairline bg-nexr-slate-dark text-nexr-text">
      <div className="mx-auto grid max-w-page gap-12 px-inset py-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="inline-flex rounded-[8px] bg-white px-3 py-1.5">
            <Image
              src="/images/v2/nexr-logo.png"
              alt={SITE.name}
              width={136}
              height={42}
              className="h-7 w-auto object-contain"
            />
          </div>
          <p className="type-body mt-4 max-w-[28rem] text-nexr-text-2">
            A joint venture of {HOME_V2.jointVision.parents[0]} and {HOME_V2.jointVision.parents[1]}
          </p>
          <div className="mt-6 flex gap-6 text-nexr-text">
            {HOME_V2.jointVision.parents.map((name) => (
              <span key={name} className="type-small border-t border-nexr-hairline pt-3">
                {name}
              </span>
            ))}
          </div>
        </div>

        <nav aria-label="Footer" className="lg:col-span-3">
          <ul className="flex flex-col gap-2.5">
            {V2_NAV.map((item) => (
              <li key={item.label}>
                <Link href={item.href} className="type-body text-nexr-text-2 hover:text-nexr-text">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-4">
          <address className="type-body flex flex-col gap-2.5 not-italic text-nexr-text-2">
            <span>{SITE.location}</span>
            <TextOrPlaceholder value={CONTACT.address} />
            <TextOrPlaceholder value={CONTACT.email} />
          </address>
        </div>
      </div>

      {/* Oversized kinetic wordmark */}
      <div aria-hidden="true" className="border-t border-nexr-hairline/60 py-6 lg:py-8">
        <div className="mx-auto flex max-w-page justify-center overflow-hidden px-inset">
          <p className="flex select-none items-baseline whitespace-nowrap font-display text-[clamp(44px,10.5vw,148px)] font-semibold leading-[0.9] tracking-[-0.03em] text-nexr-text/10">
            {WORDMARK_CHARS.map((ch, i) => (
              <span
                key={i}
                data-wordmark-char
                className="inline-block will-change-transform"
              >
                {ch === " " ? "\u00A0" : ch}
              </span>
            ))}
          </p>
        </div>
      </div>

      <div className="border-t border-nexr-hairline">
        <div className="type-small mx-auto flex max-w-page justify-between px-inset py-6 text-nexr-muted">
          <span>
            © {year} {SITE.name}
          </span>
          <Link href="/privacy" className="hover:text-nexr-text">
            Privacy notice
          </Link>
        </div>
      </div>
    </footer>
  );
}
