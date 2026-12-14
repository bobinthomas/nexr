"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { HOME_V2 } from "@/content/home-v2";
import { formatHeading } from "@/lib/format-heading";
import { useScrollMotion } from "@/lib/motion";
import GradientHeading from "./GradientHeading";

const CARD_IMAGES = [
  { src: "/images/facility/optical-assembly.webp", alt: "Precision optical assembly cleanroom" },
  { src: "/images/facility/optical-table-wide.webp", alt: "Optical technology transfer and integration" },
  { src: "/images/facility/ess-chamber.webp", alt: "Environmental stress screening and lifecycle testing" },
] as const;

export default function V2ProductDomainsDeck() {
  const rootRef = useRef<HTMLElement>(null);
  const s = HOME_V2.requirements;

  useScrollMotion(rootRef, ({ gsap, desktop }) => {
    if (!rootRef.current) return;
    const cards = rootRef.current.querySelectorAll<HTMLElement>("[data-req-card]");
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
          stagger: 0.1,
          ease: "expo.out",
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
          duration: 0.65,
          ease: "expo.out",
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
            const pillLabel = `${item.number} · ${item.keyword.replace(".", "")}`;
            const isFeatured = idx === 1;

            if (isFeatured) {
              return (
                <article
                  key={item.number}
                  data-req-card
                  className="group relative flex min-h-[440px] flex-col justify-end overflow-hidden rounded-[20px] bg-nexr-slate-dark text-nexr-ink shadow-sm transition-transform duration-300 ease-nexr hover:-translate-y-1"
                >
                  {/* Full-bleed photo across the entire center card */}
                  <div className="absolute inset-0">
                    <div className="nexr-duotone-blue h-full w-full">
                      <Image
                        src={img.src}
                        alt={img.alt}
                        fill
                        sizes="(min-width: 768px) 30vw, 100vw"
                        className="object-cover transition-transform duration-500 ease-nexr group-hover:scale-105"
                      />
                    </div>
                  </div>

                  {/* Solid cyan card overlay with oversized NEXR X wordmark punched out (evenodd) */}
                  <svg
                    viewBox="0 0 400 500"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-10 h-full w-full fill-nexr-accent-bright"
                  >
                    <path
                      fillRule="evenodd"
                      d="M0,0 H400 V500 H0 Z M-15,95 L135,95 L205,175 L135,255 L-15,255 L65,175 Z M345,-25 L395,25 Q265,175 395,325 L345,375 L175,205 L215,165 L270,220 L270,130 L215,185 L175,145 Z"
                    />
                  </svg>

                  {/* Bottom badge, heading & circular arrow link */}
                  <div className="relative z-20 flex items-end justify-between gap-4 p-6">
                    <div>
                      <span className="inline-block rounded-full border border-nexr-ink/25 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-nexr-ink">
                        {pillLabel}
                      </span>
                      <h3 className="type-h3 mt-3 text-nexr-ink">{item.title}</h3>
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
                className="group flex flex-col justify-between overflow-hidden rounded-[20px] border border-nexr-studio-border bg-nexr-studio-light px-6 pt-6 pb-0 text-nexr-ink transition-transform duration-300 ease-nexr hover:-translate-y-1"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-block rounded-full border border-nexr-studio-border bg-white px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-nexr-ink-2">
                      {pillLabel}
                    </span>
                    <Link
                      href="/partner"
                      aria-label={`Enquire about ${item.title}`}
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-nexr-studio-border bg-white font-mono text-sm font-semibold text-nexr-ink transition-transform duration-300 group-hover:scale-105"
                    >
                      ↗
                    </Link>
                  </div>
                  <h3 className="type-h3 mt-5 text-nexr-ink">{item.title}</h3>
                  <p className="type-small mt-2 text-nexr-ink-2">{item.body}</p>
                </div>

                {/* Bottom photo sitting flush at bottom with rounded top corners only */}
                <div className="relative mt-6 aspect-[4/3] w-full overflow-hidden rounded-t-[14px]">
                  <div className="nexr-duotone-blue h-full w-full">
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
