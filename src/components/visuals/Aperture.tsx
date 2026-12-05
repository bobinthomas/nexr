import { tokens } from "@/lib/tokens";
import { bladeAttr } from "./aperture-geometry";

const C = tokens.colors;

type Props = { blades?: number; openness?: number; className?: string; idPrefix?: string };

/** Updates every blade inside `root` to a new openness. Used by scroll timelines. */
export function setApertureOpenness(root: Element, openness: number) {
  const blades = root.querySelectorAll<SVGGElement>("[data-blade]");
  blades.forEach((b, i) => b.setAttribute("transform", bladeAttr(i, blades.length, openness)));
}

const BLADE = "M -72 34 L 74 34 L 128 -168 L -26 -206 Z";

/**
 * Lens iris drawn in SVG. Server output already sits at `openness`, so it is
 * finished without JavaScript. Purely decorative.
 */
export default function Aperture({ blades = 8, openness = 0.35, className = "", idPrefix = "ap" }: Props) {
  const clip = `${idPrefix}-clip`;
  const glow = `${idPrefix}-glow`;
  return (
    <svg viewBox="-200 -200 400 400" aria-hidden="true" focusable="false" className={className} data-aperture>
      <defs>
        <clipPath id={clip}>
          <circle r="186" />
        </clipPath>
        <radialGradient id={glow}>
          <stop offset="0" stopColor={C.accentBright} stopOpacity="0.9" />
          <stop offset="0.35" stopColor={C.accent} stopOpacity="0.35" />
          <stop offset="1" stopColor={C.accent} stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle r="150" fill={`url(#${glow})`} data-aperture-glow />
      <g clipPath={`url(#${clip})`}>
        {Array.from({ length: blades }, (_, i) => (
          <g key={i} data-blade transform={bladeAttr(i, blades, openness)}>
            <path d={BLADE} fill={C.panel} stroke={C.line} strokeWidth="1" />
          </g>
        ))}
      </g>
      <circle r="188" fill="none" stroke={C.line} strokeWidth="1.5" />
      <circle r="196" fill="none" stroke={C.hairline} strokeWidth="1" />
      {Array.from({ length: 72 }, (_, i) => {
        const a = (i * 5 * Math.PI) / 180;
        const long = i % 6 === 0;
        const r1 = 196;
        const r2 = long ? 210 : 203;
        return (
          <line
            key={i}
            x1={(Math.cos(a) * r1).toFixed(2)}
            y1={(Math.sin(a) * r1).toFixed(2)}
            x2={(Math.cos(a) * r2).toFixed(2)}
            y2={(Math.sin(a) * r2).toFixed(2)}
            stroke={long ? C.textMuted : C.lineFaint}
            strokeWidth="1"
          />
        );
      })}
    </svg>
  );
}
