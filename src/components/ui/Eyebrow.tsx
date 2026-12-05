export default function Eyebrow({ number, children, className = "" }: { number?: string; children: React.ReactNode; className?: string }) {
  return (
    <p className={`type-eyebrow flex items-center gap-3 text-nexr-muted ${className}`}>
      <span aria-hidden="true" className="h-px w-6 bg-nexr-muted/60" />
      <span>
        {number ? `${number} / ` : ""}
        {children}
      </span>
    </p>
  );
}
