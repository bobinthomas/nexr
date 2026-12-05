import type { Metadata } from "next";
import { PARENTS, SITE } from "@/content/site";
import { isPlaceholder } from "@/content/types";

const HOME_TITLE = `${SITE.name} | Advanced Electro-Optic Systems`;
const OG_IMAGE = { url: "/og-image.png", width: 1200, height: 630, alt: `${SITE.name}` };

export function pageMetadata(p: { title: string; description: string; path: string }): Metadata {
  const title = p.path === "/" ? HOME_TITLE : `${p.title} | ${SITE.name}`;
  const url = new URL(p.path, SITE.url).toString();
  return {
    title,
    description: p.description,
    alternates: { canonical: url },
    robots: { index: SITE.indexable, follow: SITE.indexable },
    openGraph: { type: "website", siteName: SITE.name, title, description: p.description, url, images: [OG_IMAGE], locale: "en_GB" },
    twitter: { card: "summary_large_image", title, description: p.description, images: [OG_IMAGE.url] },
  };
}

export function organizationJsonLd(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE.name,
    url: SITE.url,
    description:
      "Specialised electro-optic manufacturing, precision assembly, integration and testing for mission-critical defence applications.",
    address: { "@type": "PostalAddress", addressLocality: "Navi Mumbai", addressRegion: "Maharashtra", addressCountry: "IN" },
    parentOrganization: PARENTS.map((p) => ({
      "@type": "Organization",
      name: p.name,
      ...(isPlaceholder(p.href) ? {} : { url: p.href }),
    })),
  };
}
