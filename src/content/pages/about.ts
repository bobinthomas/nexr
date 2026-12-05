/**
 * About page. Drafted from the client's homepage copy for client review.
 * Rule: no facts beyond docs/content/nexr-homepage-copy.md; missing facts are ph().
 */
import { ph, type Text } from "../types";

export type Leader = { name: Text; role: Text; photo: Text; bio: Text };

export const ABOUT = {
  meta: {
    title: "About",
    description:
      "NEXR Optronics is a joint venture between NetrX Systems and Rayonix, transforming approved technology specifications into locally manufactured electro-optic systems.",
  },
  hero: {
    eyebrow: "About NEXR",
    title: "THE STRENGTH OF TWO. THE EXPERTISE OF ONE.",
    intro: "International Technology Access Meets Indian Industrial Execution.",
  },
  story: {
    eyebrow: "The joint venture",
    title: "ONE FOCUS: BUILDING APPROVED DESIGNS IN INDIA.",
    body: [
      "NEXR Optronics brings together international technology access, specialised electro-optic expertise and Indian manufacturing capabilities.",
      "A joint venture between NetrX Systems and Rayonix, we focus on transforming approved technology specifications into locally manufactured electro-optic systems and subsystems.",
      "We work from the customer's approved drawings, specifications and acceptance criteria, and take each system through assembly, integration and testing at our facility in Mahape, Navi Mumbai.",
    ],
  },
  parents: {
    eyebrow: "Our parent companies",
    title: "NETRX SYSTEMS AND RAYONIX.",
    intro: "NEXR Optronics is a joint venture between NetrX Systems and Rayonix.",
  },
  leadership: {
    eyebrow: "Leadership",
    title: "TECHNICAL LEADERSHIP.",
    intro: "Our technical leadership brings 65+ years of combined EO and defence manufacturing experience.",
    leaders: [
      { name: ph("Leader 1 name"), role: ph("Leader 1 role"), photo: ph("Leader 1 photo"), bio: ph("Leader 1 short bio") },
      { name: ph("Leader 2 name"), role: ph("Leader 2 role"), photo: ph("Leader 2 photo"), bio: ph("Leader 2 short bio") },
      { name: ph("Leader 3 name"), role: ph("Leader 3 role"), photo: ph("Leader 3 photo"), bio: ph("Leader 3 short bio") },
    ] satisfies Leader[],
  },
  mission: {
    eyebrow: "Our mission",
    title: "PROGRESSIVE LOCALISATION.",
    body: [
      "Strengthening India's self-reliance in critical defence technologies.",
      "Through strategic partnerships and technology transfer, we aim to develop local assembly, production and progressive localisation capabilities.",
    ],
  },
} as const;
