"use client";

import { useRef } from "react";
import { ABOUT, type Leader } from "@/content/pages/about";
import { useScrollMotion } from "@/lib/motion";
import GradientHeading from "../GradientHeading";
import V2PageHero, { V2Label as Label, riseAll } from "../V2PageHero";

/* 01. Hero + introduction strip */
export function V2AboutHero() {
  const rootRef = useRef<HTMLDivElement>(null);
  const { hero } = ABOUT;

  useScrollMotion(rootRef, ({ gsap }) => riseAll(rootRef.current, gsap));

  return (
    <>
      <V2PageHero eyebrow={hero.eyebrow} headline={hero.headline} lead={hero.lead} gradientWords={3} />
      {/* Introduction strip in the homepage statistics-strip pattern */}
      <div ref={rootRef} className="border-t border-nexr-hairline bg-nexr-slate-dark py-14 text-nexr-text lg:py-16">
        <div className="mx-auto grid max-w-page gap-10 px-inset md:grid-cols-3">
          {hero.body.map((p) => (
            <p key={p} data-apple-rise className="type-body-lg border-l border-nexr-hairline pl-5 text-nexr-text-2">
              {p}
            </p>
          ))}
        </div>
      </div>
    </>
  );
}

/* 02. Our Foundation: two parents, equal billing */
export function V2AboutFoundation() {
  const rootRef = useRef<HTMLElement>(null);
  const { foundation } = ABOUT;

  useScrollMotion(rootRef, ({ gsap, desktop }) => {
    riseAll(rootRef.current, gsap);
    const beams = rootRef.current?.querySelectorAll<HTMLElement>("[data-join-beam]");
    beams?.forEach((beam) => {
      gsap.fromTo(
        beam,
        desktop ? { scaleY: 0.2, opacity: 0.4 } : { scaleX: 0.2, opacity: 0.4 },
        {
          ...(desktop ? { scaleY: 1 } : { scaleX: 1 }),
          opacity: 1,
          ease: "expo.out",
          scrollTrigger: { trigger: beam, start: "top 88%", end: "top 50%", scrub: true },
        }
      );
    });
  });

  return (
    <section ref={rootRef} id="foundation" className="bg-white py-16 text-nexr-ink lg:py-24">
      <div className="mx-auto max-w-page px-inset">
        <div data-apple-rise className="max-w-[40rem]">
          <Label>{foundation.eyebrow}</Label>
          <GradientHeading as="h2" text={foundation.headline} gradientWords={2} className="type-h1 mt-5" />
        </div>

        <div className="mt-12 border border-nexr-studio-border lg:mt-16">
          <div className="grid lg:grid-cols-[1fr_auto_1fr]">
            {foundation.parents.map((parent, i) => (
              <ParentPanel key={parent.name} index={i} {...parent} showJoin={i === 0} />
            ))}
          </div>
          <p
            data-apple-rise
            className="type-h3 border-t border-nexr-studio-border bg-nexr-studio-light p-6 text-center text-nexr-ink lg:px-12 lg:py-10"
          >
            {foundation.closing}
          </p>
        </div>
      </div>
    </section>
  );
}

function ParentPanel({
  name,
  focus,
  body,
  index,
  showJoin,
}: {
  name: string;
  focus: string;
  body: string;
  index: number;
  showJoin: boolean;
}) {
  return (
    <>
      <article data-parent data-apple-rise className="flex flex-col p-6 lg:p-10">
        <span className="font-mono text-nexr-accent-ink type-small">0{index + 1}</span>
        <h3 className="type-h2 mt-4 text-nexr-ink">{name}</h3>
        <p className="type-eyebrow mt-3 text-nexr-ink-muted">{focus}</p>
        <p className="type-body-lg mt-6 max-w-[44ch] text-nexr-ink-2">{body}</p>
      </article>
      {showJoin ? (
        <div aria-hidden="true" className="flex items-center gap-2 px-6 lg:flex-col lg:px-0 lg:py-10">
          <span data-join-beam className="h-[2px] flex-1 origin-left bg-nexr-accent-bright lg:h-auto lg:w-[2px] lg:origin-top" />
          <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-nexr-accent-bright" />
          <span data-join-beam className="h-[2px] flex-1 origin-right bg-nexr-accent-bright lg:h-auto lg:w-[2px] lg:origin-bottom" />
        </div>
      ) : null}
    </>
  );
}

