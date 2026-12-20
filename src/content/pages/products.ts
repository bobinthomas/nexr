import type { Cta } from "../types";

export interface ProductFamilyImage {
  src: string;
  alt: string;
}

export interface ProductFamily {
  name: string;
  images: ProductFamilyImage[];
}

export interface ProductPortfolioItem {
  number: string;
  slug: string;
  title: string;
  body: string;
  families: ProductFamily[];
  image: string;
}

export const PRODUCTS_V2 = {
  meta: {
    title: "Products",
    description:
      "Advanced electro-optics for defence, surveillance and airborne applications.",
  },
  hero: {
    eyebrow: "PRODUCTS",
    headline: "Technology for Every Critical Mission",
    lead: "Advanced electro-optics for defence, surveillance and airborne applications.",
  },
  portfolio: {
    eyebrow: "Product Portfolio",
    familiesLabel: "Product Families",
    comingSoonLabel: "Coming soon",
    items: [
      {
        number: "01",
        slug: "tactical",
        title: "Tactical",
        body: "Precision electro-optical assemblies encompassing weapon-mounted optics, night vision and thermal imaging systems.",
        image: "/images/v2/products/tactical-weapon-mounted.webp",
        families: [
          {
            name: "Weapon-Mounted Electro-Optics",
            images: [
              { src: "/images/v2/products/tactical-weapon-mounted.webp", alt: "Weapon-Mounted Electro-Optics" },
            ],
          },
          {
            name: "Night Vision Monoculars & Binoculars",
            images: [
              { src: "/images/v2/products/tactical-nv-binoculars.webp", alt: "Night Vision Binoculars" },
              { src: "/images/v2/products/tactical-nv-monocular.webp", alt: "Night Vision Monocular" },
            ],
          },
          {
            name: "Thermal Imaging Systems",
            images: [
              { src: "/images/v2/products/tactical-thermal-imaging.webp", alt: "Thermal Imaging System" },
            ],
          },
          {
            name: "Thermal Clip-On Systems",
            images: [
              { src: "/images/v2/products/tactical-thermal-clipon.webp", alt: "Thermal Clip-On System" },
            ],
          },
          {
            name: "Reflex & Red Dot Sights",
            images: [
              { src: "/images/v2/products/tactical-reflex-1.webp", alt: "Reflex & Red Dot Sight" },
              { src: "/images/v2/products/tactical-reflex-2.webp", alt: "Reflex & Red Dot Sight (alternate view)" },
            ],
          },
        ],
      },
      {
        number: "02",
        slug: "payloads",
        title: "Payloads",
        body: "Electro-optical imaging modules and stabilised camera assemblies for airborne platforms, encompassing visible-spectrum and infrared imaging technologies.",
        image: "/images/v2/products/payloads-daylight.webp",
        families: [
          {
            name: "Daylight Camera Systems",
            images: [
              { src: "/images/v2/products/payloads-daylight.webp", alt: "Daylight Camera System" },
            ],
          },
          {
            name: "Thermal Camera Systems",
            images: [
              { src: "/images/v2/products/payloads-thermal.webp", alt: "Thermal Camera System" },
            ],
          },
          {
            name: "Electro-Optical & Infrared Payloads",
            images: [
              { src: "/images/v2/products/payloads-eo-ir.webp", alt: "Electro-Optical & Infrared Payload" },
            ],
          },
          {
            name: "Stabilised Camera Assemblies",
            images: [
              { src: "/images/v2/products/payloads-stabilised-2.webp", alt: "Stabilised Camera Assembly" },
              { src: "/images/v2/products/payloads-stabilised-1.webp", alt: "Stabilised Camera Assembly (alternate view)" },
            ],
          },
        ],
      },
      {
        number: "03",
        slug: "surveillance",
        title: "Surveillance",
        body: "Thermal, multispectral and polarimetric imaging systems for observation and surveillance applications.",
        image: "/images/v2/products/surveillance-day-night.webp",
        families: [
          {
            name: "Day & Night Observation Systems",
            images: [
              { src: "/images/v2/products/surveillance-day-night.webp", alt: "Day & Night Observation System" },
            ],
          },
          {
            name: "Multispectral Observation Systems",
            images: [
              { src: "/images/v2/products/surveillance-multispectral.webp", alt: "Multispectral Observation System" },
            ],
          },
          {
            name: "Thermal Imaging Cameras",
            images: [
              { src: "/images/v2/products/surveillance-thermal.webp", alt: "Thermal Imaging Camera" },
            ],
          },
          {
            name: "Polarimetric Thermal Cameras",
            images: [
              { src: "/images/v2/products/surveillance-polarimetric.webp", alt: "Polarimetric Thermal Camera" },
            ],
          },
          {
            name: "Fixed & Mobile Imaging Systems",
            images: [],
          },
        ],
      },
      {
        number: "04",
        slug: "laser-systems",
        title: "Laser Systems",
        body: "Precision laser rangefinders and associated electro-optical subsystems across diverse product configurations.",
        image: "/images/v2/product-4.webp",
        families: [
          { name: "Eyesafe Laser Rangefinders", images: [] },
          { name: "Open-Frame Laser Rangefinder Modules", images: [] },
          { name: "Sealed Laser Rangefinder Modules", images: [] },
        ],
      },
    ] satisfies ProductPortfolioItem[],
  },
  cta: {
    headline: "Your Technology. Our Manufacturing Expertise.",
    body: "Explore our engagement models across Build-to-Print manufacturing, technology transfer and indigenisation.",
    primaryCta: { label: "Explore Manufacturing", href: "/manufacturing" } satisfies Cta,
    secondaryCta: { label: "Connect With Us", href: "/partner" } satisfies Cta,
  },
} as const;
