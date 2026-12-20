import LenisSync from "@/components/v2/LenisSync";
import V2Header from "@/components/v2/V2Header";
import { V2FinalCtaSection, V2Footer } from "@/components/v2/V2LowerSections";
import V2PageHero from "@/components/v2/V2PageHero";
import V2PeopleShowcase from "@/components/v2/people/V2PeopleShowcase";
import { ABOUT } from "@/content/pages/about";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "People",
  description: ABOUT.leadership.intro,
  path: "/people",
});

export default function PeoplePage() {
  const { leadership } = ABOUT;
  return (
    <div className="v2-theme">
      <LenisSync />
      <V2Header />
      <main id="main">
        <V2PageHero
          eyebrow={leadership.eyebrow}
          headline="Leadership With an Industry Perspective"
          lead={leadership.intro}
          gradientWords={2}
        />
        <V2PeopleShowcase />
        <V2FinalCtaSection
          content={{
            headline: leadership.closing.headline,
            body: leadership.closing.body,
            primaryCta: leadership.closing.cta,
            secondaryCta: { label: "Explore Our Company", href: "/about" },
          }}
        />
      </main>
      <V2Footer />
    </div>
  );
}
