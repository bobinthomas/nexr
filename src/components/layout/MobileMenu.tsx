"use client";

import Link from "next/link";
import { useEffect, useRef, type RefObject } from "react";
import { NAV, PARTNER_CTA } from "@/content/site";

type Props = { open: boolean; onClose: () => void; toggleRef: RefObject<HTMLButtonElement | null> };

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

export default function MobileMenu({ open, onClose, toggleRef }: Props) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    const toggle = toggleRef.current;
    panel?.querySelector<HTMLElement>(FOCUSABLE)?.focus();
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        toggle?.focus();
        return;
      }
      if (e.key !== "Tab" || !panel) return;
      const items = [toggle, ...panel.querySelectorAll<HTMLElement>(FOCUSABLE)].filter(Boolean) as HTMLElement[];
      const i = items.indexOf(document.activeElement as HTMLElement);
      e.preventDefault();
      const next = e.shiftKey ? (i <= 0 ? items.length - 1 : i - 1) : i === items.length - 1 ? 0 : i + 1;
      items[next]?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose, toggleRef]);

  if (!open) return null;

  return (
    <div
      id="mobile-menu"
      ref={panelRef}
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      className="fixed inset-x-0 bottom-0 top-[72px] z-40 overflow-y-auto border-t border-nexr-hairline bg-nexr-canvas px-inset pb-10 pt-8 lg:hidden"
    >
      <nav aria-label="Mobile">
        <ul className="flex flex-col">
          {NAV.map((item) => (
            <li key={item.href} className="border-b border-nexr-hairline">
              <Link href={item.href} onClick={onClose} className="type-h3 flex items-center justify-between py-5 text-nexr-text">
                {item.label}
                <span aria-hidden="true" className="text-nexr-muted">→</span>
              </Link>
            </li>
          ))}
        </ul>
        <Link
          href={PARTNER_CTA.href}
          onClick={onClose}
          className="type-small mt-10 flex h-12 items-center justify-center rounded-control bg-nexr-accent font-medium uppercase !tracking-[0.06em] text-white"
        >
          {PARTNER_CTA.label}
        </Link>
      </nav>
    </div>
  );
}
