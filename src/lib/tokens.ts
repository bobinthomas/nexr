/**
 * NEXR design tokens. The only source of colours and type sizes.
 * accent and accentBright are placeholders until the NEXR logo supplies the
 * real blue from its X. After swapping them, rerun tests/unit/contrast.test.ts.
 */
type TypeRole = {
  mobile: { fontSize: string; lineHeight: string };
  desktop: { fontSize: string; lineHeight: string };
  fontWeight: string;
  letterSpacing: string;
  fontFamily?: "mono";
  textTransform?: "uppercase";
};

/**
 * mobile/desktop are px sizes. A [min, vw, max] tuple makes that size fluid
 * (clamp), so long uppercase words still fit on 320px phones.
 */
type Size = number | [number, number, number];
const size = (v: Size) => (typeof v === "number" ? `${v}px` : `clamp(${v[0]}px, ${v[1]}vw, ${v[2]}px)`);
const lead = (v: Size, lh: number) => (typeof v === "number" ? `${Math.round(v * lh)}px` : `${lh}`);

const role = (
  mobile: Size,
  desktop: Size,
  lineHeight: number,
  fontWeight: string,
  letterSpacing: string,
  extra: Partial<Pick<TypeRole, "fontFamily" | "textTransform">> = {}
): TypeRole => ({
  mobile: { fontSize: size(mobile), lineHeight: lead(mobile, lineHeight) },
  desktop: { fontSize: size(desktop), lineHeight: lead(desktop, lineHeight) },
  fontWeight,
  letterSpacing,
  ...extra,
});

export const tokens = {
  colors: {
    canvas: "#050607",
    panel: "#0E1114",
    panel2: "#161A1E",
    hairline: "#22272C",
    textPrimary: "#F4F6F8",
    textSecondary: "#B8C0C7",
    textMuted: "#8A939B",
    accent: "#2563EB",
    accentBright: "#4C8DFF",
    /** Form errors only. */
    danger: "#FF8A80",
  },
  easing: "cubic-bezier(0.16, 1, 0.3, 1)",
  typography: {
    desktopBreakpoint: "1024px",
    scale: {
      display: role([30, 9.4, 64], [64, 8.4, 120], 0.96, "600", "-0.035em"),
      h1: role([28, 8.6, 44], [44, 6.1, 88], 1.0, "600", "-0.03em"),
      h2: role([24, 7.2, 32], [32, 3.9, 56], 1.08, "600", "-0.03em"),
      h3: role(22, 28, 1.2, "600", "-0.02em"),
      bodyLg: role(18, 20, 1.5, "400", "0em"),
      body: role(16, 17, 1.5, "400", "0em"),
      small: role(14, 14, 1.5, "400", "0em"),
      eyebrow: role(12, 13, 1.4, "500", "0.12em", { fontFamily: "mono", textTransform: "uppercase" }),
      figure: role([30, 10, 56], [56, 6.6, 96], 1.0, "500", "-0.04em", { fontFamily: "mono" }),
    },
  },
} as const;

export type TypeRoleName = keyof typeof tokens.typography.scale;
