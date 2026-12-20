"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ABOUT, type Leader } from "@/content/pages/about";
import { loadGsap, prefersReducedMotion, useScrollMotion } from "@/lib/motion";

type GroupData = {
  title: string;
  subtitle?: string;
  leaders: readonly Leader[];
};

function SpotlightRow({ group, rowIndex }: { group: GroupData; rowIndex: number }) {
  const rowRef = useRef<HTMLElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const hasMountedRef = useRef(false);

  const count = group.leaders.length;
  const active = group.leaders[activeIdx] ?? group.leaders[0];
  const thumbnails = group.leaders.map((leader, idx) => ({ leader, idx }));

  // Scroll-triggered entrance for each spotlight row
  useScrollMotion(rowRef, ({ gsap }) => {
    const el = rowRef.current;
    if (!el) return;
    gsap.fromTo(
      el.querySelector("[data-spotlight-grid]"),
      { y: 36, opacity: 0.2 },
      {
        y: 0,
        opacity: 1,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 85%", once: true },
      }
    );
  });

  // Smooth click-triggered spotlight transition (portrait wipe/scale + copy slide/fade)
  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }
    if (prefersReducedMotion()) return;

    let cancelled = false;
    loadGsap().then(({ gsap }) => {
      if (cancelled) return;
      const portraitEl = portraitRef.current;
      const copyEl = copyRef.current;
      if (portraitEl) {
        gsap.fromTo(
          portraitEl,
          {
            clipPath: direction > 0 ? "inset(0 0 0 100%)" : "inset(0 100% 0 0)",
            scale: 1.08,
            opacity: 0.25,
          },
          {
            clipPath: "inset(0 0 0 0%)",
            scale: 1,
            opacity: 1,
            duration: 0.72,
            ease: "power3.out",
            clearProps: "clipPath",
          }
        );
      }
      if (copyEl) {
        gsap.fromTo(
          copyEl.querySelectorAll("[data-copy-step]"),
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            stagger: 0.06,
            ease: "power3.out",
          }
        );
      }
    });

    return () => {
      cancelled = true;
    };
  }, [activeIdx, direction]);

  const selectIndex = (nextIdx: number) => {
    const normalized = ((nextIdx % count) + count) % count;
    if (normalized === activeIdx) return;
    setDirection(normalized > activeIdx ? 1 : -1);
    setActiveIdx(normalized);
  };

  const handleNext = () => {
    setDirection(1);
    setActiveIdx((prev) => (prev + 1) % count);
  };

  const handlePrev = () => {
    setDirection(-1);
    setActiveIdx((prev) => (prev - 1 + count) % count);
  };

  const bgClass = rowIndex % 2 === 1 ? "bg-nexr-studio-light" : "bg-white";
  const counterLabel = `${String(activeIdx + 1).padStart(2, "0")} / ${String(count).padStart(2, "0")}`;

  return (
    <section
      ref={rowRef}
      aria-label={group.title}
      className={`border-t border-nexr-studio-border py-20 text-nexr-ink lg:py-28 ${bgClass}`}
    >
      <div
        data-spotlight-grid
        className="mx-auto grid max-w-page gap-10 px-inset will-change-transform lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)_minmax(0,1fr)] lg:items-stretch lg:gap-10 xl:gap-12"
      >
        {/* Left column: Counter, vertical group label & bottom-aligned thumbnails */}
        <div className="flex min-w-0 flex-col justify-between">
          <div className="flex items-start justify-between gap-6">
            <div>
              <p className="font-mono text-xs font-semibold tracking-[0.14em] text-nexr-ink-muted">
                {counterLabel}
              </p>
              <h2 className="type-h3 mt-3 tracking-[-0.03em] text-nexr-ink lg:hidden">
                {group.title}
              </h2>
            </div>

            <div className="hidden pr-2 pt-2 lg:flex lg:justify-end">
              <h2 className="whitespace-nowrap font-mono text-xs font-semibold uppercase tracking-[0.18em] text-nexr-ink-muted [writing-mode:vertical-rl] rotate-180">
                {group.title}
              </h2>
            </div>
          </div>

          {/* All member thumbnails (active highlighted in full colour; others grayscale) */}
          <div className="mt-10 lg:mt-0">
            <div className="grid max-w-[420px] grid-cols-4 gap-2.5 sm:gap-3">
              {thumbnails.map(({ leader, idx }) => {
                const isActive = idx === activeIdx;
                return (
                  <button
                    key={leader.name}
                    type="button"
                    aria-current={isActive ? "true" : undefined}
                    onClick={() => selectIndex(idx)}
                    aria-label={`View ${leader.name}`}
                    className={`group relative aspect-[3/4] w-full min-w-0 overflow-hidden rounded-[6px] border text-left transition-all duration-300 ease-nexr focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexr-accent-bright ${
                      isActive
                        ? "border-nexr-accent-bright ring-2 ring-nexr-accent-bright/40"
                        : "border-nexr-studio-border bg-nexr-studio-card hover:-translate-y-1 hover:border-nexr-accent-bright"
                    }`}
                  >
                    {leader.image ? (
                      <Image
                        src={leader.image}
                        alt={leader.name}
                        fill
                        sizes="(min-width: 1024px) 100px, 22vw"
                        className={`object-cover object-top transition-all duration-500 ease-nexr ${
                          isActive
                            ? "grayscale-0"
                            : "grayscale group-hover:scale-105 group-hover:grayscale-0"
                        }`}
                      />
                    ) : null}
                    <div
                      className={`pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-nexr-canvas/75 to-transparent p-1.5 transition-opacity duration-300 ${
                        isActive ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                      }`}
                    >
                      <span className="block truncate text-[10px] font-medium text-nexr-text">
                        {leader.name.split(" ")[0]}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Center column: Tall vertical full-colour spotlight portrait */}
        <div className="min-w-0">
          <div className="relative h-[440px] w-full overflow-hidden rounded-[6px] border border-nexr-studio-border bg-nexr-studio-card sm:h-[500px] lg:h-[560px]">
            <div
              key={active.name}
              ref={portraitRef}
              className="relative h-full w-full will-change-transform"
            >
              {active.image ? (
                <Image
                  src={active.image}
                  alt={active.name}
                  fill
                  sizes="(min-width: 1024px) 32vw, 100vw"
                  className="object-cover object-top"
                  priority={rowIndex === 0}
                />
              ) : null}
            </div>
          </div>
        </div>

        {/* Right column: Active name, role/org, editorial bio & NEXR blue circular arrow */}
        <div className="flex min-w-0 flex-col justify-between py-2 lg:py-8">
          <div ref={copyRef} className="space-y-4">
            <div data-copy-step className="will-change-transform">
              <h3 className="type-h2 tracking-[-0.03em] text-nexr-ink">{active.name}</h3>
              <p className="mt-2 font-mono text-xs uppercase tracking-[0.12em] text-nexr-accent-ink">
                {active.role}
                {active.organisation ? ` · ${active.organisation}` : ""}
              </p>
            </div>

            <div data-copy-step aria-hidden="true" className="h-px w-10 bg-nexr-accent-bright" />

            <p
              data-copy-step
              className="type-body-lg max-w-[34ch] text-nexr-ink-2 will-change-transform lg:text-[21px] lg:leading-[1.45]"
            >
              {active.bio}
            </p>
          </div>

          {count > 1 ? (
            <div className="mt-10 flex items-center gap-3 lg:mt-0">
              <button
                type="button"
                aria-label={`Next person in ${group.title}`}
                onClick={handleNext}
                className="flex h-14 w-14 items-center justify-center rounded-full bg-nexr-accent-bright font-mono text-lg font-semibold text-nexr-ink shadow-sm transition-transform duration-300 ease-nexr hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexr-accent"
              >
                →
              </button>
              <button
                type="button"
                aria-label={`Previous person in ${group.title}`}
                onClick={handlePrev}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-nexr-studio-border bg-white font-mono text-sm text-nexr-ink transition-colors hover:border-nexr-accent-bright hover:text-nexr-accent-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexr-accent"
              >
                ←
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}

export default function V2PeopleShowcase() {
  const { leadership } = ABOUT;

  return (
    <div id="leadership">
      {leadership.groups.map((group, idx) => (
        <SpotlightRow key={group.title} group={group} rowIndex={idx} />
      ))}
    </div>
  );
}
