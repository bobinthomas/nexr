#!/usr/bin/env node
/** Renders public/og-image.png (1200×630) from an SVG. Rerun after the real logo arrives. */
import sharp from "sharp";

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#050607"/>
  <g stroke="#22272C" stroke-width="1">
    ${Array.from({ length: 13 }, (_, i) => `<line x1="${i * 100}" y1="0" x2="${i * 100}" y2="630"/>`).join("")}
    ${Array.from({ length: 7 }, (_, i) => `<line x1="0" y1="${i * 100 + 15}" x2="1200" y2="${i * 100 + 15}"/>`).join("")}
  </g>
  <circle cx="960" cy="315" r="180" fill="none" stroke="#4C8DFF" stroke-opacity="0.5"/>
  <circle cx="960" cy="315" r="120" fill="none" stroke="#B8C0C7" stroke-opacity="0.35"/>
  <circle cx="960" cy="315" r="6" fill="#4C8DFF"/>
  <text x="80" y="150" font-family="Helvetica, Arial, sans-serif" font-size="56" font-weight="700" letter-spacing="5" fill="#F4F6F8">NE<tspan fill="#4C8DFF">X</tspan>R</text>
  <text x="80" y="190" font-family="Helvetica, Arial, sans-serif" font-size="18" letter-spacing="4" fill="#8A939B">OPTRONICS</text>
  <text x="80" y="420" font-family="Helvetica, Arial, sans-serif" font-size="64" font-weight="700" letter-spacing="-1" fill="#F4F6F8">ADVANCED</text>
  <text x="80" y="490" font-family="Helvetica, Arial, sans-serif" font-size="64" font-weight="700" letter-spacing="-1" fill="#F4F6F8">ELECTRO-OPTIC SYSTEMS</text>
  <text x="80" y="550" font-family="Helvetica, Arial, sans-serif" font-size="22" fill="#B8C0C7">Build-to-Print Manufacturing. Global Technology. Made in India.</text>
</svg>`;

await sharp(Buffer.from(svg)).png().toFile("public/og-image.png");
console.log("Wrote public/og-image.png");