/* 03. Vision & Mission */
export function V2AboutVisionMission() {
  const rootRef = useRef<HTMLElement>(null);
  const { vision, mission, values } = ABOUT;

  useScrollMotion(rootRef, ({ gsap }) => riseAll(rootRef.current, gsap));

  return (
    <section ref={rootRef} id="vision-mission" className="border-t border-nexr-studio-border bg-nexr-studio-light py-16 text-nexr-ink lg:py-24">
      <div className="mx-auto max-w-page px-inset">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-0">
          {[vision, mission].map((item, i) => (
            <div
              key={item.title}
              data-apple-rise
              className={i === 1 ? "border-t border-nexr-studio-border pt-12 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0" : "lg:pr-12"}
            >
              <GradientHeading as="h2" text={item.title} gradientWords={2} className="type-h1" />
              <p className="type-h3 mt-6 max-w-[30ch] text-nexr-ink-2">{item.body}</p>
            </div>
          ))}
        </div>

        <div data-apple-rise className="mt-14 border-t border-nexr-studio-border pt-10">
          <Label>Our Values</Label>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((val, i) => (
              <li
                key={val}
                className="flex items-center gap-3 rounded-[12px] border border-nexr-studio-border bg-white px-5 py-4"
              >
                <span className="font-mono text-xs text-nexr-accent-ink">{String(i + 1).padStart(2, "0")}</span>
                <span className="type-body font-medium text-nexr-ink">{val}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* 04. Leadership */
export function V2AboutLeadership() {
  const rootRef = useRef<HTMLElement>(null);
  const { leadership } = ABOUT;

  useScrollMotion(rootRef, ({ gsap, desktop }) => {
    riseAll(rootRef.current, gsap);
    rootRef.current?.querySelectorAll<HTMLElement>("[data-leader-group]").forEach((group) => {
      const cards = group.querySelectorAll<HTMLElement>("[data-leader-card]");
      gsap.fromTo(
        cards,
        { y: 28, opacity: 0.25 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: desktop ? 0.08 : 0,
          ease: "expo.out",
          scrollTrigger: { trigger: group, start: "top 80%", once: true },
        }
      );
    });
  });

  return (
    <section ref={rootRef} id="leadership" className="border-t border-nexr-hairline bg-nexr-slate-dark py-20 text-nexr-text lg:py-28">
      <div className="mx-auto max-w-page px-inset">
        <div data-apple-rise className="grid items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Label tone="dark">{leadership.eyebrow}</Label>
            <GradientHeading as="h2" text={leadership.headline} tone="dark" gradientWords={3} className="type-h1 mt-5 max-w-[18ch]" />
          </div>
          <p className="type-body-lg text-nexr-text-2 lg:col-span-5">{leadership.intro}</p>
        </div>

        {leadership.groups.map((group) => (
          <div key={group.title} data-leader-group className="mt-14 lg:mt-20">
            <div className="flex items-center gap-4 border-b border-nexr-hairline pb-4">
              <h3 className="type-h3 text-nexr-text">{group.title}</h3>
            </div>
            <ul className={`mt-6 grid gap-5 sm:grid-cols-2 ${group.leaders.length > 2 ? "lg:grid-cols-4" : ""}`}>
              {group.leaders.map((leader) => (
                <LeaderCard key={leader.name} {...leader} wide={group.leaders.length <= 2} />
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

function initials(name: string) {
  return name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2);
}

function LeaderCard({ name, role, organisation, bio, wide }: Leader & { wide: boolean }) {
  return (
    <li
      data-leader-card
      className="group flex flex-col rounded-[14px] border border-nexr-hairline bg-nexr-slate-card p-7 transition-colors duration-300 ease-nexr hover:border-nexr-accent-bright/60"
    >
      <div className="flex items-start justify-between gap-4">
        <span
          aria-hidden="true"
          className="type-small flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-nexr-hairline font-mono text-nexr-text transition-colors duration-300 ease-nexr group-hover:border-nexr-accent-bright"
        >
          {initials(name)}
        </span>
        {organisation ? (
          <span className="type-eyebrow text-right text-nexr-text-2">{organisation}</span>
        ) : null}
      </div>
      <p className={`type-h3 text-nexr-text ${wide ? "mt-8" : "mt-6"}`}>{name}</p>
      <p className="type-small mt-2 text-nexr-text-2">{role}</p>
      <div aria-hidden="true" className="my-5 h-px w-8 bg-nexr-hairline transition-colors duration-300 ease-nexr group-hover:bg-nexr-accent-bright" />
      <p className={`text-nexr-text-2 ${wide ? "type-body max-w-[52ch]" : "type-small"}`}>{bio}</p>
    </li>
  );
}
