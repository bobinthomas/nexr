import TextOrPlaceholder from "@/components/ui/TextOrPlaceholder";
import LenisSync from "@/components/v2/LenisSync";
import V2Header from "@/components/v2/V2Header";
import V2PageHero from "@/components/v2/V2PageHero";
import { V2FinalCtaSection, V2Footer } from "@/components/v2/V2LowerSections";
import { CAREERS } from "@/content/pages/careers";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ ...CAREERS.meta, path: "/careers" });

export default function CareersPage() {
  const { hero, body } = CAREERS;
  return (
    <div className="v2-theme">
      <LenisSync />
      <V2Header />
      <main id="main">
        <V2PageHero eyebrow={hero.eyebrow} headline={hero.headline} gradientWords={1} />
        <section className="bg-white py-16 text-nexr-ink lg:py-24">
          <div className="mx-auto max-w-page px-inset">
            <p className="type-body-lg">
              <TextOrPlaceholder value={body} />
            </p>
          </div>
        </section>
        <V2FinalCtaSection />
      </main>
      <V2Footer />
    </div>
  );
}
