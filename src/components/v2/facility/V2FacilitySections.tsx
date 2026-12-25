"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { FACILITY_V2 } from "@/content/pages/facility";
import { useScrollMotion } from "@/lib/motion";
import GradientHeading from "../GradientHeading";
import V2Film from "../V2Film";
import V2PageHero, { V2Label as Label, riseAll } from "../V2PageHero";

export function V2FacilityHero() {
  const { hero } = FACILITY_V2;
  return <V2PageHero eyebrow={hero.eyebrow} headline={hero.headline} lead={hero.lead} gradientWords={2} />;
}

export function V2FacilityFilm() {
  return (
    <V2Film
      label={FACILITY_V2.film.label}
      poster="/images/v2/infrastructure/film-poster-tinted.webp"
      src="/videos/infrastructure-film-tinted.mp4"
      mobileSrc="/videos/infrastructure-film-tinted-960.mp4"
    />
  );
}

export function V2FacilityGlance() {
  const rootRef = useRef<HTMLElement>(null);
  const { glance } = FACILITY_V2;

  useScrollMotion(rootRef, ({ gsap }) => {
    const el = rootRef.current;
    if (!el) return;
    riseAll(el, gsap);

    const cards = el.querySelectorAll<HTMLElement>("[data-stat-card]");
    if (cards.length > 0) {
      gsap.fromTo(
        cards,
        { y: 36, scale: 0.97, opacity: 0.15 },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          duration: 0.75,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 86%",
            end: "bottom top",
            toggleActions: "play reverse play reverse",
            invalidateOnRefresh: true,
          },
        }
      );
    }

    el.querySelectorAll<HTMLElement>("[data-stat-metric]").forEach((metric, idx) => {
      gsap.fromTo(
        metric,
        { yPercent: 105 },
        {
          yPercent: 0,
          duration: 0.75,
          delay: idx * 0.06,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 86%",
            end: "bottom top",
            toggleActions: "play reverse play reverse",
            invalidateOnRefresh: true,
          },
        }
      );
    });
  });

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
              data-stat-card
              className="flex flex-col justify-between rounded-[16px] border border-nexr-hairline bg-nexr-slate-card/85 p-7 transition-colors duration-300 hover:border-nexr-accent-bright/50"
            >
              <div className="overflow-hidden">
                <p
                  data-stat-metric
                  className="whitespace-nowrap font-mono text-[clamp(22px,1.8vw,28px)] font-semibold leading-[1.1] tracking-[-0.02em] text-nexr-accent-bright will-change-transform"
                >
                  {item.metric}
                </p>
              </div>
              <p className="type-small mt-5 text-nexr-text-2">{item.label}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function animateLineIcons(root: HTMLElement | null, gsap: Parameters<Parameters<typeof useScrollMotion>[1]>[0]["gsap"]) {
  if (!root) return;
  root.querySelectorAll<SVGSVGElement>("[data-line-icon]").forEach((svg, idx) => {
    const shapes = Array.from(svg.querySelectorAll<SVGGeometryElement>("path, circle, rect, line, polyline"));
    shapes.forEach((shape) => {
      const len = typeof shape.getTotalLength === "function" ? shape.getTotalLength() : 64;
      gsap.set(shape, { strokeDasharray: len, strokeDashoffset: len });
    });
    gsap.to(shapes, {
      strokeDashoffset: 0,
      duration: 0.9,
      delay: (idx % 5) * 0.06,
      ease: "power2.out",
      scrollTrigger: {
        trigger: svg,
        start: "top 88%",
        end: "bottom top",
        toggleActions: "play reverse play reverse",
        invalidateOnRefresh: true,
      },
    });
  });
}

function CleanroomIcon({ idx }: { idx: number }) {
  const props = {
    "data-line-icon": true,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className: "h-8 w-8 text-nexr-accent-ink",
    "aria-hidden": true as const,
  };
  if (idx === 0) {
    return (
      <svg {...props}>
        <path d="M10 14.5V5a2 2 0 1 1 4 0v9.5a3.5 3.5 0 1 1-4 0Z" />
        <path d="M12 12v4" />
        <path d="M18 8.5c1.2 1.4 2 2.7 2 3.8a2 2 0 1 1-4 0c0-1.1.8-2.4 2-3.8Z" />
      </svg>
    );
  }
  if (idx === 1) {
    return (
      <svg {...props}>
        <path d="M3 8h11a3 3 0 1 0-3-3" />
        <path d="M3 12h15a3 3 0 1 1-3 3" />
        <path d="M3 16h8a2.5 2.5 0 1 1-2.5 2.5" />
      </svg>
    );
  }
  if (idx === 2) {
    return (
      <svg {...props}>
        <rect x="4" y="3" width="16" height="18" rx="2" />
        <path d="M12 3v18" />
        <path d="M9 12h.01" />
        <path d="M15 12h.01" />
      </svg>
    );
  }
  return (
    <svg {...props}>
      <path d="M13 2L4.5 13.5h6.5L10 22l8.5-11.5H12L13 2Z" />
    </svg>
  );
}

