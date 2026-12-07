import Link from "next/link";
import { HOME_V2 } from "@/content/home-v2";
import { SITE } from "@/content/site";
import GradientHeading from "./GradientHeading";
import HeroFieldCanvas from "./HeroFieldCanvas";

export default function V2HeroSection() {
  const h = HOME_V2.hero;
  return (
    <section className="relative flex min-h-[min(92svh,860px)] flex-col justify-between overflow-hidden bg-nexr-canvas pt-[96px] text-nexr-text">
      <HeroFieldCanvas />

      <div className="relative z-10 mx-auto my-auto w-full max-w-page px-inset py-16 md:py-24">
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

      {/* Crisp dark-slate lower strip with equal billing for both joint-venture parents */}
      <div className="relative z-10 border-t border-nexr-hairline bg-nexr-slate-dark/90 backdrop-blur-sm">
        <div className="mx-auto flex max-w-page flex-wrap items-center justify-between gap-4 px-inset py-5">
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-nexr-muted">
            Joint Venture // {SITE.location}
          </span>
          <div className="flex items-center gap-6 font-sans text-[14px] font-medium text-nexr-text">
            <span>{HOME_V2.jointVision.parents[0]}</span>
            <span aria-hidden="true" className="text-nexr-accent-bright">×</span>
            <span>{HOME_V2.jointVision.parents[1]}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
