/**
 * Product Domains page. Drafted from the client's homepage copy for client review.
 * Rule: no facts beyond docs/content/nexr-homepage-copy.md; no product specifications.
 */
import { HOME } from "../home";

const CONTEXT: Record<string, string> = {
  "weapon-mounted-eo": "Sighting systems that use thermal and visible-spectrum imaging, assembled, aligned and tested to the approved design.",
  "night-vision": "Observation systems for low-light conditions, where precise optical assembly and calibration decide what the user can see.",
  "laser-systems": "Rangefinding and precision optical subsystems that depend on careful alignment and verified performance.",
  surveillance: "Imaging systems for fixed sites, mobile platforms and long-range observation.",
  "airborne-payloads": "EO/IR modules and stabilised camera systems for airborne and unmanned platforms.",
};

export const PRODUCT_DOMAINS = {
  meta: {
    title: "Product Domains",
    description: "Weapon-mounted EO, night vision, laser systems, surveillance and airborne payloads: electro-optic technologies for defence, surveillance and unmanned platforms.",
  },
  hero: {
    eyebrow: "Product domains",
    title: HOME.productDomains.headline,
    intro: HOME.productDomains.intro,
    note: "We manufacture to customer-approved designs and specifications.",
  },
  domains: HOME.productDomains.items.map((d) => ({ ...d, context: CONTEXT[d.slug] })),
};
