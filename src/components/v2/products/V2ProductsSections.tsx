"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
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

type ActiveModal = {
  category: string;
  family: ProductFamily;
  index: number;
};

function FamilyButton({
  category,
  family,
  onOpen,
  comingSoonLabel,
}: {
  category: string;
  family: ProductFamily;
  onOpen: (category: string, family: ProductFamily) => void;
  comingSoonLabel: string;
}) {
  const hasImages = family.images.length > 0;
  const thumb = hasImages ? family.images[0] : null;

  if (!hasImages) {
    return (
      <div
        data-family-item
        className="flex items-center justify-between gap-3 rounded-[12px] border border-nexr-hairline/70 bg-nexr-bg-2/40 px-4 py-3 text-nexr-text-2 will-change-transform"
      >
        <div className="flex items-center gap-3">
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-nexr-hairline" />
          <span className="type-small">{family.name}</span>
        </div>
        <span className="shrink-0 rounded-full border border-nexr-hairline px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-nexr-muted">
          {comingSoonLabel}
        </span>
      </div>
    );
  }

  return (
    <button
      type="button"
      data-family-item
      onClick={() => onOpen(category, family)}
      className="group/fam flex w-full items-center justify-between gap-3 rounded-[12px] border border-nexr-hairline bg-nexr-bg-2/70 p-2.5 pr-4 text-left transition-colors duration-300 ease-nexr will-change-transform hover:border-nexr-accent-bright/70 hover:bg-nexr-bg-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexr-accent-bright"
    >
      <div className="flex min-w-0 items-center gap-3">
        <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-[8px] border border-nexr-hairline bg-white">
          <Image
            src={thumb!.src}
            alt={thumb!.alt}
            fill
            sizes="48px"
            className="object-cover transition-transform duration-500 ease-nexr group-hover/fam:scale-110"
          />
        </div>
        <div className="min-w-0">
          <span className="type-small block font-medium text-nexr-text transition-colors group-hover/fam:text-nexr-accent-bright">
            {family.name}
          </span>
          {family.images.length > 1 ? (
            <span className="font-mono text-[11px] text-nexr-muted">
              {family.images.length} images
            </span>
          ) : null}
        </div>
      </div>
      <span
        aria-hidden="true"
        className="shrink-0 font-mono text-xs text-nexr-accent-bright transition-transform duration-300 group-hover/fam:translate-x-0.5 group-hover/fam:-translate-y-0.5"
      >
        ↗
      </span>
    </button>
  );
}

