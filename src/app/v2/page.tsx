import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import V2Header from "@/components/v2/V2Header";
import V2HeroSection from "@/components/v2/V2HeroSection";
import V2WhoWeAreAndGlance from "@/components/v2/V2WhoWeAreAndGlance";
// import V2CapabilitiesBento from "@/components/v2/V2CapabilitiesBento";
import V2CapabilitiesOrb from "@/components/v2/V2CapabilitiesOrb";
import V2ProductDomainsDeck from "@/components/v2/V2ProductDomainsDeck";
import {
  V2EcosystemSection,
  V2FinalCtaSection,
  V2Footer,
  V2JointVisionSection,
} from "@/components/v2/V2LowerSections";

export const metadata: Metadata = pageMetadata({
  title: "Home (v2 Preview)",
  description:
    "Specialised electro-optic manufacturing, precision assembly, integration and testing for mission-critical defence applications.",
  path: "/v2",
});

export default function HomeV2Page() {
  return (
    <div className="v2-theme">
      <V2Header />
      <main id="main">
        <V2HeroSection />
        <V2WhoWeAreAndGlance />
        {/* <V2CapabilitiesBento /> */}
        <V2CapabilitiesOrb />
        <V2JointVisionSection />
        <V2EcosystemSection />
        <V2ProductDomainsDeck />
        {/* Facility and Quality sections hidden */}
        <V2FinalCtaSection />
      </main>
      <V2Footer />
    </div>
  );
}
