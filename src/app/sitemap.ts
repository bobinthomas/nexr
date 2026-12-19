import type { MetadataRoute } from "next";
import { SITE } from "@/content/site";

export const ROUTES = ["/", "/about", "/infrastructure", "/manufacturing", "/products", "/people", "/partner", "/careers", "/privacy"];

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.map((path) => ({ url: new URL(path, SITE.url).toString(), changeFrequency: "monthly", priority: path === "/" ? 1 : 0.7 }));
}
