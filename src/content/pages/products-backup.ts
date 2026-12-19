import type { Cta } from "../types";

export interface ProductPortfolioItem {
  number: string;
  slug: string;
  title: string;
  body: string;
  families: string[];
  image: string;
}

export interface ManufacturingScopeItem {
  number: string;
  title: string;
  body: string;
}

/** Backup of the previous 4-category bento Products page content. */
export const PRODUCTS_V2_BACKUP = {
  meta: {
    title: "Products",
    description:
      "Specialised manufacturing capabilities across diverse electro-optical product architectures and defence applications.",
  },
  hero: {
    eyebrow: "Products",
    headline: "Manufacturing Across the Electro-Optical Spectrum.",
    lead: "Specialised manufacturing capabilities across diverse electro-optical product architectures and defence applications.",
  },
  portfolio: {
    eyebrow: "Product Portfolio",
    familiesLabel: "Product Families",
    items: [
      {
        number: "01",
        slug: "tactical",
        title: "Tactical",
        body: "Precision electro-optical assemblies encompassing weapon-mounted optics, night vision and thermal imaging systems.",
        families: [
          "Weapon-Mounted Electro-Optics",
          "Night Vision Monoculars & Binoculars",
          "Thermal Imaging Systems",
          "Thermal Clip-On Systems",
          "Reflex & Red Dot Sights",
        ],
        image: "/images/v2/product-1.webp",
      },
      {
        number: "02",
        slug: "payloads",
        title: "Payloads",
        body: "Electro-optical imaging modules and stabilised camera assemblies for airborne platforms, encompassing visible-spectrum and infrared imaging technologies.",
        families: [
          "Daylight Camera Systems",
          "Thermal Camera Systems",
          "Electro-Optical & Infrared Payloads",
          "Stabilised Camera Assemblies",
        ],
        image: "/images/v2/product-2.webp",
      },
      {
        number: "03",
        slug: "surveillance",
        title: "Surveillance",
        body: "Thermal, multispectral and polarimetric imaging systems for observation and surveillance applications.",
        families: [
          "Day & Night Observation Systems",
          "Multispectral Observation Systems",
          "Thermal Imaging Cameras",
          "Polarimetric Thermal Cameras",
          "Fixed & Mobile Imaging Systems",
        ],
        image: "/images/v2/product-3.webp",
      },
      {
        number: "04",
        slug: "laser-systems",
        title: "Laser Systems",
        body: "Precision laser rangefinders and associated electro-optical subsystems across diverse product configurations.",
        families: [
          "Eyesafe Laser Rangefinders",
          "Open-Frame Laser Rangefinder Modules",
          "Sealed Laser Rangefinder Modules",
        ],
        image: "/images/v2/product-4.webp",
      },
    ] satisfies ProductPortfolioItem[],
  },
  scope: {
    eyebrow: "Manufacturing Scope",
    headline: "From Precision Assemblies to Complete Systems.",
    intro:
      "Our manufacturing capabilities accommodate different levels of product architecture and customer-defined manufacturing requirements.",
    items: [
      {
        number: "01",
        title: "Optical & Optomechanical Assemblies",
        body: "Precision optical and mechanical assemblies.",
      },
      {
        number: "02",
        title: "Electro-Optical Subsystems",
        body: "Specialised imaging modules and integrated subassemblies.",
      },
      {
        number: "03",
        title: "Complete Electro-Optical Systems",
        body: "Product-level manufacturing, assembly, integration and testing.",
      },
    ] satisfies ManufacturingScopeItem[],
  },
  cta: {
    headline: "Your Technology. Our Manufacturing Expertise.",
    body: "Explore our engagement models across Build-to-Print manufacturing, technology transfer and indigenisation.",
    primaryCta: { label: "Explore Our Services", href: "/manufacturing" } satisfies Cta,
    secondaryCta: { label: "Connect With Us", href: "/partner" } satisfies Cta,
  },
} as const;
