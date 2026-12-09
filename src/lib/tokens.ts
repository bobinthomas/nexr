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
type Size = number | [number, number, number] | string;
const size = (v: Size) => (typeof v === "number" ? `${v}px` : typeof v === "string" ? v : `clamp(${v[0]}px, ${v[1]}vw, ${v[2]}px)`);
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
    /** Drawn line work: aperture blades and housing, faint drawing details. */
    line: "#2C333A",
    lineFaint: "#3A4249",
    textPrimary: "#F4F6F8",
    textSecondary: "#B8C0C7",
    textMuted: "#8A939B",
    accent: "#00709E",
    accentBright: "#04BCFF",
    /** Form errors only. */
    danger: "#FF8A80",
    /** V2 light studio, industrial silver, dark slate, and animated gradient tokens. */
    studioLight: "#F5F6F7",
    studioCard: "#EAECEF",
    studioSilverTop: "#C6CCD1",
    studioSilverBottom: "#ECEEF0",
    studioBorder: "#D4D8DD",
    slateDark: "#12161A",
    slateCard: "#1B2026",
    inkPrimary: "#111418",
    inkSecondary: "#3B424A",
    inkMuted: "#555E68",
    accentInk: "#006D99",
    accentIce: "#C4EEFF",
    gradStart: "#04BCFF",
    gradMid: "#0095D9",
    gradEnd: "#0072B5",
  },
  orbShowcase: {
    canvas: "#F3F2EE",
    surface: "#FFFFFF",
    ink: "#141414",
    muted: "#9A9893",
    track: "#ECECEC",
    cobalt: "#061FB8",
    royalBlue: "#1E4BFF",
    periwinkle: "#9BB2FF",
    milkyWhite: "#F7F9FF",
  },
  easing: "cubic-bezier(0.16, 1, 0.3, 1)",
  typography: {
    desktopBreakpoint: "1024px",
    scale: {
      /** Desktop size also follows the window height, so the hero always fits on screen. */
      display: role([30, 9.4, 64], "clamp(48px, min(8.4vw, 11.5svh), 72px)", 0.96, "600", "-0.035em"),
      /** Section headings inside a held (pinned) section: sized by window height. */
      h2Held: role([24, 7.2, 32], "clamp(28px, min(3.9vw, 5svh), 52px)", 1.08, "600", "-0.03em"),
      h1: role([28, 8.6, 44], [44, 6.1, 72], 1.0, "600", "-0.03em"),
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

/** "#4C8DFF" -> "76 141 255", for rgb(var(--x-rgb) / alpha) in CSS. */
export const rgbTriplet = (hex: string) => {
  const h = hex.replace("#", "");
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)).join(" ");
};

/** CSS custom properties for every colour token: --nexr-<name> and --nexr-<name>-rgb. */
export const colorVars = (): Record<string, string> => {
  const vars: Record<string, string> = {};
  for (const [name, hex] of Object.entries(tokens.colors)) {
    const kebab = name.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);
    vars[`--nexr-${kebab}`] = hex;
    vars[`--nexr-${kebab}-rgb`] = rgbTriplet(hex);
  }
  return vars;
};
