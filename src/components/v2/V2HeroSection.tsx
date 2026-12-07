import Link from "next/link";
import { HOME_V2 } from "@/content/home-v2";
import GradientHeading from "./GradientHeading";

export default function V2HeroSection() {
  const h = HOME_V2.hero;
  return (
    <section className="relative flex min-h-[min(92svh,860px)] flex-col justify-center overflow-hidden bg-nexr-canvas pt-[72px] text-nexr-text">
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        width={1920}
        height={1080}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover"
      >
        <source src="/videos/hero-bw.mp4" type="video/mp4" />
      </video>

      {/* Subtle blue atmospheric tint over the BW video */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-tr from-nexr-accent/25 via-nexr-accent-bright/15 to-transparent"
      />

      {/* Scrim so white/blue copy stays crisp over the BW video */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-r from-nexr-canvas/90 via-nexr-canvas/55 to-nexr-canvas/20"
      />

      <div className="relative z-10 mx-auto w-full max-w-page px-inset py-20 md:py-28">
        <div className="max-w-[44rem]">
          <GradientHeading
            as="h1"
            text={h.headline}
            tone="dark"
            className="type-display max-w-[14ch]"
          />
          <div aria-hidden="true" className="my-6 h-0.5 w-8 bg-nexr-accent-bright" />
          <p className="type-h3 max-w-[34ch] text-nexr-text">{h.subline}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href={h.primaryCta.href}
              className="type-small inline-flex items-center gap-2 rounded-full bg-nexr-accent-ice px-6 py-3 font-medium text-nexr-ink transition-transform duration-300 ease-nexr hover:-translate-y-0.5"
            >
              {h.primaryCta.label}
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
