"use client";

import Image from "next/image";
import { useRef } from "react";
import { HOME } from "@/content/home";
import { FACILITY_IMAGES, HIGHLIGHT_IMAGES } from "@/content/facility-images";
import CTAButton from "@/components/ui/CTAButton";
import SectionHeading from "@/components/ui/SectionHeading";
import { useScrollMotion } from "@/lib/motion";

/** Mosaic cell placement on desktop, in HIGHLIGHT_IMAGES order. */
const CELLS = [
  "lg:col-span-5 lg:row-span-1",
  "lg:col-span-4 lg:row-span-1",
  "lg:col-span-3 lg:row-span-2",
  "lg:col-span-4 lg:row-span-1",
  "lg:col-span-5 lg:row-span-1",
];
const ORDER = [0, 1, 3, 2, 4]; // visual order: cleanroom, optical, ess (tall), mechanical, testing

export function FacilityMosaic() {
  const ref = useRef<HTMLDivElement>(null);
  useScrollMotion(ref, ({ gsap, desktop }) => {
    if (!desktop) return;
    gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
      gsap.fromTo(el, { yPercent: -8 }, { yPercent: 8, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true } });
    });
  });

  return (
    <div ref={ref} className="grid grid-cols-2 gap-3 lg:auto-rows-[240px] lg:grid-cols-12">
      {ORDER.map((h, pos) => {
        const key = HIGHLIGHT_IMAGES[h];
        const img = FACILITY_IMAGES[key];
        return (
          <figure
            key={key}
            className={`relative overflow-hidden bg-nexr-panel ${key === "ess-chamber" ? "row-span-2 aspect-[3/5] lg:aspect-auto" : "aspect-[4/3] lg:aspect-auto"} ${CELLS[pos]} ${pos === 0 ? "col-span-2 lg:col-span-5" : ""}`}
          >
            <div data-parallax className="absolute inset-[-10%_0]">
              <Image src={img.src} alt={img.alt} width={img.width} height={img.height} sizes="(min-width: 1024px) 40vw, 50vw" className="h-full w-full object-cover" />
            </div>
            <figcaption className="type-eyebrow absolute left-3 top-3 flex h-7 min-w-7 items-center justify-center rounded-full border border-nexr-text/40 bg-nexr-canvas/70 px-2 text-nexr-text">
              {String(h + 1).padStart(2, "0")}
            </figcaption>
          </figure>
        );
      })}
    </div>
  );
}

export default function FacilitySection() {
  const s = HOME.facility;
  return (
    <section id="facility" className="relative border-t border-nexr-hairline py-24 lg:py-40">
      <div className="mx-auto max-w-page px-inset">
        <div className="grid gap-10 lg:grid-cols-12">
          <SectionHeading className="lg:col-span-7" number={s.number} eyebrow={s.eyebrow} title={s.headline} />
          <p className="type-body-lg text-nexr-text-2 lg:col-span-5 lg:pt-14">{s.body}</p>
        </div>
        <div className="mt-16 grid gap-12 lg:mt-24 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h3 className="type-eyebrow text-nexr-muted">{s.listTitle}</h3>
            <ol className="mt-6 border-t border-nexr-hairline">
              {s.highlights.map((h, i) => (
                <li key={h} className="type-body flex items-baseline gap-4 border-b border-nexr-hairline py-4 text-nexr-text">
                  <span className="type-eyebrow text-nexr-muted">{String(i + 1).padStart(2, "0")}</span>
                  {h}
                </li>
              ))}
            </ol>
            <div className="mt-10">
              <CTAButton variant="ghost" href={s.cta.href}>
                {s.cta.label}
              </CTAButton>
            </div>
          </div>
          <div className="lg:col-span-8">
            <FacilityMosaic />
          </div>
        </div>
      </div>
    </section>
  );
}
