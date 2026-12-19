import LenisSync from "@/components/v2/LenisSync";
import V2Header from "@/components/v2/V2Header";
import V2PageHero from "@/components/v2/V2PageHero";
import { V2Footer } from "@/components/v2/V2LowerSections";
import V2ContactConnect from "@/components/v2/contact/V2ContactConnect";
import { PARTNER } from "@/content/pages/partner";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ ...PARTNER.meta, path: "/partner" });

export default function PartnerPage() {
  const { hero } = PARTNER;
  return (
    <div className="v2-theme">
      <LenisSync />
      <V2Header />
      <main id="main">
        <V2PageHero eyebrow={hero.eyebrow} headline={hero.headline} lead={hero.lead} gradientWords={3} />
        <V2ContactConnect />
      </main>
      <V2Footer />
    </div>
  );
}
