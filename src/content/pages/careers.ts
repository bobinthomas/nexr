/**
 * Careers page. The client lists "Careers" as a navigation tab but has not supplied copy yet,
 * so everything beyond the title is a placeholder.
 */
import { ph } from "../types";

export const CAREERS = {
  meta: {
    title: "Careers",
    description: "Careers at neXr Optronics, Mahape, Navi Mumbai.",
  },
  hero: { eyebrow: "Careers", headline: "Careers" },
  body: ph("Careers introduction and open roles"),
} as const;
