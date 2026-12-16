import { ph, type Cta, type Text } from "./types";

export const SITE = {
  name: "NEXR Optronics",
  shortName: "NEXR",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://nexr-site.pages.dev",
  /** Review preview: false keeps every page noindex. Flip at launch. */
  indexable: false,
  location: "Mahape, Navi Mumbai",
} as const;

export const NAV: Cta[] = [
  { label: "About", href: "/about" },
  { label: "Capabilities", href: "/capabilities" },
  { label: "Product Domains", href: "/product-domains" },
  { label: "Ecosystem", href: "/technology-ecosystem" },
  { label: "Facility", href: "/facility" },
];

/** v2 menu: requested navigation items, right-aligned. */
export const V2_NAV: Cta[] = [
  { label: "Company", href: "/about" },
  { label: "Facility", href: "/facility" },
  { label: "Capabilities", href: "#" },
  { label: "Products", href: "/products" },
  { label: "Services", href: "/services" },
  { label: "Contact Us", href: "/partner" },
  { label: "Partner With Us", href: "/partner" },
];

export const PARTNER_CTA: Cta = { label: "Partner With Us", href: "/partner" };

export type Parent = { name: string; logo: Text; description: Text; href: Text };

/** Equal billing, alphabetical order. */
export const PARENTS: [Parent, Parent] = [
  {
    name: "NetrX Systems",
    logo: ph("NetrX Systems logo"),
    description: ph("NetrX Systems short description"),
    href: ph("NetrX Systems website"),
  },
  {
    name: "Rayonix",
    logo: ph("Rayonix logo"),
    description: ph("Rayonix short description for the NEXR context"),
    href: ph("Rayonix website"),
  },
];

export const CONTACT: { address: Text; email: Text; phone: Text; linkedin: Text } = {
  address: ph("Full facility address, Mahape, Navi Mumbai"),
  email: ph("Enquiry email address"),
  phone: ph("Phone number"),
  linkedin: ph("LinkedIn page URL"),
};

/** "Nature of Enquiry" options, word for word from the client's Contact Us copy. */
export const ENQUIRY_TYPES = [
  { value: "build-to-print", label: "Build-to-Print Manufacturing" },
  { value: "technology-transfer", label: "Technology Transfer & Indigenisation" },
  { value: "repair-lifecycle", label: "Repair & Lifecycle Support" },
  { value: "product", label: "Product Enquiries" },
  { value: "strategic-partnership", label: "Strategic Partnerships" },
  { value: "general", label: "General Enquiries" },
] as const;

export type EnquiryType = (typeof ENQUIRY_TYPES)[number]["value"];
