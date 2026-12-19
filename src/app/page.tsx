import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import LenisSync from "@/components/v2/LenisSync";
import V2Header from "@/components/v2/V2Header";
import V2HeroSection from "@/components/v2/V2HeroSection";
import V2WhoWeAreAndGlance from "@/components/v2/V2WhoWeAreAndGlance";
import V2CapabilitiesOrb from "@/components/v2/V2CapabilitiesOrb";
import V2ProductDomainsDeck from "@/components/v2/V2ProductDomainsDeck";
import {
  V2EcosystemSection,
  V2FinalCtaSection,
  V2Footer,
  V2HomePeopleSection,
  V2JointVisionSection,
} from "@/components/v2/V2LowerSections";

export const metadata: Metadata = pageMetadata({
  title: "Home",
  description:
    "Specialised electro-optic manufacturing, precision assembly, integration and testing for mission-critical defence applications.",
  path: "/",
});

export default function HomePage() {
  return (
    <div className="v2-theme">
      <LenisSync />
      <V2Header />
      <main id="main">
        <V2HeroSection />
        <V2WhoWeAreAndGlance />
        <V2CapabilitiesOrb />
        <V2JointVisionSection />
        <V2HomePeopleSection />
        <V2EcosystemSection />
        <V2ProductDomainsDeck />
        <V2FinalCtaSection />
      </main>
      <V2Footer />
    </div>
  );
}
