#!/usr/bin/env node
/**
 * Cuts the five facility photos out of the client's collage and gives them the
 * dark, cool treatment so they sit on the black site. Writes public/images/facility/*.webp.
 * Swap in full-size originals when the client supplies them.
 */
import fs from "node:fs";
import sharp from "sharp";

const SOURCE = "assets/source/facility-collage.png"; // 2656 × 1562
const OUT = "public/images/facility";

/** left, top, width, height in the collage */
const BOXES = {
  "ess-chamber": [0, 0, 875, 1562],
  "optical-assembly": [880, 0, 909, 828],
  "test-kit": [1794, 0, 862, 828],
  "measuring-machine": [880, 833, 761, 729],
  "optical-table-wide": [1647, 833, 1009, 729], // same optical table as optical-assembly, another angle
};

fs.mkdirSync(OUT, { recursive: true });
for (const [name, [left, top, width, height]] of Object.entries(BOXES)) {
  await sharp(SOURCE)
    .extract({ left, top, width, height })
    .modulate({ brightness: 0.5, saturation: 0 })
    .linear(1.15, -18)
    .tint("#b8c6dc")
    .webp({ quality: 78 })
    .toFile(`${OUT}/${name}.webp`);
  console.log(`${OUT}/${name}.webp ${width}×${height}`);
}
