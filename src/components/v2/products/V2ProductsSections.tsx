"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { PRODUCTS_V2, type ProductFamily } from "@/content/pages/products";
import { useScrollMotion } from "@/lib/motion";
import GradientHeading from "../GradientHeading";
import V2PageHero, { riseAll } from "../V2PageHero";

export function V2ProductsHero() {
  const { hero, portfolio } = PRODUCTS_V2;
  return (
    <V2PageHero eyebrow={hero.eyebrow} headline={hero.headline} lead={hero.lead} gradientWords={3}>
      <div className="mt-8 flex flex-wrap items-center gap-2.5">
        {portfolio.items.map((item) => (
          <a
            key={item.slug}
            href={`#${item.slug}`}
            className="type-small inline-flex items-center rounded-full border border-nexr-studio-border bg-white px-4 py-2 font-medium text-nexr-ink-2 transition-colors hover:border-nexr-accent-bright/60 hover:text-nexr-ink"
          >
            <span>{item.title}</span>
          </a>
        ))}
      </div>
    </V2PageHero>
  );
}

const HEADER_IMAGES: Record<string, string> = {
  tactical: "/images/v2/products/header-tactical.webp",
  payloads: "/images/v2/products/header-payloads.webp",
  surveillance: "/images/v2/products/header-surveillance.webp",
  "laser-systems": "/images/v2/products/header-laser-systems.webp",
};

type ActiveModal = {
  category: string;
  family: ProductFamily;
  index: number;
};

