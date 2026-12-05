/**
 * Exports the drafted inner-page copy to docs/content/inner-pages-draft.md,
 * in reading order, for client review. Run: pnpm export:copy
 */
import fs from "node:fs";
import { ABOUT } from "../src/content/pages/about";
import { CAPABILITIES } from "../src/content/pages/capabilities";
import { PRODUCT_DOMAINS } from "../src/content/pages/product-domains";
import { ECOSYSTEM } from "../src/content/pages/ecosystem";
import { FACILITY } from "../src/content/pages/facility";
import { PARTNER } from "../src/content/pages/partner";
import { PRIVACY } from "../src/content/pages/privacy";
import { CONTACT, ENQUIRY_TYPES, PARENTS, SITE } from "../src/content/site";
import { HOME } from "../src/content/home";
import { isPlaceholder, type Text } from "../src/content/types";

const t = (v: Text) => (isPlaceholder(v) ? `[Placeholder: ${v.label}]` : v);
const out: string[] = [];
const h1 = (s: string) => out.push(`# ${s}`, "");
const h2 = (s: string) => out.push(`## ${s}`, "");
const h3 = (s: string) => out.push(`### ${s}`, "");
const p = (...lines: Text[]) => lines.forEach((l) => out.push(t(l), ""));
const eyebrow = (s: string) => out.push(`*${s}*`, "");
const list = (items: readonly Text[]) => out.push(...items.map((i) => `- ${t(i)}`), "");

out.push(
  "# Nexr Website: inner pages draft",
  "",
  `Drafted from the homepage copy for client review. Nothing here adds facts beyond the homepage doc. Items marked [Placeholder: …] need real details from ${SITE.name}.`,
  ""
);

h1("About");
eyebrow(ABOUT.hero.eyebrow);
h2(ABOUT.hero.title);
p(ABOUT.hero.intro);
eyebrow(ABOUT.story.eyebrow);
h2(ABOUT.story.title);
p(...ABOUT.story.body);
eyebrow(ABOUT.parents.eyebrow);
h2(ABOUT.parents.title);
p(ABOUT.parents.intro);
for (const pr of PARENTS) {
  h3(pr.name);
  p(pr.logo, pr.description, pr.href);
}
eyebrow(ABOUT.leadership.eyebrow);
h2(ABOUT.leadership.title);
p(ABOUT.leadership.intro);
ABOUT.leadership.leaders.forEach((l) => list([l.name, l.role, l.photo, l.bio]));
eyebrow(HOME.atAGlance.title);
list(HOME.atAGlance.figures.map((f) => `${f.display} ${f.label}: ${f.body}`));
eyebrow(ABOUT.mission.eyebrow);
h2(ABOUT.mission.title);
p(...ABOUT.mission.body);

h1("Capabilities");
eyebrow(CAPABILITIES.hero.eyebrow);
h2(CAPABILITIES.hero.title);
p(CAPABILITIES.hero.intro);
for (const c of CAPABILITIES.items) {
  h3(`${c.number}. ${c.title}`);
  p(c.body, c.detail);
  list(c.list);
}
eyebrow(CAPABILITIES.model.eyebrow);
h2(CAPABILITIES.model.title);
p(...CAPABILITIES.model.body);
eyebrow(CAPABILITIES.process.eyebrow);
h2(CAPABILITIES.process.title);
p(CAPABILITIES.process.intro);
list(CAPABILITIES.process.stages.map((s) => `${s.number} · ${s.title}: ${s.body}`));
p(CAPABILITIES.process.closingLine);

h1("Product Domains");
eyebrow(PRODUCT_DOMAINS.hero.eyebrow);
h2(PRODUCT_DOMAINS.hero.title);
p(PRODUCT_DOMAINS.hero.intro, PRODUCT_DOMAINS.hero.note);
for (const d of PRODUCT_DOMAINS.domains) {
  h3(`${d.number}. ${d.title}`);
  p(d.body, d.context);
}

h1("Technology Ecosystem");
eyebrow(ECOSYSTEM.hero.eyebrow);
h2(ECOSYSTEM.hero.title);
p(ECOSYSTEM.hero.intro, ECOSYSTEM.hero.body);
eyebrow(ECOSYSTEM.stages.eyebrow);
h2(ECOSYSTEM.stages.title);
for (const s of ECOSYSTEM.stages.items) {
  h3(s.title);
  p(s.body, s.detail);
}
eyebrow(ECOSYSTEM.working.eyebrow);
h2(ECOSYSTEM.working.title);
for (const s of ECOSYSTEM.working.steps) {
  h3(`${s.number}. ${s.title}`);
  p(s.body);
}

h1("Facility");
eyebrow(FACILITY.hero.eyebrow);
h2(FACILITY.hero.title);
p(FACILITY.hero.intro);
p(`${FACILITY.cleanroom.display} ${FACILITY.cleanroom.label}: ${FACILITY.cleanroom.body}`);
FACILITY.highlights.forEach((h, i) => {
  h3(`${String(i + 1).padStart(2, "0")}. ${h.title}`);
  p(h.body);
});
eyebrow(FACILITY.quality.eyebrow);
h2(FACILITY.quality.title);
p(...FACILITY.quality.body);
eyebrow(FACILITY.certifications.eyebrow);
list(FACILITY.certifications.items);

h1("Partner With Us");
eyebrow(PARTNER.hero.eyebrow);
h2(PARTNER.hero.title);
p(PARTNER.hero.intro);
h3(PARTNER.form.heading);
list(Object.values(PARTNER.form.labels));
p(`Enquiry types: ${ENQUIRY_TYPES.map((e) => e.label).join(", ")}.`);
p(PARTNER.form.note, `Confirmation: ${PARTNER.form.success}`);
h3(PARTNER.contact.heading);
p(SITE.location, CONTACT.address, CONTACT.email, CONTACT.phone, CONTACT.linkedin);

h1("Privacy notice");
p(PRIVACY.draftNote);
for (const s of PRIVACY.sections) {
  h3(s.heading);
  p(...s.body);
}

fs.writeFileSync("docs/content/inner-pages-draft.md", out.join("\n").replace(/\n{3,}/g, "\n\n"));
console.log("Wrote docs/content/inner-pages-draft.md");
