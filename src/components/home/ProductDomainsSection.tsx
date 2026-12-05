"use client";

import { useRef } from "react";
import { HOME } from "@/content/home";
import CTAButton from "@/components/ui/CTAButton";
import SectionHeading from "@/components/ui/SectionHeading";
import CornerTicks from "@/components/visuals/CornerTicks";
import DomainArt from "@/components/visuals/DomainArt";
import { useScrollMotion } from "@/lib/motion";

/**
 * Server output (and mobile, and reduced motion): a vertical list.
 * Desktop with motion: switches to a horizontal rail (data-rail="on"),
 * pins the section and scrolls the rail sideways.
 */
export default function ProductDomainsSection() {
  const ref = useRef<HTMLElement>(null);
  const s = HOME.productDomains;

  useScrollMotion(ref, ({ gsap, ScrollTrigger, desktop }) => {
    const section = ref.current;
    const track = section?.querySelector<HTMLElement>("[data-domain-track]");
    if (!desktop || !section || !track) return;
    gsap.set(section, { attr: { "data-rail": "on" } });
    const distance = () => Math.max(0, track.scrollWidth + track.getBoundingClientRect().left * 2 - window.innerWidth);
    gsap.to(track, {
      x: () => -distance(),
      ease: "none",
      scrollTrigger: { trigger: section, start: "top top", end: () => `+=${distance()}`, pin: true, scrub: 0.6, invalidateOnRefresh: true },
    });
    ScrollTrigger.refresh();
  });

  return (
    <section ref={ref} id="product-domains" className="group relative overflow-hidden border-t border-nexr-hairline py-24 data-[rail=on]:flex data-[rail=on]:min-h-[100svh] data-[rail=on]:flex-col data-[rail=on]:justify-center data-[rail=on]:py-16 lg:py-40">
      <div className="mx-auto w-full max-w-page px-inset">
        <SectionHeading number={s.number} eyebrow={s.eyebrow} title={s.headline} intro={s.intro} />
        <ol
          data-domain-track
          className="mt-14 flex flex-col gap-4 group-data-[rail=on]:mt-12 group-data-[rail=on]:w-max group-data-[rail=on]:flex-row group-data-[rail=on]:gap-6"
        >
          {s.items.map((item) => (
            <li
              key={item.slug}
              id={item.slug}
              data-domain-card
              className="relative grid gap-6 bg-nexr-panel p-6 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:items-center lg:p-8 group-data-[rail=on]:w-[min(36vw,520px)] group-data-[rail=on]:grid-cols-1"
            >
              <CornerTicks />
              <DomainArt slug={item.slug} className="aspect-[4/3] w-full max-w-[420px]" />
              <div>
                <span className="type-eyebrow text-nexr-muted">{item.number}</span>
                <h3 className="type-h3 mt-3 text-nexr-text">{item.title}</h3>
                <p className="type-body mt-3 text-nexr-text-2">{item.body}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="mt-12 group-data-[rail=on]:mt-10">
          <CTAButton variant="ghost" href={s.cta.href}>
            {s.cta.label}
          </CTAButton>
        </div>
      </div>
    </section>
  );
}
