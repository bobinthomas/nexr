"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ABOUT, type Leader } from "@/content/pages/about";
import { useScrollMotion, type MotionApi } from "@/lib/motion";
import TopoLines from "../TopoLines";
import GradientHeading from "../GradientHeading";

function maskedReveal(root: HTMLElement | null, gsap: MotionApi["gsap"]) {
  if (!root) return;
  root.querySelectorAll<HTMLElement>("[data-mask-line]").forEach((el, idx) => {
    gsap.fromTo(
      el,
      { yPercent: 108 },
      {
        yPercent: 0,
        duration: 0.95,
        delay: (idx % 4) * 0.06,
        ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 88%", once: true },
      }
    );
  });
}

/* 01. Full-viewport editorial hero + introduction strip */
export function V2AboutHero() {
  const heroRef = useRef<HTMLElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const { hero } = ABOUT;

  useScrollMotion(heroRef, ({ gsap }) => {
    const el = heroRef.current;
    if (!el) return;

    const lines = el.querySelectorAll<HTMLElement>("[data-hero-line]");
    if (lines.length > 0) {
      gsap.fromTo(
        lines,
        { yPercent: 112 },
        { yPercent: 0, duration: 1.05, stagger: 0.11, ease: "power3.out", clearProps: "transform" }
      );
    }

    const lead = el.querySelector<HTMLElement>("[data-hero-lead]");
    if (lead) {
      gsap.fromTo(
        lead,
        { yPercent: 40, opacity: 0.2 },
        { yPercent: 0, opacity: 1, duration: 0.95, delay: 0.25, ease: "power3.out" }
      );
    }

    const media = el.querySelector<HTMLElement>("[data-hero-media]");
    if (media) {
      gsap.fromTo(
        media,
        { scale: 1.15, yPercent: -6 },
        {
          scale: 1,
          yPercent: 6,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: 1 },
        }
      );
    }
  });

  useScrollMotion(stripRef, ({ gsap }) => maskedReveal(stripRef.current, gsap));

  const headlineLines = ["Electro-Optics", "for the", "AI Era."];

  return (
    <>
      <section
        ref={heroRef}
        className="relative flex min-h-[80svh] flex-col justify-center overflow-hidden border-b border-nexr-studio-border bg-white pb-24 pt-[136px] text-nexr-ink lg:pb-28 lg:pt-[160px]"
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
          <TopoLines opacity={0.22} />
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/85 to-transparent" />
        </div>
        <div className="relative z-10 mx-auto w-full max-w-page px-inset">
          <div className="max-w-[46rem]">
            <h1 className="type-h1 tracking-[0.02em] text-nexr-ink">
              <span className="block overflow-hidden pb-1">
                <span data-hero-line className="block will-change-transform">
                  Electro-Optics for the{" "}
                  <span className="text-nexr-accent-ink">AI Era.</span>
                </span>
              </span>
            </h1>
            <div aria-hidden="true" className="my-6 h-0.5 w-8 bg-nexr-accent-bright" />
            <div className="overflow-hidden">
              <p data-hero-lead className="type-body-lg max-w-[48ch] text-nexr-ink-2">
                {hero.lead}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction strip */}
      <div ref={stripRef} className="border-t border-nexr-hairline bg-nexr-slate-dark py-16 text-nexr-text lg:py-20">
        <div className="mx-auto max-w-page px-inset">
          <div className="overflow-hidden">
            {hero.body.map((p) => (
              <p
                key={p}
                data-mask-line
                className="type-h3 max-w-[46ch] border-l border-nexr-accent-bright pl-6 text-nexr-text-2 will-change-transform"
              >
                {p}
              </p>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

/* 02. Our Foundation: two parents, equal billing */
export function V2AboutFoundation() {
  const rootRef = useRef<HTMLElement>(null);
  const { foundation } = ABOUT;

  useScrollMotion(rootRef, ({ gsap, desktop }) => {
    maskedReveal(rootRef.current, gsap);
    const reticle = rootRef.current?.querySelector<HTMLElement>("[data-v2-reticle]");
    if (reticle) {
      gsap.to(reticle, {
        scale: 1.18,
        duration: 1.6,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
      gsap.to(reticle, {
        rotate: "+=90",
        duration: 0.45,
        repeat: -1,
        repeatDelay: 1.5,
        ease: "power3.out",
      });
    }
    const beams = rootRef.current?.querySelectorAll<HTMLElement>("[data-join-beam]");
    beams?.forEach((beam) => {
      gsap.fromTo(
        beam,
        desktop ? { scaleY: 0.2, opacity: 0.4 } : { scaleX: 0.2, opacity: 0.4 },
        {
          ...(desktop ? { scaleY: 1 } : { scaleX: 1 }),
          opacity: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: beam, start: "top 88%", end: "top 50%", scrub: 1 },
        }
      );
    });
  });

  const foundationImages = [
    { src: "/images/v2/foundation-netrx.webp", alt: "netrX Systems electro-optical system" },
    { src: "/images/v2/foundation-rayonix.webp", alt: "Rayonix defence tactical optics" },
  ];

  return (
    <section ref={rootRef} id="foundation" className="bg-white py-0 text-nexr-ink">
      <div className="mx-auto max-w-page px-inset">
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Heading (2 lines) + thin animated reticle line + dark closing statement */}
          <div className="flex flex-col justify-start py-16 lg:col-span-5 lg:py-24">
            <div className="overflow-hidden">
              <div data-mask-line className="will-change-transform">
                <GradientHeading
                  as="h2"
                  text={foundation.headline}
                  gradientWords={2}
                  className="text-[clamp(34px,3.2vw,48px)] font-semibold leading-[1.08] tracking-[-0.03em]"
                />
              </div>
            </div>

            <div aria-hidden="true" className="my-6 flex items-center gap-3">
              <span data-join-beam className="h-px flex-1 origin-left bg-nexr-accent-bright" />
              <span data-v2-reticle className="inline-flex h-6 w-6 shrink-0 items-center justify-center text-nexr-accent-bright will-change-transform">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.3} strokeLinecap="round" className="h-5 w-5">
                  <path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3" />
                  <circle cx="12" cy="12" r="4.5" />
                  <circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none" />
                  <path d="M12 5v2M12 17v2M5 12h2M17 12h2" />
                </svg>
              </span>
              <span data-join-beam className="h-px flex-1 origin-right bg-nexr-accent-bright" />
            </div>

            <div className="overflow-hidden">
              <p data-mask-line className="type-body-lg max-w-[38ch] font-medium text-nexr-ink will-change-transform">
                {foundation.closing}
              </p>
            </div>
          </div>

          {/* Right: Flush 2x2 checkerboard (no gap, no radius, no duotone, natural color) */}
          <div className="grid gap-0 lg:col-span-7">
            {foundation.parents.map((parent, i) => {
              const img = foundationImages[i];
              const isSecond = i === 1;
              return (
                <article
                  key={parent.name}
                  data-parent
                  className="grid items-center gap-0 sm:grid-cols-2"
                >
                  <div
                    className={`nexr-duotone-blue relative aspect-[4/5] w-full overflow-hidden bg-nexr-studio-light ${
                      isSecond ? "sm:order-2" : ""
                    }`}
                  >
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      sizes="(min-width: 1024px) 28vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                  <div className={`px-6 py-8 lg:px-10 ${isSecond ? "sm:order-1" : ""}`}>
                    <div className="overflow-hidden">
                      <h3 data-mask-line className="type-h3 font-semibold tracking-[-0.02em] text-nexr-ink will-change-transform">
                        {parent.name}
                      </h3>
                    </div>
                    <p className="type-eyebrow mt-2 text-nexr-ink-muted">{parent.focus}</p>
                    <div className="mt-4 overflow-hidden">
                      <p data-mask-line className="type-small max-w-[34ch] text-nexr-ink-2 will-change-transform">
                        {parent.body}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/* 03. Vision & Purpose (Horizontal stacked rows) */
export function V2AboutVisionMission() {
  const rootRef = useRef<HTMLElement>(null);
  const { vision, mission } = ABOUT;

  useScrollMotion(rootRef, ({ gsap }) => maskedReveal(rootRef.current, gsap));

  return (
    <section
      ref={rootRef}
      id="vision-mission"
      className="border-t border-nexr-studio-border bg-nexr-studio-light py-20 text-nexr-ink lg:py-28"
    >
      <div className="mx-auto max-w-page divide-y divide-nexr-studio-border px-inset">
        {[vision, mission].map((item, i) => {
          const isPurpose = i === 1;
          return (
            <div key={item.title} className={isPurpose ? "pt-14" : "pb-14"}>
              <div className={`flex items-baseline gap-4 ${isPurpose ? "flex-row-reverse" : ""}`}>
                <div className="shrink-0 overflow-hidden">
                  <div data-mask-line className="will-change-transform">
                    <GradientHeading as="h2" text={item.title} gradientWords={2} className="type-h1 tracking-[-0.03em]" />
                  </div>
                </div>
                <span aria-hidden="true" className="h-px flex-1 bg-nexr-accent-bright/45" />
              </div>
              <div className="mt-6 grid lg:grid-cols-12">
                <div className={`overflow-hidden lg:col-span-6 ${isPurpose ? "lg:col-start-1" : "lg:col-start-6"}`}>
                  <p data-mask-line className="type-body-lg max-w-[44ch] text-nexr-ink-2 will-change-transform">
                    {item.body}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* 04. Pinned Storytelling Section (sticky 280svh track, 3 cross-fading frames, vertical progress hairline) */
export function V2AboutStorytelling() {
  const rootRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const activeIdxRef = useRef(0);
  const { storytelling } = ABOUT;

  useScrollMotion(rootRef, ({ gsap }) => {
    const el = rootRef.current;
    if (!el) return;

    const hairline = el.querySelector<HTMLElement>("[data-story-hairline]");
    const frames = Array.from(el.querySelectorAll<HTMLElement>("[data-story-frame]"));
    const imgs = Array.from(el.querySelectorAll<HTMLElement>("[data-story-img]"));

    if (frames.length === 3) {
      gsap.set(frames[0], { opacity: 1 });
      gsap.set(frames.slice(1), { opacity: 0 });
      if (hairline) gsap.set(hairline, { scaleY: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.2,
          onUpdate: (self) => {
            const p = self.progress;
            const next = p < 0.33 ? 0 : p < 0.66 ? 1 : 2;
            if (next !== activeIdxRef.current) {
              activeIdxRef.current = next;
              setActiveIndex(next);
            }
          },
        },
      });

      if (hairline) {
        tl.fromTo(hairline, { scaleY: 0 }, { scaleY: 1, ease: "none", duration: 2 }, 0);
      }
      imgs.forEach((img) => {
        tl.fromTo(img, { yPercent: -8 }, { yPercent: 8, ease: "none", duration: 2 }, 0);
      });
      tl.to(frames[0], { opacity: 0, duration: 0.4, ease: "power2.inOut" }, 0.52);
      tl.to(frames[1], { opacity: 1, duration: 0.4, ease: "power2.inOut" }, 0.52);
      tl.to(frames[1], { opacity: 0, duration: 0.4, ease: "power2.inOut" }, 1.24);
      tl.to(frames[2], { opacity: 1, duration: 0.4, ease: "power2.inOut" }, 1.24);
    }
  });

  const jumpToFrame = (idx: number) => {
    const el = rootRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const sectionTop = window.scrollY + rect.top;
    const scrollable = Math.max(0, el.offsetHeight - window.innerHeight);
    const ratios = [0.05, 0.5, 0.92];
    window.scrollTo({
      top: sectionTop + scrollable * (ratios[idx] ?? 0),
      behavior: "smooth",
    });
  };

  const activeFrame = storytelling.frames[activeIndex] ?? storytelling.frames[0];

  return (
    <section
      ref={rootRef}
      id="storytelling"
      className="relative h-[230svh] border-t border-nexr-hairline bg-nexr-canvas text-nexr-text md:h-[260svh]"
    >
      <div className="sticky top-0 flex h-[100svh] items-center overflow-hidden">
        <div className="mx-auto grid w-full max-w-page items-center gap-6 px-inset lg:grid-cols-12 lg:gap-12">
          {/* Left: Progress hairline + Active caption */}
          <div className="flex gap-4 lg:col-span-5 lg:gap-6">
            <div aria-hidden="true" className="relative w-px shrink-0 bg-nexr-hairline">
              <span
                data-story-hairline
                className="absolute inset-0 origin-top bg-nexr-accent-bright will-change-transform"
              />
            </div>

            <div className="flex flex-col justify-between">
              <div key={activeFrame.index} className="space-y-3 lg:space-y-5">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-nexr-accent-bright">
                  {activeFrame.index} · {activeFrame.tag}
                </p>
                <h2 className="type-h1 tracking-[-0.03em] text-nexr-text">{activeFrame.title}</h2>
                <p className="type-body-lg max-w-[38ch] text-nexr-text-2">{activeFrame.caption}</p>
              </div>

              <div className="mt-6 flex items-center gap-3 font-mono text-xs text-nexr-text-2 lg:mt-10">
                {storytelling.frames.map((f, idx) => (
                  <button
                    key={f.index}
                    type="button"
                    onClick={() => jumpToFrame(idx)}
                    aria-label={`Jump to ${f.title}`}
                    className={`rounded-full border px-3 py-1 transition-colors ${
                      idx === activeIndex
                        ? "border-nexr-accent-bright bg-nexr-accent-bright/15 text-nexr-accent-bright"
                        : "border-nexr-hairline text-nexr-text-2 hover:border-nexr-accent-bright/50 hover:text-nexr-text"
                    }`}
                  >
                    {f.index}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right: 3 cross-fading visual frames with scrubbed parallax */}
          <div className="lg:col-span-7">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[14px] border border-nexr-hairline bg-nexr-slate-dark">
              {storytelling.frames.map((frame, idx) => (
                <div
                  key={frame.index}
                  data-story-frame
                  className={`absolute inset-0 overflow-hidden ${
                    idx === 0 ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <div data-story-img className="nexr-duotone-blue relative h-[118%] w-full -top-[9%] will-change-transform">
                    <Image
                      src={frame.image}
                      alt={frame.title}
                      fill
                      sizes="(min-width: 1024px) 55vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* 05. Horizontal Scrub Gallery (4 asymmetric image cards on sticky track) */
export function V2AboutGallery() {
  const rootRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const { gallery } = ABOUT;

  useScrollMotion(rootRef, ({ gsap }) => {
    const el = rootRef.current;
    const track = trackRef.current;
    if (!el || !track) return;

    maskedReveal(el, gsap);

    const imgs = el.querySelectorAll<HTMLElement>("[data-gallery-img]");
    imgs.forEach((img) => {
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
      className="relative h-[200svh] border-t border-nexr-studio-border bg-white text-nexr-ink lg:h-[220svh]"
    >
      <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden">
        <div className="mx-auto w-full max-w-page px-inset">
          <div className="overflow-hidden">
            <div data-mask-line className="will-change-transform">
              <GradientHeading as="h2" text={gallery.headline} gradientWords={1} className="type-h1 tracking-[-0.03em]" />
            </div>
          </div>
        </div>

        <div className="mt-8 pl-inset lg:mt-12 lg:px-0 lg:pl-[max(24px,calc((100vw-1360px)/2+24px))]">
          <div
            ref={trackRef}
            className="flex w-max items-end gap-5 pr-8 lg:gap-8 lg:pr-16 will-change-transform"
          >
            {gallery.cards.map((card) => (
              <figure
                key={card.index}
                className={`group shrink-0 overflow-hidden rounded-[14px] border border-nexr-studio-border bg-nexr-studio-light ${card.widthClass}`}
              >
                <div className={`nexr-duotone-blue relative w-full overflow-hidden ${card.aspect}`}>
                  <div data-gallery-img className="relative h-[118%] w-full -top-[9%] will-change-transform">
                    <Image
                      src={card.image}
                      alt={card.title}
                      fill
                      sizes="(min-width: 1024px) 36vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                </div>
                <figcaption className="flex items-center justify-between border-t border-nexr-studio-border px-5 py-4">
                  <span className="type-small font-medium text-nexr-ink">{card.title}</span>
                  <span className="font-mono text-xs text-nexr-accent-ink">{card.index}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* 06. Leadership */
export function V2AboutLeadership() {
  const rootRef = useRef<HTMLElement>(null);
  const { leadership } = ABOUT;

  useScrollMotion(rootRef, ({ gsap, desktop }) => {
    maskedReveal(rootRef.current, gsap);
    const reticle = rootRef.current?.querySelector<HTMLElement>("[data-v2-reticle]");
    if (reticle) {
      gsap.to(reticle, {
        scale: 1.18,
        duration: 1.6,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
      gsap.to(reticle, {
        rotate: "+=90",
        duration: 0.45,
        repeat: -1,
        repeatDelay: 1.5,
        ease: "power3.out",
      });
    }
    rootRef.current?.querySelectorAll<HTMLElement>("[data-leader-group]").forEach((group) => {
      const cards = group.querySelectorAll<HTMLElement>("[data-leader-card]");
      gsap.fromTo(
        cards,
        { y: 28, opacity: 0.25 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: desktop ? 0.08 : 0,
          ease: "power3.out",
          scrollTrigger: { trigger: group, start: "top 82%", once: true },
        }
      );
    });
  });

  return (
    <section ref={rootRef} id="leadership" className="border-t border-nexr-hairline bg-nexr-slate-dark py-20 text-nexr-text lg:py-28">
      <div className="mx-auto max-w-page px-inset">
        <div className="grid items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="overflow-hidden">
              <div data-mask-line className="will-change-transform">
                <GradientHeading
                  as="h2"
                  text={leadership.headline}
                  tone="dark"
                  gradientWords={3}
                  className="type-h1 max-w-[18ch] tracking-[-0.03em]"
                />
              </div>
            </div>
          </div>
          <div className="overflow-hidden lg:col-span-5">
            <p data-mask-line className="type-body-lg text-nexr-text-2 will-change-transform">
              {leadership.intro}
            </p>
          </div>
        </div>

        {leadership.groups.map((group) => (
          <div key={group.title} data-leader-group className="mt-14 lg:mt-20">
            <div className="flex items-center gap-4 border-b border-nexr-hairline pb-4">
              <h3 className="type-h3 tracking-[-0.03em] text-nexr-text">{group.title}</h3>
            </div>
            <ul className={`mt-6 grid gap-5 sm:grid-cols-2 ${group.leaders.length > 2 ? "lg:grid-cols-4" : ""}`}>
              {group.leaders.map((leader) => (
                <LeaderCard key={leader.name} {...leader} wide={group.leaders.length <= 2} />
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

function initials(name: string) {
  return name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2);
}

function LeaderCard({ name, role, organisation, bio, wide }: Leader & { wide: boolean }) {
  return (
    <li
      data-leader-card
      className="group flex flex-col rounded-[14px] border border-nexr-hairline bg-nexr-slate-card p-7 transition-colors duration-300 ease-nexr hover:border-nexr-accent-bright/60"
    >
      <div className="flex items-start justify-between gap-4">
        <span
          aria-hidden="true"
          className="type-small flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-nexr-hairline font-mono text-nexr-text transition-colors duration-300 ease-nexr group-hover:border-nexr-accent-bright"
        >
          {initials(name)}
        </span>
        {organisation ? (
          <span className="type-eyebrow text-right text-nexr-text-2">{organisation}</span>
        ) : null}
      </div>
      <p className={`type-h3 tracking-[-0.03em] text-nexr-text ${wide ? "mt-8" : "mt-6"}`}>{name}</p>
      <p className="type-small mt-2 text-nexr-text-2">{role}</p>
      <div
        aria-hidden="true"
        className="my-5 h-px w-8 bg-nexr-hairline transition-colors duration-300 ease-nexr group-hover:bg-nexr-accent-bright"
      />
      <p className={`text-nexr-text-2 ${wide ? "type-body max-w-[52ch]" : "type-small"}`}>{bio}</p>
    </li>
  );
}