function TestingIcon({ idx }: { idx: number }) {
  const props = {
    "data-line-icon": true,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className: "h-8 w-8 text-nexr-accent-ink",
    "aria-hidden": true as const,
  };
  if (idx === 0) {
    return (
      <svg {...props}>
        <path d="M12 14.5V4a2 2 0 1 0-4 0v10.5a3.5 3.5 0 1 0 4 0Z" />
        <path d="M16 9h4" />
        <path d="M16 13h3" />
      </svg>
    );
  }
  if (idx === 1) {
    return (
      <svg {...props}>
        <path d="M12 3v18" />
        <path d="M6 7l6-4 6 4" />
        <path d="M6 17l6 4 6-4" />
        <path d="M4 12h16" />
      </svg>
    );
  }
  if (idx === 2) {
    return (
      <svg {...props}>
        <path d="M2 12h3l2.5-6 3 12 3-9 2.5 5 2-2h4" />
      </svg>
    );
  }
  if (idx === 3) {
    return (
      <svg {...props}>
        <path d="M7 14a4 4 0 0 1-.5-7.95 5.5 5.5 0 0 1 10.6-1.05A4 4 0 1 1 18 14H7Z" />
        <path d="M9 18l-1 3" />
        <path d="M13 18l-1 3" />
        <path d="M17 18l-1 3" />
      </svg>
    );
  }
  return (
    <svg {...props}>
      <path d="M4 12h5" />
      <path d="M12 8l6-3" />
      <path d="M12 12h8" />
      <path d="M12 16l6 3" />
      <circle cx="9" cy="12" r="2" />
    </svg>
  );
}

export function V2FacilityCleanroom() {
  const rootRef = useRef<HTMLElement>(null);
  const { cleanroom } = FACILITY_V2;

  useScrollMotion(rootRef, ({ gsap }) => {
    riseAll(rootRef.current, gsap);
    animateLineIcons(rootRef.current, gsap);
  });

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
          {cleanroom.items.map((item, idx) => (
            <li
              key={item.code}
              data-apple-rise
              className="flex flex-col justify-between rounded-[14px] border border-nexr-studio-border bg-nexr-studio-light p-7"
            >
              <div>
                <div className="mb-5">
                  <CleanroomIcon idx={idx} />
                </div>
                <span className="block font-mono text-xs font-semibold tracking-[0.12em] text-nexr-accent-ink">
                  {item.code}
                </span>
              </div>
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

  useScrollMotion(rootRef, ({ gsap }) => {
    riseAll(rootRef.current, gsap);
    animateLineIcons(rootRef.current, gsap);
  });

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
          {testing.items.map((item, idx) => (
            <li
              key={item.code}
              data-apple-rise
              className="flex flex-col justify-between rounded-[14px] border border-nexr-studio-border bg-white p-6"
            >
              <div>
                <div className="mb-5">
                  <TestingIcon idx={idx} />
                </div>
                <span className="block font-mono text-xs font-semibold tracking-[0.12em] text-nexr-accent-ink">
                  {item.code}
                </span>
              </div>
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

  useScrollMotion(rootRef, ({ gsap }) => {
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

    const distance = () => Math.max(0, track.scrollWidth - el.clientWidth + 48);
    gsap.to(track, {
      x: () => -distance(),
      ease: "none",
      scrollTrigger: {
        trigger: el,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.6,
        invalidateOnRefresh: true,
      },
    });
  });

  return (
    <section
      ref={rootRef}
      id="gallery"
      className="relative h-[200svh] bg-white text-nexr-ink lg:h-[220svh]"
    >
      <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden pb-12 pt-[96px] lg:pb-16 lg:pt-[112px]">
        <div className="mx-auto w-full max-w-page px-inset">
          <div data-apple-rise className="max-w-[44rem] overflow-hidden">
            <Label>{gallery.eyebrow}</Label>
            <div data-mask-line className="will-change-transform">
              <GradientHeading as="h2" text={gallery.headline} gradientWords={2} className="type-h1 tracking-[-0.03em]" />
            </div>
          </div>
        </div>

        <div className="mt-6 pl-inset lg:mt-8 lg:px-0 lg:pl-[max(24px,calc((100vw-1360px)/2+24px))]">
          <div
            ref={trackRef}
            className="flex w-max items-end gap-5 pr-8 lg:gap-7 lg:pr-16 will-change-transform"
          >
            {gallery.items.map((item, idx) => (
              <figure
                key={item.caption}
                className={`shrink-0 overflow-hidden rounded-[14px] border border-nexr-studio-border bg-nexr-studio-light ${
                  idx % 2 === 0 ? "w-[74vw] sm:w-[44vw] lg:w-[28vw]" : "w-[66vw] sm:w-[38vw] lg:w-[21vw]"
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
