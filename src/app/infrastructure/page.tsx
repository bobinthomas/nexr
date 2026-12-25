import LenisSync from "@/components/v2/LenisSync";
import V2Header from "@/components/v2/V2Header";
import { V2Footer } from "@/components/v2/V2LowerSections";
import {
  V2FacilityAit,
  V2FacilityCleanroom,
  V2FacilityFilm,
  V2FacilityClosing,
  V2FacilityGallery,
  V2FacilityGlance,
  V2FacilityHero,
  V2FacilityTesting,
} from "@/components/v2/facility/V2FacilitySections";
import { FACILITY_V2 } from "@/content/pages/facility";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ ...FACILITY_V2.meta, path: "/infrastructure" });

export default function InfrastructurePage() {
  return (
    <div className="v2-theme">
      <LenisSync />
      <V2Header />
      <main id="main">
        <V2FacilityHero />
        <V2FacilityFilm />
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
