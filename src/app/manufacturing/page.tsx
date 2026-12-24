import LenisSync from "@/components/v2/LenisSync";
import V2Header from "@/components/v2/V2Header";
import { V2Footer } from "@/components/v2/V2LowerSections";
import {
  V2ServicesClosing,
  V2ServicesEngagement,
  V2ServicesFilm,
  V2ServicesHero,
  V2ServicesQuality,
  V2ServicesStages,
} from "@/components/v2/services/V2ServicesSections";
import { SERVICES_V2 } from "@/content/pages/services";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ ...SERVICES_V2.meta, path: "/manufacturing" });

export default function ManufacturingPage() {
  return (
    <div className="v2-theme">
      <LenisSync />
      <V2Header />
      <main id="main">
        <V2ServicesHero />
        <V2ServicesFilm />
        <V2ServicesStages />
        <V2ServicesQuality />
        <V2ServicesEngagement />
        <V2ServicesClosing />
      </main>
      <V2Footer />
    </div>
  );
}
