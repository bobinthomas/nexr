import { formatHeading } from "@/lib/format-heading";

type Props = {
  text: string;
  as?: "h1" | "h2" | "h3";
  className?: string;
  /** Number of leading words to render with the animated gradient; defaults to spanning into the second line. */
  gradientWords?: number;
  tone?: "light" | "dark";
};

export default function GradientHeading({ text, as = "h2", className = "", gradientWords, tone = "light" }: Props) {
  const formatted = formatHeading(text);
  const words = formatted.split(" ");
  // Span ~75% of words (minimum 3 when >= 4 words) so the gradient always extends onto the second line.
  const defaultSplit = words.length <= 2 ? words.length : Math.max(Math.min(words.length - 1, 3), Math.ceil(words.length * 0.75));
  const splitAt = gradientWords ?? defaultSplit;
  const lead = words.slice(0, splitAt).join(" ");
  const tail = words.slice(splitAt).join(" ");
  const tailColor = tone === "dark" ? "text-nexr-text" : "text-nexr-ink";
  const gradClass = tone === "dark" ? "nexr-gradient-text-dark" : "nexr-gradient-text";
  const Tag = as;

  return (
    <Tag className={className}>
      <span className={gradClass}>{lead}</span>
      {tail ? <span className={tailColor}> {tail}</span> : null}
    </Tag>
  );
}
