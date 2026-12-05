#!/usr/bin/env node
/**
 * Lists every ph("...") placeholder in src/content, so nothing ships by accident.
 *   node scripts/check-placeholders.mjs           human-readable list, exit 0
 *   node scripts/check-placeholders.mjs --json    JSON array of { file, label }
 *   node scripts/check-placeholders.mjs --strict  exit 1 if any remain (use before launch)
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const CONTENT = path.join(ROOT, "src/content");
const PH = /\bph\(\s*(["'`])((?:\\.|(?!\1).)*)\1\s*\)/g;

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else if (entry.name.endsWith(".ts")) out.push(full);
  }
  return out;
}

const found = [];
for (const file of walk(CONTENT)) {
  const src = fs.readFileSync(file, "utf8");
  for (const m of src.matchAll(PH)) found.push({ file: path.relative(ROOT, file), label: m[2] });
}

const args = new Set(process.argv.slice(2));
if (args.has("--json")) {
  process.stdout.write(JSON.stringify(found, null, 2));
} else {
  for (const p of found) console.log(`${p.file}: ${p.label}`);
  console.log(`\n${found.length} placeholder(s).`);
}
if (args.has("--strict") && found.length) process.exit(1);
