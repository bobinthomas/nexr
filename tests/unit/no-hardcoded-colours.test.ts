import fs from "node:fs";
import path from "node:path";
import { tokens } from "@/lib/tokens";

const SRC = path.resolve(__dirname, "../../src");
const HEX = /#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3}\b/g;
const RGB_LITERAL = /rgba?\(\s*\d/g;

function files(dir: string, out: string[] = []): string[] {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) files(full, out);
    else if (/\.(ts|tsx|css)$/.test(e.name)) out.push(full);
  }
  return out;
}

describe("colours come only from tokens", () => {
  it("no hex or rgb() literals in src outside tokens.ts", () => {
    const offenders: string[] = [];
    for (const f of files(SRC)) {
      if (f.endsWith(path.join("lib", "tokens.ts"))) continue;
      const src = fs.readFileSync(f, "utf8");
      for (const m of [...src.matchAll(HEX), ...src.matchAll(RGB_LITERAL)]) offenders.push(`${path.relative(SRC, f)}: ${m[0]}`);
    }
    expect(offenders).toEqual([]);
  });

  it("the favicon uses the token blue", () => {
    const icon = fs.readFileSync(path.join(SRC, "app/icon.svg"), "utf8");
    expect(icon).toContain(tokens.colors.accentBright);
    expect(icon).toContain(tokens.colors.canvas);
  });
});
