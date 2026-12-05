import type { Config } from "tailwindcss";
import plugin from "tailwindcss/plugin";
import type { CSSRuleObject } from "tailwindcss/types/config";
import { tokens } from "./src/lib/tokens";

/**
 * One responsive class per type role from tokens.typography.scale:
 * .type-display, .type-h1, .type-body-lg, .type-eyebrow, …
 * Mobile values by default, desktop values from the lg breakpoint up.
 */
const typeScale = plugin(({ addComponents }) => {
  const { scale, desktopBreakpoint } = tokens.typography;
  const kebab = (s: string) => s.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);
  const components: CSSRuleObject = {};

  for (const [name, t] of Object.entries(scale)) {
    components[`.type-${kebab(name)}`] = {
      fontSize: t.mobile.fontSize,
      lineHeight: t.mobile.lineHeight,
      fontWeight: t.fontWeight,
      letterSpacing: t.letterSpacing,
      ...("fontFamily" in t && t.fontFamily === "mono" ? { fontFamily: "var(--font-mono), ui-monospace, monospace" } : {}),
      ...("textTransform" in t ? { textTransform: t.textTransform } : {}),
      [`@media (min-width: ${desktopBreakpoint})`]: {
        fontSize: t.desktop.fontSize,
        lineHeight: t.desktop.lineHeight,
      },
    };
  }

  addComponents(components);
});

const c = tokens.colors;

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        nexr: {
          canvas: c.canvas,
          panel: c.panel,
          "panel-2": c.panel2,
          hairline: c.hairline,
          text: c.textPrimary,
          "text-2": c.textSecondary,
          muted: c.textMuted,
          accent: c.accent,
          "accent-bright": c.accentBright,
          danger: c.danger,
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      borderRadius: { card: "4px", control: "2px" },
      transitionTimingFunction: { nexr: tokens.easing },
      maxWidth: { page: "1440px" },
      spacing: { inset: "clamp(20px, 5.8vw, 84px)" },
    },
  },
  plugins: [typeScale],
};

export default config;
