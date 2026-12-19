"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CONTACT, NAV, PARENTS, PARTNER_CTA, SITE, type Parent } from "@/content/site";
import { isPlaceholder } from "@/content/types";
import TextOrPlaceholder from "@/components/ui/TextOrPlaceholder";
import Logo from "./Logo";

/** One component for both parents, so neither is ever styled differently. */
function ParentCredit({ parent }: { parent: Parent }) {
  return (
    <li data-parent={parent.name} className="flex flex-col gap-3 border-t border-nexr-hairline pt-4">
      <TextOrPlaceholder value={parent.logo} />
      {isPlaceholder(parent.href) ? (
        <span className="type-body text-nexr-text">{parent.name}</span>
      ) : (
        <a href={parent.href} className="type-body text-nexr-text hover:text-nexr-accent-bright" rel="noopener">
          {parent.name}
        </a>
      )}
    </li>
  );
}

export default function Footer() {
  const pathname = usePathname();
  if (pathname === "/" || pathname === "/about" || pathname === "/facility" || pathname === "/infrastructure" || pathname === "/partner" || pathname === "/careers" || pathname === "/products" || pathname === "/services" || pathname === "/manufacturing" || pathname === "/people") return null;
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-nexr-hairline bg-nexr-canvas">
      <div className="mx-auto grid max-w-page gap-12 px-inset py-16 lg:grid-cols-12 lg:py-24">
        <div className="lg:col-span-5">
          <Logo />
          <p className="type-body mt-6 max-w-[28rem] text-nexr-text-2">
            A joint venture of {PARENTS[0].name} and {PARENTS[1].name}
          </p>
          <ul className="mt-8 grid max-w-[28rem] grid-cols-2 gap-6">
            {PARENTS.map((p) => (
              <ParentCredit key={p.name} parent={p} />
            ))}
          </ul>
        </div>

        <nav aria-label="Footer" className="lg:col-span-3">
          <p className="type-eyebrow text-nexr-muted">Explore</p>
          <ul className="mt-5 flex flex-col gap-3">
            {[...NAV, PARTNER_CTA].map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="type-body text-nexr-text-2 transition-colors hover:text-nexr-text">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-4">
          <p className="type-eyebrow text-nexr-muted">Facility</p>
          <address className="type-body mt-5 flex flex-col gap-3 not-italic text-nexr-text-2">
            <span>{SITE.location}</span>
            <TextOrPlaceholder value={CONTACT.address} />
            <TextOrPlaceholder value={CONTACT.email} />
            <TextOrPlaceholder value={CONTACT.phone} />
            <TextOrPlaceholder value={CONTACT.linkedin} />
          </address>
        </div>
      </div>
      <div className="border-t border-nexr-hairline">
        <div className="type-small mx-auto flex max-w-page flex-col gap-3 px-inset py-6 text-nexr-muted sm:flex-row sm:justify-between">
          <span>
            © {year} {SITE.name}
          </span>
          <Link href="/privacy" className="hover:text-nexr-text">
            Privacy notice
          </Link>
        </div>
      </div>
    </footer>
  );
}
