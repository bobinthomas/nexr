import type { Config } from "tailwindcss";
import plugin from "tailwindcss/plugin";
import type { CSSRuleObject } from "tailwindcss/types/config";
import { colorVars, tokens } from "./src/lib/tokens";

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

/** Every colour token as a CSS variable on :root, so CSS, inline styles and Tailwind share one source. */
const colorVariables = plugin(({ addBase }) => {
  addBase({ ":root": colorVars() });
});

/** pin: applies only while sections are held in place (html[data-pin="on"]). */
const pinVariant = plugin(({ addVariant }) => {
  addVariant("pin", 'html[data-pin="on"] &');
});

const v = (name: string) => `rgb(var(--nexr-${name}-rgb) / <alpha-value>)`;

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        nexr: {
          canvas: v("canvas"),
          panel: v("panel"),
          "panel-2": v("panel2"),
          hairline: v("hairline"),
          line: v("line"),
          "line-faint": v("line-faint"),
          text: v("text-primary"),
          "text-2": v("text-secondary"),
          muted: v("text-muted"),
          accent: v("accent"),
          "accent-bright": v("accent-bright"),
          danger: v("danger"),
          "studio-light": v("studio-light"),
          "studio-card": v("studio-card"),
          "studio-silver-top": v("studio-silver-top"),
          "studio-silver-bottom": v("studio-silver-bottom"),
          "studio-border": v("studio-border"),
          "slate-dark": v("slate-dark"),
          "slate-card": v("slate-card"),
          ink: v("ink-primary"),
          "ink-2": v("ink-secondary"),
          "ink-muted": v("ink-muted"),
          "accent-ink": v("accent-ink"),
          "accent-ice": v("accent-ice"),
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
  plugins: [typeScale, colorVariables, pinVariant],
};

export default config;
