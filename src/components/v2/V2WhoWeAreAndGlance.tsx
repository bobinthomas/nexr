"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { HOME_V2 } from "@/content/home-v2";
import { useScrollMotion } from "@/lib/motion";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import GradientHeading from "./GradientHeading";

const MARQUEE_COLS = [
  {
    id: "up",
    duration: 22,
    direction: "up" as const,
    cards: [
      { src: "/images/v2/marquee/lab-optics-bench.webp", alt: "Technicians at optical benches in the electro-optics lab", tall: true },
      { src: "/images/v2/marquee/lab-module-closeup.webp", alt: "Gloved hands assembling an optical module with tweezers", tall: false },
      { src: "/images/v2/marquee/lab-cleanroom-corridor.webp", alt: "Cleanroom corridor with pass box and controlled-access doors", tall: false },
    ],
  },
  {
    id: "down",
    duration: 25,
    direction: "down" as const,
    cards: [
      { src: "/images/v2/marquee/lab-measuring-machine.webp", alt: "Operator at a video measuring machine", tall: false },
      { src: "/images/v2/marquee/lab-eyepiece-alignment.webp", alt: "Technician checking an optical assembly at the test bench", tall: true },
      { src: "/images/v2/marquee/lab-gloved-assembly.webp", alt: "Technician assembling optical parts at a clean bench", tall: false },
    ],
  },
] as const;

