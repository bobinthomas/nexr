"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { HOME_V2 } from "@/content/home-v2";
import { formatHeading } from "@/lib/format-heading";
import { useScrollMotion } from "@/lib/motion";
import GradientHeading from "./GradientHeading";

const CARD_IMAGES = [
  { src: "/images/v2/products/header-payloads.webp", alt: "Indigenous electro-optical payload system" },
  { src: "/images/v2/products/header-tactical.webp", alt: "Precision optical manufacturing and tactical systems" },
  { src: "/images/v2/products/header-laser-systems.webp", alt: "Optical technology localisation and laser systems" },
] as const;

export default function V2ProductDomainsDeck() {
  const rootRef = useRef<HTMLElement>(null);
  const s = HOME_V2.requirements;

  useScrollMotion(rootRef, ({ gsap, desktop }) => {
    if (!rootRef.current) return;
    const cards = rootRef.current.querySelectorAll<HTMLElement>("[data-req-card]");
    if (!cards.length) return;

    rootRef.current.querySelectorAll<HTMLElement>("[data-deck-parallax]").forEach((img) => {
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

    if (desktop) {
      gsap.fromTo(
        cards,
        { y: 28, opacity: 0.25, rotateX: 6, transformPerspective: 1000 },
        {
          y: 0,
          opacity: 1,
          rotateX: 0,
          duration: 0.85,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: { trigger: rootRef.current, start: "top 78%", once: true },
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
          duration: 0.75,
          ease: "power3.out",
          scrollTrigger: { trigger: card, start: "top 88%", once: true },
        }
      );
    });
  });

  return (
    <section ref={rootRef} className="border-t border-nexr-studio-border bg-white py-20 text-nexr-ink lg:py-28">
      <div className="mx-auto max-w-page px-inset">
        <div className="max-w-[46rem]">
          <GradientHeading
            as="h2"
            text={s.headline}
            tone="light"
            className="type-h1"
          />
          <p className="type-body-lg mt-4 text-nexr-ink-2">{s.intro}</p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {s.items.map((item, idx) => {
            const img = CARD_IMAGES[idx] ?? CARD_IMAGES[0];
            const pillLabel = item.number;
            const isFeatured = idx === 1;

            if (isFeatured) {
              return (
                <article
                  key={item.number}
                  data-req-card
                  className="group flex flex-col justify-between overflow-hidden rounded-[20px] bg-nexr-accent-bright text-nexr-ink shadow-sm transition-transform duration-300 ease-nexr hover:-translate-y-1"
                >
                  {/* Plain image aligned flush to top without inner top border radius */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <div data-deck-parallax className="nexr-duotone-blue relative -top-[7%] h-[114%] w-full will-change-transform">
                      <Image
                        src={img.src}
                        alt={img.alt}
                        fill
                        sizes="(min-width: 768px) 30vw, 100vw"
                        className="object-cover transition-transform duration-500 ease-nexr group-hover:scale-105"
                      />
                    </div>
                  </div>

                  {/* Bottom heading & circular arrow link */}
                  <div className="flex items-end justify-between gap-4 p-6">
                    <div>
                      <h3 className="type-h3 text-nexr-ink">{item.title}</h3>
                      <p className="type-small mt-2 text-nexr-ink/80">{item.body}</p>
                    </div>
                    <Link
                      href="/partner"
                      aria-label={`Enquire about ${item.title}`}
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white font-mono text-sm font-semibold text-nexr-ink shadow-sm transition-transform duration-300 group-hover:scale-105"
                    >
                      ↗
                    </Link>
                  </div>
                </article>
              );
            }

            return (
              <article
                key={item.number}
                data-req-card
                className="group flex flex-col justify-between overflow-hidden rounded-[20px] border border-nexr-studio-border bg-nexr-studio-light text-nexr-ink transition-transform duration-300 ease-nexr hover:-translate-y-1"
              >
                <div className="px-6 pt-6">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="type-h3 text-nexr-ink">{item.title}</h3>
                      <p className="type-small mt-2 text-nexr-ink-2">{item.body}</p>
                    </div>
                    <Link
                      href="/partner"
                      aria-label={`Enquire about ${item.title}`}
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-nexr-studio-border bg-white font-mono text-sm font-semibold text-nexr-ink transition-transform duration-300 group-hover:scale-105"
                    >
                      ↗
                    </Link>
                  </div>
                </div>

                {/* Bottom photo spanning edge-to-edge (left, right, and bottom) */}
                <div className="relative mt-6 aspect-[4/3] w-full overflow-hidden">
                  <div data-deck-parallax className="nexr-duotone-blue relative -top-[7%] h-[114%] w-full will-change-transform">
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      sizes="(min-width: 768px) 30vw, 100vw"
                      className="object-cover transition-transform duration-500 ease-nexr group-hover:scale-105"
                    />
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-6 border-t border-nexr-studio-border pt-10">
          <h3 className="type-h2 text-nexr-ink">{formatHeading(s.closingHeadline)}</h3>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href={s.primaryCta.href}
              className="type-small inline-flex items-center gap-2 rounded-full bg-nexr-accent-bright px-6 py-3 font-semibold text-nexr-ink transition-transform duration-300 ease-nexr hover:-translate-y-0.5"
            >
              {s.primaryCta.label} →
            </Link>
            <Link
              href={s.secondaryCta.href}
              className="type-small inline-flex items-center gap-2 rounded-full border border-nexr-accent-bright/60 bg-transparent px-6 py-3 font-medium text-nexr-accent-ink transition-colors hover:bg-nexr-accent-bright/10"
            >
              {s.secondaryCta.label}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
