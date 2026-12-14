import V2Header from "@/components/v2/V2Header";
import { V2Footer } from "@/components/v2/V2LowerSections";
import {
  V2FacilityCapabilities,
  V2FacilityClosing,
  V2FacilityHero,
  V2FacilityInfrastructure,
  V2FacilityOverview,
  V2FacilityValidationAndBuiltToPrint,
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
        <V2FacilityOverview />
        <V2FacilityInfrastructure />
        <V2FacilityCapabilities />
        <V2FacilityValidationAndBuiltToPrint />
        <V2FacilityClosing />
      </main>
      <V2Footer />
    </div>
  );
}
