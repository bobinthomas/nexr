import { isPlaceholder, type Text } from "@/content/types";

/** Real text renders as is. A placeholder renders as a visible dashed label so the client sees what is missing. */
export default function TextOrPlaceholder({ value, className = "" }: { value: Text; className?: string }) {
  if (!isPlaceholder(value)) return <span className={className}>{value}</span>;
  return (
    <span
      data-placeholder={value.label}
      className={`type-small inline-block rounded-control border border-dashed border-nexr-muted/70 px-2 py-0.5 font-mono text-nexr-muted ${className}`}
    >
      Placeholder: {value.label}
    </span>
  );
}
