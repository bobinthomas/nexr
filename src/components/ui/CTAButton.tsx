import Link from "next/link";
import type { MouseEventHandler, ReactNode } from "react";

type Props = {
  variant?: "primary" | "ghost";
  href?: string;
  type?: "button" | "submit";
  onClick?: MouseEventHandler<HTMLElement>;
  disabled?: boolean;
  className?: string;
  children: ReactNode;
};

const base =
  "group inline-flex h-12 items-center gap-3 rounded-control px-6 type-small font-medium uppercase !tracking-[0.06em] transition-colors duration-300 ease-nexr disabled:cursor-not-allowed disabled:opacity-60";
const variants = {
  primary: "bg-nexr-accent text-white hover:bg-nexr-accent/85",
  ghost: "border border-nexr-hairline text-nexr-text hover:border-nexr-accent-bright",
};

function Arrow() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" className="h-4 w-4 transition-transform duration-300 ease-nexr group-hover:translate-x-1">
      <path d="M2 8h11M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export default function CTAButton({ variant = "primary", href, type = "button", onClick, disabled, className = "", children }: Props) {
  const cls = `${base} ${variants[variant]} ${className}`;
  if (href) {
    return (
      <Link href={href} className={cls} onClick={onClick}>
        {children}
        <Arrow />
      </Link>
    );
  }
  return (
    <button type={type} className={cls} onClick={onClick} disabled={disabled}>
      {children}
      <Arrow />
    </button>
  );
}
