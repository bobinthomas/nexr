import fs from "node:fs";
import path from "node:path";
import { HOME } from "@/content/home";

const KEYS = ["Eyebrow", "Title", "Headline", "Subline", "Subhead", "Body 1", "Body 2", "Body", "Intro", "List title", "CTA", "Closing line"];
const stripNumber = (s: string) => s.replace(/^\d{2}\.\s+/, "").trim();

function clientStrings(): string[] {
  const md = fs.readFileSync(path.resolve(__dirname, "../../docs/content/nexr-homepage-copy.md"), "utf8");
  const body = md.slice(md.indexOf("## 01"));
  const out: string[] = [];
  for (const raw of body.split("\n")) {
    if (!raw.startsWith("- ")) continue;
    const line = raw.slice(2).trim();
    if (line.startsWith("Eyebrow: 08.")) continue;
    if (line.includes("|")) {
      out.push(...line.split("|").map((p) => stripNumber(p)));
      continue;
    }
    const key = KEYS.find((k) => line.startsWith(`${k}: `));
    if (key) out.push(stripNumber(line.slice(key.length + 2)));
    else if (!line.includes(":")) out.push(line);
  }
  return out.filter(Boolean);
}

describe("homepage copy", () => {
  it("every client string appears in HOME", () => {
    const strings = clientStrings();
    expect(strings.length).toBeGreaterThan(60);
    const haystack = JSON.stringify(HOME);
    const missing = strings.filter((s) => !haystack.includes(JSON.stringify(s).slice(1, -1)));
    expect(missing).toEqual([]);
  });
});
