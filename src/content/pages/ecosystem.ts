/**
 * Technology Ecosystem page. Drafted from the client's homepage copy for client review.
 * Rule: no facts beyond docs/content/nexr-homepage-copy.md; missing facts are ph().
 */
import { HOME } from "../home";

export const ECOSYSTEM = {
  meta: {
    title: "Technology Ecosystem",
    description: "Connecting international technology owners with India's manufacturing potential through strategic partnerships and technology transfer.",
  },
  hero: {
    eyebrow: "Technology ecosystem",
    title: HOME.ecosystem.headline,
    intro: HOME.ecosystem.intro,
    body: HOME.ecosystem.body,
  },
  stages: {
    eyebrow: "From global access to localisation",
    title: "FOUR STEPS TOWARDS SELF-RELIANCE.",
    items: [
      {
        title: "GLOBAL ACCESS",
        body: "Access to specialised international electro-optic technologies.",
        detail: "Our partnerships give programmes in India a route to specialised electro-optic technologies developed by international technology owners.",
      },
      {
        title: "TECHNOLOGY TRANSFER",
        body: "Building technical knowledge and manufacturing expertise.",
        detail: "Through technology transfer, the knowledge behind each system moves to our team, so it can be assembled, integrated and tested here.",
      },
      {
        title: "INDIAN MANUFACTURING",
        body: "Developing domestic production and integration capabilities.",
        detail: "Systems are built at our facility in Mahape, Navi Mumbai, against approved drawings, specifications and acceptance criteria.",
      },
      {
        title: "PROGRESSIVE LOCALISATION",
        body: "Strengthening India's self-reliance in critical defence technologies.",
        detail: "We aim to bring more of the assembly and production of each system into India over time.",
      },
    ],
  },
  // Draft for client review: a plain description of how a partnership runs, built only from the homepage copy.
  working: {
    eyebrow: "Working with technology owners",
    title: "HOW A PARTNERSHIP RUNS.",
    steps: [
      { number: "01", title: "INITIAL DISCUSSION", body: "We start by understanding your technology, your programme and what you need built in India." },
      { number: "02", title: "SCOPE AND TECHNOLOGY TRANSFER", body: "Together we agree the scope of work and the technology transfer needed to manufacture against your approved specifications." },
      { number: "03", title: "INDUSTRIALISATION", body: "We plan the process, tooling and component procurement at our facility in Mahape, Navi Mumbai." },
      { number: "04", title: "BUILD AND LOCALISE", body: "We build, verify and release product for your acceptance, and aim to localise more of the work over time." },
    ],
  },
} as const;