export default function V2WhoWeAreAndGlance() {
  const rootRef = useRef<HTMLElement>(null);
  const { stats, positioning, atmanirbhar } = HOME_V2;

  useScrollMotion(rootRef, ({ gsap, desktop, pin }) => {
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

    // Apple-style section reveals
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

    // Expanding arch image (white stage) -> cinematic full-bleed -> centered text overlay reveal
    const expandWrap = rootRef.current?.querySelector<HTMLElement>("[data-expand-wrap]");
    const expandFrame = rootRef.current?.querySelector<HTMLElement>("[data-expand-frame]");
    const expandScrim = rootRef.current?.querySelector<HTMLElement>("[data-expand-scrim]");
    const expandCopy = rootRef.current?.querySelector<HTMLElement>("[data-expand-copy]");

    if (expandWrap && expandFrame && expandScrim && expandCopy) {
      // The frame keeps its full-size layout box; only its clip changes, so the
      // arch-to-full-bleed reveal causes no layout shift.
      // Arch = 54% x 68% (desktop) or 82% x 58%, anchored bottom-centre, round top.
      // A progress value drives the clip so the four inset values are written explicitly
      // (browsers shorten inset() on read-back, which breaks string interpolation).
      const side = desktop ? 23 : 9;
      const top = desktop ? 32 : 42;
      const arch = { p: 0 };
      const clipAt = (p: number) => {
        const k = 1 - p;
        const s = (side * k).toFixed(3);
        const r = Math.round(999 * k);
        return `inset(${(top * k).toFixed(3)}% ${s}% 0% ${s}% round ${r}px ${r}px 0px 0px)`;
      };
      // Safari: write the prefixed property too.
      const drawClip = () => {
        const clip = clipAt(arch.p);
        expandFrame.style.clipPath = clip;
        expandFrame.style.setProperty("-webkit-clip-path", clip);
      };
      // Set through GSAP so the context's revert() clears it on breakpoint change.
      gsap.set(expandFrame, { clipPath: clipAt(0), webkitClipPath: clipAt(0) });
      gsap.set(expandScrim, { opacity: 0 });
      gsap.set(expandCopy, { opacity: 0, y: 36 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: expandWrap,
          // Held (pinned) layouts open the arch while the stage is stuck. Phones and short
          // screens have only a short sticky run, so they start as the section scrolls in.
          start: pin ? "top top" : "top 75%",
          end: "bottom bottom",
          scrub: pin ? 0.85 : 0.5,
        },
      });

      tl.to(
        arch,
        {
          p: 1,
          ease: "power2.inOut",
          duration: 0.65,
          onUpdate: drawClip,
        },
        0
      )
        .to(expandScrim, { opacity: 1, ease: "power1.inOut", duration: 0.4 }, 0.38)
        .to(expandCopy, { opacity: 1, y: 0, ease: "power3.out", duration: 0.35 }, 0.65);
    }

    // 3-column vertical looping image marquee
    rootRef.current?.querySelectorAll<HTMLElement>("[data-marquee-track]").forEach((track) => {
      const dir = track.dataset.marqueeDir;
      const dur = Number(track.dataset.marqueeDur || "24");
      if (dir === "down") {
        gsap.fromTo(
          track,
          { yPercent: -50 },
          { yPercent: 0, duration: dur, ease: "none", repeat: -1 }
        );
      } else {
        gsap.fromTo(
          track,
          { yPercent: 0 },
          { yPercent: -50, duration: dur, ease: "none", repeat: -1 }
        );
      }
    });
  });

  return (
    <section ref={rootRef} className="bg-white text-nexr-ink">
      {/* 02. Statistics Strip — directly below Hero */}
      <div className="border-t border-nexr-hairline bg-nexr-slate-dark pb-14 pt-14 text-nexr-text lg:pb-16 lg:pt-16">
        <div className="mx-auto max-w-page px-inset">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
            {stats.map((fig) => (
              <div key={fig.label} data-apple-rise className="min-w-0 border-l border-nexr-hairline pl-5">
                <p className="type-h2 flex flex-wrap items-baseline gap-x-2 font-mono leading-[1.1] text-nexr-text">
                  {"value" in fig && typeof fig.value === "number" ? (
                    <>
                      <span>
                        <AnimatedCounter target={fig.value} />
                        {fig.suffix ? <span className="text-nexr-accent-bright">{fig.suffix}</span> : null}
                      </span>
                      {"unit" in fig && fig.unit ? (
                        <span className="type-body text-nexr-text-2">{fig.unit.trim()}</span>
                      ) : null}
                    </>
                  ) : (
                    <span>{fig.display}</span>
                  )}
                </p>
                <p className="type-small mt-3 text-nexr-text-2">{fig.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 03. Arch Image (White Stage) -> Cinematic Full-Bleed -> Centered Overlay Text */}
      <div
        data-expand-wrap
        data-pin-wrap
        style={{ "--pin-length": "150svh" } as React.CSSProperties}
        className="relative h-[150svh] bg-white text-nexr-text"
      >
        <div
          data-pin-stage
          className="sticky top-0 flex h-[75svh] w-full items-center justify-center overflow-hidden bg-white"
        >
          {/* Expanding Edge-to-Edge Image Frame anchored at bottom */}
          <div
            data-expand-frame
            className="absolute inset-0 overflow-hidden [isolation:isolate]"
          >
            <div className="nexr-duotone-blue h-full w-full">
              <Image
                src="/images/v2/tech-build-bg.webp"
                alt="Precision electro-optical manufacturing and integration"
                fill
                sizes="100vw"
                className="object-cover object-center"
              />
            </div>
            <div
              data-expand-scrim
              aria-hidden="true"
              className="absolute inset-0 z-10 bg-nexr-slate-dark/65"
            />
          </div>

          {/* Centered Overlay Text & CTA */}
          <div data-expand-copy className="relative z-10 mx-auto w-full max-w-page px-inset py-20 text-center">
            <div className="mx-auto w-full">
              <GradientHeading
                as="h2"
                text={positioning.headline}
                tone="dark"
                gradientWords={2}
                className="mx-auto max-w-[30ch] text-[clamp(28px,3.8vw,54px)] font-semibold leading-[1.06] tracking-[-0.03em]"
              />
              <div className="mx-auto mt-5 space-y-3 text-nexr-text-2">
                {positioning.body.map((p) => (
                  <p key={p} className="type-body-lg mx-auto max-w-[54ch]">
                    {p}
                  </p>
                ))}
              </div>
              <div className="mt-8 flex justify-center">
                <Link
                  href={positioning.cta.href}
                  className="type-small inline-flex items-center gap-2 rounded-full bg-nexr-accent-bright px-6 py-3 font-semibold text-nexr-ink transition-transform duration-300 ease-nexr hover:-translate-y-0.5"
                >
                  {positioning.cta.label} →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 04. Commitment to Atmanirbhar Bharat + Edge-to-Edge 2-Column Vertical Image Loop (60/40) */}
      <div className="overflow-hidden border-t border-nexr-studio-border bg-nexr-studio-light">
        <div className="grid items-stretch lg:grid-cols-[3fr_2fr]">
          {/* Left column: 60% width — Heading + Body + Beam */}
          <div
            data-apple-rise
            className="flex flex-col justify-center px-inset py-16 lg:py-24 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:pr-12"
          >
            <div className="overflow-hidden">
              <div className="will-change-transform">
                <GradientHeading
                  as="h3"
                  text={atmanirbhar.headline}
                  className="type-h1 max-w-[20ch] tracking-[-0.03em]"
                />
              </div>
            </div>
            <div className="mt-6 space-y-3 text-nexr-ink-2">
              {atmanirbhar.body.map((p) => (
                <p key={p} className="type-body-lg max-w-[54ch]">
                  {p}
                </p>
              ))}
            </div>
            <div aria-hidden="true" className="mt-8 flex items-center gap-3">
              <span data-v2-beam-l className="h-[2px] flex-1 origin-left bg-nexr-accent-bright" />
              <span data-v2-reticle className="inline-flex h-8 w-8 shrink-0 items-center justify-center text-nexr-accent-bright will-change-transform">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" className="h-6 w-6">
                  <path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3" />
                  <circle cx="12" cy="12" r="4.5" />
                  <circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none" />
                  <path d="M12 5v2M12 17v2M5 12h2M17 12h2" />
                </svg>
              </span>
              <span data-v2-beam-r className="h-[2px] flex-1 origin-right bg-nexr-accent-bright" />
            </div>
          </div>

          {/* Right column: 40% width — 2 vertical columns flush top, bottom, and right edge */}
          <div className="relative min-h-[440px] overflow-hidden sm:min-h-[520px] lg:h-full lg:min-h-[560px]">
            <div className="absolute inset-0 grid grid-cols-2 gap-3 sm:gap-4">
              {MARQUEE_COLS.map((col) => (
                <div key={col.id} className="relative h-full overflow-hidden">
                  <div
                    data-marquee-track
                    data-marquee-dir={col.direction}
                    data-marquee-dur={col.duration}
                    className="flex flex-col gap-3 will-change-transform sm:gap-4"
                  >
                    {[...col.cards, ...col.cards].map((card, i) => (
                      <div
                        key={`${col.id}-${i}`}
                        className={`nexr-duotone-blue relative w-full overflow-hidden rounded-[12px] border border-nexr-studio-border bg-nexr-studio-card ${
                          card.tall ? "h-[220px] sm:h-[260px]" : "h-[165px] sm:h-[195px]"
                        }`}
                      >
                        <Image
                          src={card.src}
                          alt={card.alt}
                          fill
                          sizes="(min-width: 1024px) 20vw, 50vw"
                          className="object-cover"
                        />
                      </div>
                    ))}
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