export function V2ProductPortfolio() {
  const rootRef = useRef<HTMLElement>(null);
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const [hoveredFamilyIdx, setHoveredFamilyIdx] = useState(0);
  const [modal, setModal] = useState<ActiveModal | null>(null);
  const [isClosing, setIsClosing] = useState(false);
  const closeTimerRef = useRef<number | null>(null);
  const headerRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const pendingAnchorRef = useRef<{ idx: number; top: number } | null>(null);
  const { portfolio } = PRODUCTS_V2;

  useLayoutEffect(() => {
    const pending = pendingAnchorRef.current;
    if (!pending) return;
    pendingAnchorRef.current = null;
    const targetBtn = headerRefs.current[pending.idx];
    if (!targetBtn) return;
    const delta = targetBtn.getBoundingClientRect().top - pending.top;
    if (Math.abs(delta) > 0.5) {
      window.scrollBy(0, delta);
    }
  }, [openIdx]);

  const closeModal = useCallback(() => {
    if (isClosing || !modal) return;
    setIsClosing(true);
    closeTimerRef.current = window.setTimeout(() => {
      setModal(null);
      setIsClosing(false);
    }, 240);
  }, [isClosing, modal]);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current !== null) window.clearTimeout(closeTimerRef.current);
    };
  }, []);

  useScrollMotion(rootRef, ({ gsap }) => {
    const el = rootRef.current;
    if (!el) return;

    el.querySelectorAll<HTMLElement>("[data-section-mask]").forEach((node) => {
      gsap.fromTo(
        node,
        { yPercent: 108 },
        {
          yPercent: 0,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: {
            trigger: node,
            start: "top 92%",
            end: "bottom top",
            toggleActions: "play reverse play reverse",
            invalidateOnRefresh: true,
          },
        }
      );
    });

    el.querySelectorAll<HTMLElement>("[data-bento-card]").forEach((card, idx) => {
      gsap.fromTo(
        card,
        { y: 28, opacity: 0.2 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          delay: (idx % 4) * 0.05,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 92%",
            once: true,
          },
        }
      );
    });
  });

  useEffect(() => {
    const syncHash = () => {
      const hash = window.location.hash.replace("#", "");
      if (!hash) return;
      const idx = portfolio.items.findIndex((item) => item.slug === hash);
      if (idx !== -1) {
        setOpenIdx(idx);
        setHoveredFamilyIdx(0);
      }
    };
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, [portfolio.items]);

  useEffect(() => {
    if (!modal) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeModal();
      } else if (e.key === "ArrowRight" && modal.family.images.length > 1) {
        setModal((m) =>
          m ? { ...m, index: (m.index + 1) % m.family.images.length } : null
        );
      } else if (e.key === "ArrowLeft" && modal.family.images.length > 1) {
        setModal((m) =>
          m
            ? { ...m, index: (m.index - 1 + m.family.images.length) % m.family.images.length }
            : null
        );
      }
    };

    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [modal, closeModal]);

  const openFamily = (category: string, family: ProductFamily) => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setIsClosing(false);
    setModal({ category, family, index: 0 });
  };

  const activeImg = modal ? modal.family.images[modal.index] ?? modal.family.images[0] : null;

  return (
    <section ref={rootRef} id="portfolio" className="bg-white py-20 text-nexr-ink lg:py-28">
      <div className="mx-auto max-w-page px-inset">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="overflow-hidden">
            <div data-section-mask className="will-change-transform">
              <GradientHeading as="h2" text={portfolio.eyebrow} gradientWords={1} className="type-h1 tracking-[-0.03em]" />
            </div>
          </div>
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-nexr-ink-2">
            Click any product family to view full image
          </p>
        </div>

        {/* Vertical Accordion of Categories + Horizontal Hover Accordion inside */}
        <div style={{ overflowAnchor: "none" }} className="mt-10 flex flex-col gap-3">
          {portfolio.items.map((item, idx) => {
            const isOpen = openIdx === idx;
            const headerImg = HEADER_IMAGES[item.slug] ?? item.image;
            const activeFamilyIdx = Math.min(hoveredFamilyIdx, item.families.length - 1);

            return (
              <div
                key={item.slug}
                id={item.slug}
                data-bento-card
                className="scroll-mt-28 overflow-hidden rounded-[14px] border border-nexr-studio-border bg-white will-change-transform"
              >
                {/* Accordion Header Bar with category image */}
                <button
                  ref={(el) => {
                    headerRefs.current[idx] = el;
                  }}
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => {
                    const btn = headerRefs.current[idx];
                    if (btn) {
                      pendingAnchorRef.current = { idx, top: btn.getBoundingClientRect().top };
                    }
                    setOpenIdx((prev) => (prev === idx ? null : idx));
                    setHoveredFamilyIdx(0);
                  }}
                  className="group relative flex min-h-[112px] w-full items-center justify-between overflow-hidden px-6 py-5 text-left transition-all lg:min-h-[124px] lg:px-8"
                >
                  <div aria-hidden="true" className="nexr-duotone-blue pointer-events-none absolute inset-0">
                    <Image
                      src={headerImg}
                      alt=""
                      fill
                      sizes="100vw"
                      className="object-cover object-center transition-transform duration-700 ease-nexr group-hover:scale-105"
                    />
                  </div>
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-r from-nexr-canvas/90 via-nexr-canvas/55 to-nexr-canvas/25"
                  />

                  <div className="relative z-10 pr-4">
                    <h3 className="type-h2 tracking-[-0.02em] text-white">{item.title}</h3>
                    <p className="type-small mt-1.5 max-w-[60ch] text-nexr-text-2">{item.body}</p>
                  </div>

                  <div className="relative z-10 flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-white/30 bg-nexr-slate-dark/60 font-mono text-sm text-white backdrop-blur-sm"
                    >
                      {isOpen ? "−" : "+"}
                    </span>
                  </div>
                </button>

                {/* Expanded Panel: Horizontal Hover Accordion of Product Families */}
                {isOpen ? (
                  <div className="border-t border-nexr-studio-border bg-white">
                    <div className="flex flex-col divide-y divide-nexr-studio-border lg:h-[460px] lg:flex-row lg:divide-x lg:divide-y-0">
                      {item.families.map((family, fIdx) => {
                        const isExpanded = fIdx === activeFamilyIdx;
                        const hasImages = family.images.length > 0;
                        const cover = hasImages ? family.images[0] : null;
                        const num = String(fIdx + 1).padStart(2, "0");

                        return (
                          <div
                            key={family.name}
                            onMouseEnter={() => setHoveredFamilyIdx(fIdx)}
                            onClick={() => {
                              setHoveredFamilyIdx(fIdx);
                              if (hasImages && isExpanded) {
                                openFamily(item.title, family);
                              }
                            }}
                            className={`relative flex cursor-pointer flex-col justify-between overflow-hidden transition-[flex-grow] duration-500 ease-nexr ${
                              isExpanded
                                ? "min-h-[280px] bg-nexr-slate-dark p-6 text-nexr-text lg:min-h-0 lg:flex-[2.4] lg:p-8"
                                : "bg-white p-5 text-nexr-ink hover:bg-nexr-studio-light lg:flex-1 lg:p-6"
                            }`}
                          >
                            {/* Full-bleed duotone background image when expanded */}
                            {isExpanded && cover ? (
                              <>
                                <div aria-hidden="true" className="nexr-duotone-blue pointer-events-none absolute inset-0 z-0">
                                  <Image
                                    src={cover.src}
                                    alt=""
                                    fill
                                    sizes="(min-width: 1024px) 40vw, 100vw"
                                    className="object-cover object-center"
                                  />
                                </div>
                                <div
                                  aria-hidden="true"
                                  className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-t from-nexr-canvas/90 via-nexr-canvas/35 to-nexr-canvas/30"
                                />
                              </>
                            ) : null}

                            {/* Top index indicator */}
                            <div className="relative z-10 flex items-center justify-between gap-2">
                              <div className="flex items-center gap-2.5">
                                <span
                                  aria-hidden="true"
                                  className={`h-[2px] w-4 transition-colors ${
                                    isExpanded ? "bg-nexr-accent-bright" : "bg-nexr-accent-ink/40"
                                  }`}
                                />
                                <span
                                  className={`font-mono text-xs font-semibold ${
                                    isExpanded ? "text-nexr-text" : "text-nexr-ink-2"
                                  }`}
                                >
                                  {num}
                                </span>
                              </div>

                              {isExpanded && hasImages ? (
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    openFamily(item.title, family);
                                  }}
                                  className="rounded-full border border-nexr-hairline bg-nexr-slate-dark/80 px-3 py-1 font-mono text-[11px] text-nexr-accent-bright backdrop-blur-sm transition-colors hover:border-nexr-accent-bright hover:bg-nexr-accent-bright hover:text-nexr-ink"
                                >
                                  Expand ↗
                                </button>
                              ) : null}
                            </div>

                            {/* Compact card center visual (only when NOT expanded) */}
                            {!isExpanded ? (
                              <div className="relative my-4 flex min-h-[140px] flex-1 items-center justify-center overflow-hidden lg:min-h-0">
                                {cover ? (
                                  <div className="relative h-full min-h-[140px] w-full">
                                    <Image
                                      src={cover.src}
                                      alt={cover.alt}
                                      fill
                                      sizes="(min-width: 1024px) 16vw, 80vw"
                                      className="object-contain opacity-85 transition-transform duration-500 ease-nexr group-hover:scale-105"
                                    />
                                  </div>
                                ) : (
                                  <span className="rounded-full border border-current/20 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] opacity-60">
                                    {portfolio.comingSoonLabel}
                                  </span>
                                )}
                              </div>
                            ) : !cover ? (
                              <div className="relative z-10 flex flex-1 items-center justify-center">
                                <span className="rounded-full border border-white/25 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-nexr-text-2">
                                  {portfolio.comingSoonLabel}
                                </span>
                              </div>
                            ) : null}

                            {/* Bottom title only (no duplicate description) */}
                            <div className="relative z-10">
                              <h4
                                className={`font-semibold tracking-[-0.02em] ${
                                  isExpanded ? "type-h3 text-white" : "type-body text-nexr-ink"
                                }`}
                              >
                                {family.name}
                              </h4>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>

      {/* Full-colour Image Popup Lightbox with entrance, exit & image-swap animations */}
      {modal && activeImg ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={modal.family.name}
          onClick={closeModal}
          className={`fixed inset-0 z-[80] flex items-center justify-center bg-nexr-canvas/85 p-4 backdrop-blur-md sm:p-8 ${
            isClosing ? "nexr-backdrop-out" : "nexr-backdrop-in"
          }`}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`relative flex w-full max-w-[56rem] flex-col overflow-hidden rounded-[20px] border border-nexr-hairline bg-nexr-slate-dark text-nexr-text shadow-2xl will-change-transform ${
              isClosing ? "nexr-modal-out" : "nexr-modal-in"
            }`}
          >
            <div className="flex items-start justify-between gap-4 border-b border-nexr-hairline px-6 py-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-nexr-accent-bright">
                  {modal.category}
                </p>
                <h3 className="type-h3 mt-0.5 text-nexr-text">{modal.family.name}</h3>
              </div>
              <div className="flex items-center gap-3">
                {modal.family.images.length > 1 ? (
                  <span className="font-mono text-xs text-nexr-text-2">
                    {modal.index + 1} / {modal.family.images.length}
                  </span>
                ) : null}
                <button
                  type="button"
                  aria-label="Close image popup"
                  onClick={closeModal}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-nexr-hairline text-nexr-text transition-colors hover:border-nexr-accent-bright hover:text-nexr-accent-bright"
                >
                  ✕
                </button>
              </div>
            </div>

            <div className="relative aspect-[16/10] w-full overflow-hidden bg-white">
              <div key={activeImg.src} className="nexr-img-swap relative h-full w-full will-change-transform">
                <Image
                  src={activeImg.src}
                  alt={activeImg.alt}
                  fill
                  sizes="(min-width: 1024px) 56rem, 100vw"
                  className="object-contain p-4"
                />
              </div>

              {modal.family.images.length > 1 ? (
                <>
                  <button
                    type="button"
                    aria-label="Previous image"
                    onClick={() =>
                      setModal((m) =>
                        m
                          ? { ...m, index: (m.index - 1 + m.family.images.length) % m.family.images.length }
                          : null
                      )
                    }
                    className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-nexr-studio-border bg-nexr-slate-dark/85 font-mono text-sm text-nexr-text backdrop-blur-sm transition-colors hover:border-nexr-accent-bright hover:text-nexr-accent-bright"
                  >
                    ←
                  </button>
                  <button
                    type="button"
                    aria-label="Next image"
                    onClick={() =>
                      setModal((m) =>
                        m ? { ...m, index: (m.index + 1) % m.family.images.length } : null
                      )
                    }
                    className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-nexr-studio-border bg-nexr-slate-dark/85 font-mono text-sm text-nexr-text backdrop-blur-sm transition-colors hover:border-nexr-accent-bright hover:text-nexr-accent-bright"
                  >
                    →
                  </button>
                </>
              ) : null}
            </div>

            {modal.family.images.length > 1 ? (
              <div className="flex items-center justify-center gap-3 border-t border-nexr-hairline bg-nexr-bg-2 px-6 py-4">
                {modal.family.images.map((img, i) => (
                  <button
                    key={img.src}
                    type="button"
                    aria-label={`View image ${i + 1}`}
                    onClick={() => setModal((m) => (m ? { ...m, index: i } : null))}
                    className={`relative h-14 w-14 overflow-hidden rounded-[8px] border-2 bg-white transition-all ${
                      i === modal.index
                        ? "border-nexr-accent-bright opacity-100"
                        : "border-transparent opacity-60 hover:opacity-100"
                    }`}
                  >
                    <Image src={img.src} alt={img.alt} fill sizes="56px" className="object-cover" />
                  </button>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      ) : null}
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
          className="type-h1 mx-auto max-w-[20ch] tracking-[-0.03em]"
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
