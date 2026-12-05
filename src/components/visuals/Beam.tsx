type Props = { points: number; lit?: number; className?: string };

/**
 * A horizontal light beam with evenly spaced stops. Server output shows `lit`
 * stops lit (default: all). Timelines animate [data-beam-fill] (scaleX) and
 * toggle data-lit on [data-beam-stop].
 */
export default function Beam({ points, lit = points, className = "" }: Props) {
  return (
    <div aria-hidden="true" data-beam className={`relative h-6 ${className}`}>
      <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-nexr-hairline" />
      <div
        data-beam-fill
        style={{ transform: `translateY(-50%) scaleX(${points <= 1 ? (lit > 0 ? 1 : 0) : Math.max(0, lit - 1) / (points - 1)})` }}
        className="absolute inset-x-0 top-1/2 h-px origin-left bg-gradient-to-r from-nexr-accent/0 via-nexr-accent-bright to-nexr-accent-bright shadow-[0_0_12px_rgb(var(--nexr-accent-bright-rgb)/0.8)]"
      />
      {Array.from({ length: points }, (_, i) => (
        <span
          key={i}
          data-beam-stop
          data-lit={i < lit ? "true" : "false"}
          className="absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border border-nexr-muted bg-nexr-canvas transition-colors duration-500 data-[lit=true]:border-nexr-accent-bright data-[lit=true]:bg-nexr-accent-bright data-[lit=true]:shadow-[0_0_14px_rgb(var(--nexr-accent-bright-rgb)/0.9)]"
          style={{ left: points === 1 ? "50%" : `${(i / (points - 1)) * 100}%` }}
        />
      ))}
    </div>
  );
}
