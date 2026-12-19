"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { NAV, PARTNER_CTA } from "@/content/site";
import CTAButton from "@/components/ui/CTAButton";
import Logo from "./Logo";
import MobileMenu from "./MobileMenu";

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  if (pathname === "/" || pathname === "/about" || pathname === "/facility" || pathname === "/infrastructure" || pathname === "/partner" || pathname === "/careers" || pathname === "/products" || pathname === "/services" || pathname === "/manufacturing" || pathname === "/people") return null;

  const solid = scrolled || open;

  return (
    <>
    <header
      data-scrolled={solid ? "true" : "false"}
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-500 ease-nexr ${
        solid ? "border-nexr-hairline bg-nexr-canvas/80 backdrop-blur-md" : "border-transparent bg-transparent"
      }`}
    >
      <a href="#main" className="type-small sr-only left-4 top-4 z-50 rounded-control bg-nexr-accent px-4 py-2 text-white focus:not-sr-only focus:absolute">
        Skip to content
      </a>
      <div className="mx-auto flex h-[72px] max-w-page items-center justify-between gap-6 px-inset">
        <Logo />
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {NAV.map((item) => {
              const active = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`type-small relative py-2 transition-colors duration-300 hover:text-nexr-text ${
                      active ? "text-nexr-text" : "text-nexr-text-2"
                    }`}
                  >
                    {item.label}
                    {active ? <span aria-hidden="true" className="absolute inset-x-0 -bottom-0.5 h-px bg-nexr-accent-bright" /> : null}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="hidden lg:block">
          <CTAButton href={PARTNER_CTA.href}>{PARTNER_CTA.label}</CTAButton>
        </div>
        <button
          ref={toggleRef}
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-control border border-nexr-hairline lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span aria-hidden="true" className="relative block h-3 w-5">
            <span className={`absolute left-0 top-0 h-px w-5 bg-nexr-text transition-transform duration-300 ${open ? "translate-y-1.5 rotate-45" : ""}`} />
            <span className={`absolute bottom-0 left-0 h-px w-5 bg-nexr-text transition-transform duration-300 ${open ? "-translate-y-1.5 -rotate-45" : ""}`} />
          </span>
        </button>
      </div>
    </header>
    {/* Outside the header: its backdrop-filter would trap a fixed child. */}
    <MobileMenu open={open} onClose={close} toggleRef={toggleRef} />
    </>
  );
}
