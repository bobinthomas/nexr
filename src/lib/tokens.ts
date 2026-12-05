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

const role = (
  mobile: number,
  desktop: number,
  lineHeight: number,
  fontWeight: string,
  letterSpacing: string,
  extra: Partial<Pick<TypeRole, "fontFamily" | "textTransform">> = {}
): TypeRole => ({
  mobile: { fontSize: `${mobile}px`, lineHeight: `${Math.round(mobile * lineHeight)}px` },
  desktop: { fontSize: `${desktop}px`, lineHeight: `${Math.round(desktop * lineHeight)}px` },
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
  },
  easing: "cubic-bezier(0.16, 1, 0.3, 1)",
  typography: {
    desktopBreakpoint: "1024px",
    scale: {
      display: role(56, 120, 1.0, "600", "-0.03em"),
      h1: role(44, 88, 1.0, "600", "-0.03em"),
      h2: role(32, 56, 1.1, "600", "-0.03em"),
      h3: role(22, 28, 1.2, "600", "-0.02em"),
      bodyLg: role(18, 20, 1.5, "400", "0em"),
      body: role(16, 17, 1.5, "400", "0em"),
      small: role(14, 14, 1.5, "400", "0em"),
      eyebrow: role(12, 13, 1.4, "500", "0.12em", { fontFamily: "mono", textTransform: "uppercase" }),
      figure: role(56, 96, 1.0, "500", "-0.04em", { fontFamily: "mono" }),
    },
  },
} as const;

export type TypeRoleName = keyof typeof tokens.typography.scale;
