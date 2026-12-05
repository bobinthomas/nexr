import HeroSection from "@/components/home/HeroSection";
import WhoWeAreSection from "@/components/home/WhoWeAreSection";
import AtAGlanceSection from "@/components/home/AtAGlanceSection";
import CapabilitiesSection from "@/components/home/CapabilitiesSection";
import ProductDomainsSection from "@/components/home/ProductDomainsSection";
import EcosystemSection from "@/components/home/EcosystemSection";
import FacilitySection from "@/components/home/FacilitySection";
import QualitySection from "@/components/home/QualitySection";
import FinalCtaSection from "@/components/home/FinalCtaSection";

export default function HomePage() {
  return (
    <main id="main">
      <HeroSection />
      <WhoWeAreSection />
      <AtAGlanceSection />
      <CapabilitiesSection />
      <ProductDomainsSection />
      <EcosystemSection />
      <FacilitySection />
      <QualitySection />
      <FinalCtaSection />
    </main>
  );
}
