import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(__dirname, "../..");

function countPhCalls(dir: string): number {
  let n = 0;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) n += countPhCalls(full);
    else if (entry.name.endsWith(".ts")) n += (fs.readFileSync(full, "utf8").match(/\bph\(\s*["'`]/g) ?? []).length;
  }
  return n;
}

describe("check-placeholders", () => {
  it("check-placeholders lists every ph() label", () => {
    const out = execFileSync("node", ["scripts/check-placeholders.mjs", "--json"], { cwd: ROOT, encoding: "utf8" });
    const labels = JSON.parse(out) as { file: string; label: string }[];
    expect(labels.map((l) => l.label)).toContain("Full facility address, Mahape, Navi Mumbai");
    expect(labels.length).toBe(countPhCalls(path.join(ROOT, "src/content")));
  });

  it("strict mode fails while placeholders remain", () => {
    expect(() => execFileSync("node", ["scripts/check-placeholders.mjs", "--strict"], { cwd: ROOT, stdio: "pipe" })).toThrow();
  });
});
