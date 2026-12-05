import Link from "next/link";

/** Temporary wordmark until the real NEXR logo arrives. The X carries the brand blue. */
export default function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" aria-label="NEXR Optronics home" className={`inline-flex items-baseline gap-2 ${className}`}>
      <span aria-hidden="true" className="type-h3 font-bold !leading-none !tracking-[0.08em] text-nexr-text">
        NE<span className="text-nexr-accent-bright">X</span>R
      </span>
      <span aria-hidden="true" className="type-eyebrow hidden text-nexr-muted sm:inline">
        Optronics
      </span>
    </Link>
  );
}
