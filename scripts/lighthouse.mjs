#!/usr/bin/env node
/**
 * Lighthouse scores for key pages against a running `pnpm start` (default http://localhost:3100).
 *   node scripts/lighthouse.mjs [baseUrl]
 * Uses system Chrome (CHROME_PATH, default /usr/bin/google-chrome). Exits 1 if any page misses the bar.
 */
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const BASE = process.argv[2] ?? "http://localhost:3100";
const PAGES = ["/", "/capabilities"];
const BAR = { mobile: { performance: 95 }, desktop: { performance: 98 }, accessibility: 95, "best-practices": 95 };
const chrome = process.env.CHROME_PATH ?? "/usr/bin/google-chrome";
const bin = path.resolve("node_modules/.bin/lighthouse");

let failed = false;
for (const page of PAGES) {
  for (const form of ["mobile", "desktop"]) {
    const out = path.join(os.tmpdir(), `lh-${form}-${page.replace(/\W/g, "_") || "home"}.json`);
    const args = [
      BASE + page,
      "--quiet",
      "--output=json",
      `--output-path=${out}`,
      "--only-categories=performance,accessibility,best-practices",
      "--chrome-flags=--headless=new --no-sandbox",
      ...(form === "desktop" ? ["--preset=desktop"] : []),
    ];
    execFileSync(bin, args, { env: { ...process.env, CHROME_PATH: chrome }, stdio: "pipe" });
    const r = JSON.parse(fs.readFileSync(out, "utf8"));
    const s = (k) => Math.round(r.categories[k].score * 100);
    const cls = r.audits["cumulative-layout-shift"].numericValue;
    const lcp = r.audits["largest-contentful-paint"].numericValue;
    const row = { page, form, performance: s("performance"), accessibility: s("accessibility"), "best-practices": s("best-practices"), lcpMs: Math.round(lcp), cls: +cls.toFixed(3) };
    const miss =
      row.performance < BAR[form].performance || row.accessibility < BAR.accessibility || row["best-practices"] < BAR["best-practices"] || row.cls > 0;
    if (miss) failed = true;
    console.log(JSON.stringify(row), miss ? "  <-- below bar" : "");
  }
}
process.exit(failed ? 1 : 0);
