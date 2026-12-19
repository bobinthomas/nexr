"use client";

import Link from "next/link";
import { useRef } from "react";
import PartnerForm from "@/components/partner/PartnerForm";
import TextOrPlaceholder from "@/components/ui/TextOrPlaceholder";
import { PARTNER } from "@/content/pages/partner";
import { useScrollMotion } from "@/lib/motion";
import GradientHeading from "../GradientHeading";
import { riseAll } from "../V2PageHero";

/* "Connect With Us." details beside the enquiry form */
export default function V2ContactConnect() {
  const rootRef = useRef<HTMLElement>(null);
  const { connect, form } = PARTNER;

  useScrollMotion(rootRef, ({ gsap }) => riseAll(rootRef.current, gsap));

  const rows = [connect.email, connect.phone, connect.linkedin];

  return (
    <section ref={rootRef} id="enquiry" className="bg-white py-16 text-nexr-ink lg:py-24">
      <div className="mx-auto grid max-w-page gap-12 px-inset lg:grid-cols-12 lg:gap-16">
        <div data-apple-rise className="lg:col-span-5">
          <GradientHeading as="h2" text={connect.headline} gradientWords={2} className="type-h1" />
          <p className="type-body-lg mt-4 text-nexr-ink-2">{connect.intro}</p>

          <address className="mt-8 border-t border-nexr-studio-border not-italic">
            <div className="grid grid-cols-[2.5rem_1fr] gap-x-3 border-b border-nexr-studio-border py-6">
              <span className="type-small font-mono text-nexr-accent-ink">01</span>
              <div>
                <p className="type-eyebrow text-nexr-ink-muted">{connect.facility.label}</p>
                <p className="type-body-lg mt-3 flex flex-col text-nexr-ink">
                  {connect.facility.lines.map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </p>
                <Link
                  href={connect.facility.cta.href}
                  className="type-small mt-3 inline-flex items-center gap-1.5 font-semibold text-nexr-accent-ink hover:underline"
                >
                  {connect.facility.cta.label} →
                </Link>
              </div>
            </div>
            {rows.map((row, i) => (
              <div key={row.label} className="grid grid-cols-[2.5rem_1fr] gap-x-3 border-b border-nexr-studio-border py-6">
                <span className="type-small font-mono text-nexr-accent-ink">0{i + 2}</span>
                <div>
                  <p className="type-eyebrow text-nexr-ink-muted">{row.label}</p>
                  <p className="type-body-lg mt-3 text-nexr-ink">
                    <TextOrPlaceholder value={row.value} />
                  </p>
                </div>
              </div>
            ))}
          </address>
        </div>

        <div data-apple-rise className="lg:col-span-7">
          <div className="relative rounded-[14px] border border-nexr-hairline bg-nexr-slate-dark p-6 text-nexr-text sm:p-8 lg:p-10">
            <h2 className="type-h3 text-nexr-text">{form.heading}</h2>
            <div className="relative mt-8">
              <PartnerForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
