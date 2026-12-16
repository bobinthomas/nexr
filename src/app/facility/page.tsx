import V2Header from "@/components/v2/V2Header";
import { V2Footer } from "@/components/v2/V2LowerSections";
import {
  V2FacilityAit,
  V2FacilityCleanroom,
  V2FacilityClosing,
  V2FacilityGallery,
  V2FacilityGlance,
  V2FacilityHero,
  V2FacilityTesting,
} from "@/components/v2/facility/V2FacilitySections";
import { FACILITY } from "@/content/pages/facility";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ ...FACILITY.meta, path: "/facility" });

export default function FacilityPage() {
  return (
    <div className="v2-theme">
      <V2Header />
      <main id="main">
        <V2FacilityHero />
        <V2FacilityGlance />
        <V2FacilityCleanroom />
        <V2FacilityAit />
        <V2FacilityTesting />
        <V2FacilityGallery />
        <V2FacilityClosing />
      </main>
      <V2Footer />
    </div>
  );
}
