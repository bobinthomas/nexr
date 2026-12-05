/** Faint measurement grid background. Parent must be `relative`. */
export default function MeasureGrid({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 ${className}`}
      style={{
        backgroundImage:
          "linear-gradient(to right, rgb(var(--nexr-text-primary-rgb) / 0.045) 1px, transparent 1px), linear-gradient(to bottom, rgb(var(--nexr-text-primary-rgb) / 0.045) 1px, transparent 1px)",
        backgroundSize: "96px 96px",
        maskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
        WebkitMaskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
      }}
    />
  );
}
