"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { SITE, V2_NAV } from "@/content/site";

const CARD_STYLES = [
  "bg-nexr-slate-card text-nexr-text border-nexr-hairline",
  "bg-nexr-line text-nexr-text border-nexr-line-faint",
  "bg-nexr-studio-card text-nexr-ink border-nexr-studio-border",
  "bg-nexr-studio-silver-top text-nexr-ink border-nexr-studio-border",
  "bg-nexr-accent text-white border-nexr-accent",
  "bg-nexr-accent-bright text-nexr-ink border-nexr-accent-bright",
];

export default function V2Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const items = V2_NAV;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled ? "px-inset pt-3" : ""
        }`}
      >
        <a
          href="#main"
          className="type-small sr-only left-4 top-4 z-50 rounded-full bg-nexr-accent px-4 py-2 text-white focus:not-sr-only focus:absolute"
        >
          Skip to content
        </a>
        <div
          className={`mx-auto flex max-w-page items-center justify-between gap-4 transition-all duration-300 ${
            scrolled
              ? "h-[60px] rounded-full border border-white/45 bg-white/45 px-4 text-nexr-ink shadow-lg backdrop-blur-2xl sm:px-6"
              : "h-[72px] border-b border-transparent bg-transparent px-inset text-nexr-text"
          }`}
        >
          <Link
            href="/v2"
            className={`flex items-center rounded-[8px] px-2 py-1 transition-colors ${
              scrolled ? "" : "bg-white/95"
            }`}
          >
            <Image
              src="/images/v2/nexr-logo.png"
              alt={SITE.name}
              width={136}
              height={42}
              priority
              className="h-7 w-auto object-contain"
            />
          </Link>

          {/* Conventional desktop nav aligned right */}
          <nav aria-label="Main" className="hidden flex-1 items-center justify-end gap-4 pl-6 lg:flex">
            <ul className="flex items-center gap-1.5 xl:gap-3">
              {V2_NAV.slice(0, -1).map((item) => {
                const isBlank = item.href === "#";
                const isActive = !isBlank && item.href === pathname;
                return (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      aria-current={isActive ? "page" : undefined}
                      onClick={isBlank ? (e) => e.preventDefault() : undefined}
                      className={`type-small inline-flex items-center whitespace-nowrap rounded-full px-3 py-1.5 transition-colors ${
                        isActive
                          ? scrolled
                            ? "bg-nexr-accent-bright/15 font-semibold text-nexr-accent-ink"
                            : "bg-white/10 font-semibold text-nexr-accent-bright"
                          : scrolled
                            ? "font-medium text-nexr-ink-2 hover:text-nexr-ink"
                            : "font-medium text-nexr-text-2 hover:text-nexr-text"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
            {V2_NAV.length > 0 ? (
              <Link
                href={V2_NAV[V2_NAV.length - 1].href}
                className="type-small inline-flex shrink-0 items-center gap-2 rounded-full bg-nexr-accent-bright px-5 py-2.5 font-semibold text-nexr-ink transition-transform duration-300 ease-nexr hover:-translate-y-0.5"
              >
                {V2_NAV[V2_NAV.length - 1].label} →
              </Link>
            ) : null}
          </nav>

          {/* Mobile MENU == trigger */}
          <button
            type="button"
            aria-expanded={open}
            aria-controls="v2-bento-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(true)}
            className={`inline-flex items-center gap-3.5 rounded-[6px] px-3 py-2 font-mono text-[13px] font-medium uppercase tracking-[0.14em] transition-colors lg:hidden ${
              scrolled ? "text-nexr-ink hover:bg-nexr-studio-card" : "text-nexr-text hover:bg-white/10"
            }`}
          >
            <span>MENU</span>
            <span aria-hidden="true" className="flex flex-col gap-[5px]">
              <span className={`block h-[2px] w-7 ${scrolled ? "bg-nexr-ink" : "bg-nexr-text"}`} />
              <span className={`block h-[2px] w-7 ${scrolled ? "bg-nexr-ink" : "bg-nexr-text"}`} />
            </span>
          </button>
        </div>
      </header>

      {/* 60% Bento Navigation Drawer */}
      {open ? (
        <div
          id="v2-bento-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-[60] flex justify-end bg-nexr-canvas/60 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full flex-col overflow-y-auto border-l border-nexr-hairline bg-nexr-slate-dark px-6 py-6 text-nexr-text shadow-2xl md:w-[60vw] md:px-10"
          >
            <div className="flex w-full items-center justify-between pb-6">
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-nexr-text-2">
                MENU
              </span>
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setOpen(false)}
                className="flex h-9 w-9 items-center justify-center rounded-[4px] border border-nexr-hairline text-nexr-text transition-colors hover:border-nexr-accent-bright hover:text-nexr-accent-bright"
              >
                ✕
              </button>
            </div>

            <nav aria-label="Main" className="flex w-full flex-1 items-stretch pb-4">
              <ul className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2">
                {items.map((item, idx) => (
                  <li key={item.label} className="flex">
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className={`group flex min-h-[120px] w-full flex-col justify-between rounded-[8px] border p-5 transition-transform duration-300 ease-nexr hover:-translate-y-0.5 md:min-h-[150px] ${
                        CARD_STYLES[idx % CARD_STYLES.length]
                      }`}
                    >
                      <span className="type-h3 font-medium">{item.label}</span>
                      <div className="flex items-center justify-between opacity-70 transition-opacity group-hover:opacity-100">
                        <span className="font-mono text-[11px] tracking-[0.12em]">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span aria-hidden="true">→</span>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      ) : null}
    </>
  );
}
