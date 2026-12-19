import type { Cta } from "../types";

export interface ProductDomainItem {
  number: string;
  slug: string;
  title: string;
  body: string;
  image: string;
}

export const PRODUCTS_V2 = {
  meta: {
    title: "Products",
    description:
      "Precision optical technologies and imaging systems for diverse operational applications across security and surveillance.",
  },
  hero: {
    eyebrow: "PRODUCTS",
    headline: "Electro-Optics for Security & Surveillance.",
    lead: "Precision optical technologies and imaging systems for diverse operational applications.",
  },
  domains: {
    headline: "Product Domains",
    items: [
      {
        number: "01",
        slug: "weapon-mounted-eo",
        title: "Weapon-Mounted Electro-Optics",
        body: "Thermal and visible-spectrum sighting systems.",
        image: "/images/v2/product-1.webp",
      },
      {
        number: "02",
        slug: "night-vision",
        title: "Night Vision",
        body: "Low-light observation technologies.",
        image: "/images/v2/product-2.webp",
      },
      {
        number: "03",
        slug: "laser-systems",
        title: "Laser Systems",
        body: "Laser ranging and precision optical subsystems.",
        image: "/images/v2/product-4.webp",
      },
      {
        number: "04",
        slug: "surveillance-systems",
        title: "Surveillance Systems",
        body: "Fixed, mobile and long-range imaging solutions.",
        image: "/images/v2/product-3.webp",
      },
      {
        number: "05",
        slug: "airborne-payloads",
        title: "Airborne Payloads",
        body: "EO/IR camera modules and stabilised payloads.",
        image: "/images/v2/multispectral.webp",
      },
    ] satisfies ProductDomainItem[],
  },
  focus: {
    headline: "Our Focus",
    body: "Bringing advanced electro-optics technologies closer to Indian manufacturing through assembly, integration and progressive localisation.",
    cta: { label: "Discuss Your Requirements", href: "/partner" } satisfies Cta,
  },
} as const;
