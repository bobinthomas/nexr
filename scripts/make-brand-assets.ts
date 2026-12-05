/**
 * Writes src/app/icon.svg and public/og-image.png from the colour tokens.
 * Rerun (pnpm make:brand) after the real logo blue goes into src/lib/tokens.ts.
 */
import fs from "node:fs";
import sharp from "sharp";
import { tokens } from "../src/lib/tokens";

const C = tokens.colors;

const icon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="${C.canvas}"/><path d="M18 16 L46 48 M46 16 L18 48" stroke="${C.accentBright}" stroke-width="7" stroke-linecap="square"/></svg>
`;
fs.writeFileSync("src/app/icon.svg", icon);

const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="${C.canvas}"/>
  <g stroke="${C.hairline}" stroke-width="1">
    ${Array.from({ length: 13 }, (_, i) => `<line x1="${i * 100}" y1="0" x2="${i * 100}" y2="630"/>`).join("")}
    ${Array.from({ length: 7 }, (_, i) => `<line x1="0" y1="${i * 100 + 15}" x2="1200" y2="${i * 100 + 15}"/>`).join("")}
  </g>
  <circle cx="960" cy="315" r="180" fill="none" stroke="${C.accentBright}" stroke-opacity="0.5"/>
  <circle cx="960" cy="315" r="120" fill="none" stroke="${C.textSecondary}" stroke-opacity="0.35"/>
  <circle cx="960" cy="315" r="6" fill="${C.accentBright}"/>
  <text x="80" y="150" font-family="Helvetica, Arial, sans-serif" font-size="56" font-weight="700" letter-spacing="5" fill="${C.textPrimary}">NE<tspan fill="${C.accentBright}">X</tspan>R</text>
  <text x="80" y="190" font-family="Helvetica, Arial, sans-serif" font-size="18" letter-spacing="4" fill="${C.textMuted}">OPTRONICS</text>
  <text x="80" y="420" font-family="Helvetica, Arial, sans-serif" font-size="64" font-weight="700" letter-spacing="-1" fill="${C.textPrimary}">ADVANCED</text>
  <text x="80" y="490" font-family="Helvetica, Arial, sans-serif" font-size="64" font-weight="700" letter-spacing="-1" fill="${C.textPrimary}">ELECTRO-OPTIC SYSTEMS</text>
  <text x="80" y="550" font-family="Helvetica, Arial, sans-serif" font-size="22" fill="${C.textSecondary}">Build-to-Print Manufacturing. Global Technology. Made in India.</text>
</svg>`;

sharp(Buffer.from(og))
  .png()
  .toFile("public/og-image.png")
  .then(() => console.log("Wrote src/app/icon.svg and public/og-image.png"));