export function V2ProductPortfolio() {
  const rootRef = useRef<HTMLElement>(null);
  const [modal, setModal] = useState<ActiveModal | null>(null);
  const [isClosing, setIsClosing] = useState(false);
  const closeTimerRef = useRef<number | null>(null);
  const { portfolio } = PRODUCTS_V2;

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

    // Heading masked reveal (enter + exit)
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

    // Each bento card: bidirectional entrance & exit + staggered inside-card choreography
    el.querySelectorAll<HTMLElement>("[data-bento-card]").forEach((card) => {
      const cover = card.querySelector<HTMLElement>("[data-card-cover]");
      const mask = card.querySelector<HTMLElement>("[data-card-mask]");
      const copy = card.querySelector<HTMLElement>("[data-card-copy]");
      const divider = card.querySelector<HTMLElement>("[data-card-divider]");
      const families = card.querySelectorAll<HTMLElement>("[data-family-item]");

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: card,
          start: "top 92%",
          end: "bottom top",
          toggleActions: "play reverse play reverse",
          invalidateOnRefresh: true,
        },
      });

      tl.fromTo(
        card,
        { y: 44, scale: 0.97, opacity: 0.15 },
        { y: 0, scale: 1, opacity: 1, duration: 0.72, ease: "power3.out" },
        0
      );

      if (cover) {
        tl.fromTo(
          cover,
          { scale: 1.1 },
          { scale: 1, duration: 0.9, ease: "power3.out" },
          0.04
        );
      }

      if (mask) {
        tl.fromTo(
          mask,
          { yPercent: 108 },
          { yPercent: 0, duration: 0.65, ease: "power3.out" },
          0.1
        );
      }

      if (copy) {
        tl.fromTo(
          copy,
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55, ease: "power3.out" },
          0.18
        );
      }

      if (divider) {
        tl.fromTo(
          divider,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.65, ease: "power3.out" },
          0.18
        );
      }

      if (families.length > 0) {
        tl.fromTo(
          families,
          { x: -16, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.48, stagger: 0.055, ease: "power3.out" },
          0.22
        );
      }
    });

    // Subtle scrubbed image parallax inside every cover wrapper
    el.querySelectorAll<HTMLElement>("[data-product-parallax]").forEach((img) => {
      gsap.fromTo(
        img,
        { yPercent: -6 },
        {
          yPercent: 6,
          ease: "none",
          scrollTrigger: { trigger: img, start: "top bottom", end: "bottom top", scrub: 1 },
        }
      );
    });
  });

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

        {/* Bento grid: 01 Tactical (full width top), 02 Payloads + 03 Surveillance (middle), 04 Laser Systems (full width bottom) */}
        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {portfolio.items.map((item, idx) => {
            const isFullWidth = idx === 0 || idx === 3;

            if (isFullWidth) {
              return (
                <article
                  key={item.slug}
                  id={item.slug}
                  data-bento-card
                  className="grid scroll-mt-28 overflow-hidden rounded-[20px] border border-nexr-studio-border bg-nexr-slate-dark text-nexr-text will-change-transform lg:col-span-12 lg:grid-cols-12"
                >
                  <div className="relative min-h-[280px] overflow-hidden lg:col-span-5 lg:min-h-[420px]">
                    <div
                      data-product-parallax
                      className="nexr-duotone-blue relative -top-[7%] h-[114%] w-full will-change-transform"
                    >
                      <div data-card-cover className="relative h-full w-full will-change-transform">
                        <Image
                          src={item.image}
                          alt={item.title}
                          fill
                          sizes="(min-width: 1024px) 42vw, 100vw"
                          className="object-cover"
                        />
                      </div>
                    </div>
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-nexr-slate-dark/80 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-nexr-slate-dark/50" />
                    <span className="absolute left-6 top-6 rounded-full border border-nexr-accent-ice/30 bg-nexr-slate-dark/75 px-3 py-1 font-mono text-xs font-semibold tracking-widest text-nexr-accent-ice backdrop-blur-sm">
                      {item.number}
                    </span>
                  </div>

                  <div className="flex flex-col justify-between p-7 lg:col-span-7 lg:p-10">
                    <div>
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-xs font-semibold tracking-widest text-nexr-accent-bright">
                          {item.number}
                        </span>
                        <span
                          data-card-divider
                          className="h-px flex-1 origin-left bg-nexr-hairline will-change-transform"
                        />
                        <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-nexr-text-2">
                          {item.families.length} Families
                        </span>
                      </div>
                      <div className="mt-4 overflow-hidden">
                        <h3 data-card-mask className="type-h1 tracking-[-0.03em] text-nexr-text will-change-transform">
                          {item.title}
                        </h3>
                      </div>
                      <p data-card-copy className="type-body-lg mt-3 max-w-[54ch] text-nexr-text-2 will-change-transform">
                        {item.body}
                      </p>
                    </div>

                    <div className="mt-8 border-t border-nexr-hairline pt-6">
                      <p className="font-mono text-xs uppercase tracking-[0.14em] text-nexr-accent-bright">
                        {portfolio.familiesLabel}
                      </p>
                      <div className="mt-4 grid gap-3 sm:grid-cols-2">
                        {item.families.map((family) => (
                          <FamilyButton
                            key={family.name}
                            category={item.title}
                            family={family}
                            onOpen={openFamily}
                            comingSoonLabel={portfolio.comingSoonLabel}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </article>
              );
            }

            return (
              <article
                key={item.slug}
                id={item.slug}
                data-bento-card
                className="flex scroll-mt-28 flex-col overflow-hidden rounded-[20px] border border-nexr-studio-border bg-nexr-slate-dark text-nexr-text will-change-transform lg:col-span-6"
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden">
                  <div
                    data-product-parallax
                    className="nexr-duotone-blue relative -top-[7%] h-[114%] w-full will-change-transform"
                  >
                    <div data-card-cover className="relative h-full w-full will-change-transform">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        sizes="(min-width: 1024px) 46vw, 100vw"
                        className="object-cover"
                      />
                    </div>
                  </div>
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-nexr-slate-dark/80 via-transparent to-transparent" />
                  <div className="absolute inset-x-6 top-6 flex items-center justify-between gap-3">
                    <span className="rounded-full border border-nexr-accent-ice/30 bg-nexr-slate-dark/75 px-3 py-1 font-mono text-xs font-semibold tracking-widest text-nexr-accent-ice backdrop-blur-sm">
                      {item.number}
                    </span>
                    <span className="rounded-full border border-nexr-accent-ice/30 bg-nexr-slate-dark/75 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-nexr-text-2 backdrop-blur-sm">
                      {item.families.length} Families
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-7 lg:p-8">
                  <div>
                    <div className="overflow-hidden">
                      <h3 data-card-mask className="type-h2 tracking-[-0.03em] text-nexr-text will-change-transform">
                        {item.title}
                      </h3>
                    </div>
                    <p data-card-copy className="type-body mt-2.5 text-nexr-text-2 will-change-transform">
                      {item.body}
                    </p>
                  </div>

                  <div className="mt-7 border-t border-nexr-hairline pt-5">
                    <p className="font-mono text-xs uppercase tracking-[0.14em] text-nexr-accent-bright">
                      {portfolio.familiesLabel}
                    </p>
                    <div className="mt-3.5 grid gap-2.5">
                      {item.families.map((family) => (
                        <FamilyButton
                          key={family.name}
                          category={item.title}
                          family={family}
                          onOpen={openFamily}
                          comingSoonLabel={portfolio.comingSoonLabel}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </article>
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
