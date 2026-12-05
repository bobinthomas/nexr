import { execFileSync } from "node:child_process";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve(__dirname, "../..");
const BOXES: Record<string, [number, number]> = {
  "ess-chamber": [875, 1562],
  "optical-assembly": [909, 828],
  "testing-inspection": [862, 828],
  "mechanical-integration": [761, 729],
  cleanroom: [1009, 729],
};

describe("crop-facility", () => {
  it("crops five panels at the measured boxes", async () => {
    execFileSync("node", ["scripts/crop-facility.mjs"], { cwd: ROOT, stdio: "pipe" });
    for (const [name, [w, h]] of Object.entries(BOXES)) {
      const meta = await sharp(path.join(ROOT, `public/images/facility/${name}.webp`)).metadata();
      expect([name, meta.format, meta.width, meta.height]).toEqual([name, "webp", w, h]);
    }
  }, 60_000);
});
