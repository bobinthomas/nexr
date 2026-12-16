import V2Header from "@/components/v2/V2Header";
import { V2FinalCtaSection, V2Footer } from "@/components/v2/V2LowerSections";
import {
  V2AboutFoundation,
  V2AboutHero,
  V2AboutLeadership,
  V2AboutVisionMission,
} from "@/components/v2/about/V2AboutSections";
import V2PrinciplesGrid from "@/components/v2/about/V2PrinciplesGrid";
import { ABOUT } from "@/content/pages/about";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ ...ABOUT.meta, path: "/about" });

export default function AboutPage() {
  return (
    <div className="v2-theme">
      <V2Header />
      <main id="main">
        <V2AboutHero />
        <V2AboutFoundation />
        <V2AboutVisionMission />
        <V2PrinciplesGrid />
        <V2AboutLeadership />
        <V2FinalCtaSection content={ABOUT.cta} />
      </main>
      <V2Footer />
    </div>
  );
}
