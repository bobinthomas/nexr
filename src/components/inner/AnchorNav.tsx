"use client";

import { useEffect, useState } from "react";

type Item = { id: string; label: string };

/** Sticky in-page navigation under the header. Marks the section in view with aria-current. */
export default function AnchorNav({ items }: { items: readonly Item[] }) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    // Active = the last section whose top has passed just below the header and this bar.
    const LINE = 168;
    let frame = 0;
    const update = () => {
      frame = 0;
      let current: string | null = null;
      for (const i of items) {
        const el = document.getElementById(i.id);
        if (el && el.getBoundingClientRect().top <= LINE) current = i.id;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [items]);

  return (
    <nav aria-label="On this page" data-anchor-nav className="sticky top-[72px] z-30 border-b border-nexr-hairline bg-nexr-canvas/85 backdrop-blur-md">
      <ul className="mx-auto flex max-w-page gap-6 overflow-x-auto px-inset [scrollbar-width:none]">
        {items.map((i) => (
          <li key={i.id} className="shrink-0">
            <a
              href={`#${i.id}`}
              onClick={() => setActive(i.id)}
              aria-current={active === i.id ? "true" : undefined}
              className="type-small relative flex h-14 items-center text-nexr-text-2 transition-colors hover:text-nexr-text aria-[current=true]:text-nexr-text"
            >
              {i.label}
              {active === i.id ? <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px bg-nexr-accent-bright" /> : null}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
