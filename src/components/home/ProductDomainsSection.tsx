"use client";

import { useRef } from "react";
import { HOME } from "@/content/home";
import CTAButton from "@/components/ui/CTAButton";
import SectionHeading from "@/components/ui/SectionHeading";
import CornerTicks from "@/components/visuals/CornerTicks";
import DomainArt from "@/components/visuals/DomainArt";
import { useScrollMotion } from "@/lib/motion";

/** Scroll length of the held rail: roughly the rail's sideways travel. Pure CSS, so it is right from first paint. */
const RAIL_LENGTH = "max(60svh, calc(5 * var(--rail-card) + 4 * 24px + 2 * (max(0px, (100vw - 1440px) / 2) + var(--inset)) - 100vw))";

/**
 * Server output, phones, short windows and reduced motion: a vertical list.
 * Held mode (html[data-pin="on"], set before first paint): a horizontal rail
 * in a sticky stage; scrolling through the wrapper moves the rail sideways.
 */
export default function ProductDomainsSection() {
  const ref = useRef<HTMLElement>(null);
  const s = HOME.productDomains;

  useScrollMotion(ref, ({ gsap, pin }) => {
    const section = ref.current;
    const wrap = section?.closest("[data-pin-wrap]");
    const track = section?.querySelector<HTMLElement>("[data-domain-track]");
    const container = track?.parentElement;
    if (!pin || !wrap || !track || !container) return;
    // Measured from the container, which never moves, so a refresh mid-scroll stays correct.
    const left = () => container.getBoundingClientRect().left + parseFloat(getComputedStyle(container).paddingLeft);
    const distance = () => Math.max(0, track.scrollWidth + left() * 2 - window.innerWidth);
    gsap.to(track, {
      x: () => -distance(),
      ease: "none",
      scrollTrigger: { trigger: wrap, start: "top top", end: "bottom bottom", scrub: 0.6, invalidateOnRefresh: true },
    });
  });

  const cta = (
    <CTAButton variant="ghost" href={s.cta.href}>
      {s.cta.label}
    </CTAButton>
  );

  return (
    <>
      <div data-pin-wrap style={{ "--pin-length": RAIL_LENGTH } as React.CSSProperties}>
        <section
          ref={ref}
          id="product-domains"
          data-pin-stage
          className="relative overflow-hidden border-t border-nexr-hairline py-24 lg:py-40 pin:flex pin:flex-col pin:pb-6 pin:pt-[96px]"
        >
          <div className="mx-auto w-full max-w-page px-inset">
            <SectionHeading held number={s.number} eyebrow={s.eyebrow} title={s.headline} intro={s.intro} />
            <ol data-domain-track className="mt-14 flex flex-col gap-4 pin:mt-6 pin:w-max pin:flex-row pin:gap-6">
              {s.items.map((item) => (
                <li
                  key={item.slug}
                  id={item.slug}
                  data-domain-card
                  className="relative grid gap-6 bg-nexr-panel p-6 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:items-center lg:p-8 pin:w-[var(--rail-card)] pin:grid-cols-1 pin:gap-3 pin:p-5"
                >
                  <CornerTicks />
                  <DomainArt
                    slug={item.slug}
                    className="aspect-[4/3] w-full max-w-[420px] pin:mx-auto pin:h-[clamp(110px,calc(100svh-570px),300px)] pin:w-auto pin:max-w-full"
                  />
                  <div>
                    <span className="type-eyebrow text-nexr-muted">{item.number}</span>
                    <h3 className="type-h3 mt-3 text-nexr-text pin:mt-2">{item.title}</h3>
                    <p className="type-body mt-3 text-nexr-text-2 pin:mt-2">{item.body}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="mt-12 pin:hidden">{cta}</div>
          </div>
        </section>
      </div>
      {/* While held, the button sits after the rail so it never competes for the stage's height. */}
      <div className="mx-auto hidden max-w-page px-inset pb-24 pt-4 pin:block">{cta}</div>
    </>
  );
}
