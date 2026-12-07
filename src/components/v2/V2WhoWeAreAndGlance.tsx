"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { HOME_V2 } from "@/content/home-v2";
import { useScrollMotion } from "@/lib/motion";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import GradientHeading from "./GradientHeading";

export default function V2WhoWeAreAndGlance() {
  const rootRef = useRef<HTMLElement>(null);
  const { stats, positioning, atmanirbhar } = HOME_V2;

  useScrollMotion(rootRef, ({ gsap }) => {
    const beamL = rootRef.current?.querySelector<HTMLElement>("[data-v2-beam-l]");
    const beamR = rootRef.current?.querySelector<HTMLElement>("[data-v2-beam-r]");
    if (beamL && beamR) {
      gsap.fromTo(
        beamL,
        { scaleX: 0.25, opacity: 0.4 },
        {
          scaleX: 1,
          opacity: 1,
          ease: "expo.out",
          scrollTrigger: { trigger: beamL, start: "top 88%", end: "top 55%", scrub: true },
        }
      );
      gsap.fromTo(
        beamR,
        { scaleX: 0.25, opacity: 0.4 },
        {
          scaleX: 1,
          opacity: 1,
          ease: "expo.out",
          scrollTrigger: { trigger: beamR, start: "top 88%", end: "top 55%", scrub: true },
        }
      );
    }

    // Apple-style section reveals & scroll-linked photo scale
    rootRef.current?.querySelectorAll<HTMLElement>("[data-apple-rise]").forEach((el) => {
      gsap.fromTo(
        el,
        { y: 32, opacity: 0.2 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          ease: "expo.out",
          scrollTrigger: { trigger: el, start: "top 84%", once: true },
        }
      );
    });

    const media = rootRef.current?.querySelector<HTMLElement>("[data-apple-media]");
    if (media) {
      gsap.fromTo(
        media,
        { scale: 1.06 },
        {
          scale: 1,
          ease: "none",
          scrollTrigger: { trigger: media, start: "top 92%", end: "top 35%", scrub: true },
        }
      );
    }
  });

  return (
    <section ref={rootRef} className="bg-white text-nexr-ink">
      {/* 02. Statistics Strip — directly below Hero */}
      <div className="border-t border-nexr-hairline bg-nexr-slate-dark pb-14 pt-14 text-nexr-text lg:pb-16 lg:pt-16">
        <div className="mx-auto max-w-page px-inset">
          <div className="grid gap-10 sm:grid-cols-3">
            {stats.map((fig) => (
              <div key={fig.label} className="border-l border-nexr-hairline pl-5">
                <p className="type-small text-nexr-text-2">{fig.label}</p>
                <p className="type-h2 mt-3 flex flex-wrap items-baseline gap-x-2 font-mono text-nexr-text">
                  {"value" in fig && typeof fig.value === "number" ? (
                    <>
                      <span className="whitespace-nowrap">
                        <AnimatedCounter target={fig.value} />
                        {fig.suffix ? <span className="text-nexr-accent-bright">{fig.suffix}</span> : null}
                      </span>
                      {"unit" in fig && fig.unit ? (
                        <span className="type-body whitespace-nowrap text-nexr-text-2">{fig.unit.trim()}</span>
                      ) : null}
                    </>
                  ) : (
                    <span className="whitespace-nowrap">{fig.display}</span>
                  )}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 03. Aligned 50/50 Split within page frame: Positioning (left) + Full Multispectral Image (right) */}
      <div className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-page px-inset">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div data-apple-rise className="lg:col-span-6">
              <GradientHeading
                as="h2"
                text={positioning.headline}
                tone="light"
                gradientWords={2}
                className="type-h1"
              />
              <div className="mt-5 space-y-3 text-nexr-ink-2">
                {positioning.body.map((p) => (
                  <p key={p} className="type-body-lg max-w-[44ch]">
                    {p}
                  </p>
                ))}
              </div>
              <div className="mt-8">
                <Link
                  href={positioning.cta.href}
                  className="type-small inline-flex items-center gap-2 rounded-full bg-nexr-accent-bright px-6 py-3 font-semibold text-nexr-ink transition-transform duration-300 ease-nexr hover:-translate-y-0.5"
                >
                  {positioning.cta.label} →
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="nexr-duotone-blue overflow-hidden rounded-[12px] border border-nexr-studio-border">
                <div data-apple-media className="w-full">
                  <Image
                    src="/images/v2/multispectral.webp"
                    alt="Multispectral electro-optic imaging system"
                    width={3131}
                    height={1722}
                    className="h-auto w-full object-contain"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 04. Commitment to Atmanirbhar Bharat */}
      <div className="border-t border-nexr-studio-border bg-nexr-studio-light py-16 lg:py-20">
        <div className="mx-auto max-w-page px-inset">
          <div data-apple-rise className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <GradientHeading
                as="h3"
                text={atmanirbhar.headline}
                className="type-h1 max-w-[16ch]"
              />
            </div>
            <div className="lg:col-span-6">
              <div className="space-y-3 text-nexr-ink-2">
                {atmanirbhar.body.map((p) => (
                  <p key={p} className="type-body-lg">
                    {p}
                  </p>
                ))}
              </div>
              <div aria-hidden="true" className="mt-8 flex items-center gap-2">
                <span data-v2-beam-l className="h-[2px] flex-1 origin-left bg-nexr-accent-bright" />
                <span className="h-2.5 w-2.5 rounded-full bg-nexr-accent-bright" />
                <span data-v2-beam-r className="h-[2px] flex-1 origin-right bg-nexr-accent-bright" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
