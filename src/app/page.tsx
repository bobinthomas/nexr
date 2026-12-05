import HeroSection from "@/components/home/HeroSection";
import WhoWeAreSection from "@/components/home/WhoWeAreSection";
import AtAGlanceSection from "@/components/home/AtAGlanceSection";
import CapabilitiesSection from "@/components/home/CapabilitiesSection";

export default function HomePage() {
  return (
    <main id="main">
      <HeroSection />
      <WhoWeAreSection />
      <AtAGlanceSection />
      <CapabilitiesSection />
    </main>
  );
}
