import CertificationsList from "@/components/inner/CertificationsList";
import PageHero from "@/components/inner/PageHero";
import ParallaxImage from "@/components/inner/ParallaxImage";
import CtaBand from "@/components/shared/CtaBand";
import Reveal from "@/components/ui/Reveal";
import TextOrPlaceholder from "@/components/ui/TextOrPlaceholder";
import { isPlaceholder } from "@/content/types";
import Eyebrow from "@/components/ui/Eyebrow";
import SectionHeading from "@/components/ui/SectionHeading";
import { FACILITY_IMAGES } from "@/content/facility-images";
import { FACILITY } from "@/content/pages/facility";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ ...FACILITY.meta, path: "/facility" });

export default function FacilityPage() {
  const { hero, cleanroom, highlights, quality, certifications } = FACILITY;
  return (
    <main id="main">
      <PageHero
        eyebrow={hero.eyebrow}
        title={hero.title}
        intro={hero.intro}
        visual={
          <div className="border border-nexr-hairline bg-nexr-panel p-8 lg:mt-14">
            <p className="type-figure text-nexr-accent-bright">{cleanroom.display}</p>
            <p className="type-small mt-6 font-medium uppercase !tracking-[0.06em] text-nexr-text">{cleanroom.label}</p>
            <p className="type-small mt-2 text-nexr-text-2">{cleanroom.body}</p>
          </div>
        }
      />

      <section id="highlights" aria-label="Facility highlights" className="border-b border-nexr-hairline">
        <ol className="mx-auto max-w-page px-inset">
          {highlights.map((h, i) => {
            const img = isPlaceholder(h.image) ? null : FACILITY_IMAGES[h.image];
            const tall = !!img && img.height > img.width;
            const frame = `${tall ? "aspect-[4/5] lg:col-span-5" : "aspect-[4/3] lg:col-span-6"} ${i % 2 ? "lg:order-2 lg:col-start-7" : ""}`;
            return (
              <li key={h.title} data-highlight className="grid items-center gap-10 border-b border-nexr-hairline py-16 last:border-b-0 lg:grid-cols-12 lg:py-24">
                {img ? (
                  <ParallaxImage src={img.src} alt={img.alt} width={img.width} height={img.height} sizes="(min-width: 1024px) 50vw, 100vw" className={frame} />
                ) : (
                  <div className={`flex items-center justify-center border border-dashed border-nexr-hairline bg-nexr-panel p-6 ${frame}`}>
                    <TextOrPlaceholder value={h.image} />
                  </div>
                )}
                <Reveal className={`lg:col-span-5 ${i % 2 ? "lg:order-1 lg:col-start-1" : "lg:col-start-8"}`}>
                  <span className="type-eyebrow text-nexr-muted">{String(i + 1).padStart(2, "0")}</span>
                  <h2 className="type-h2 mt-4 uppercase text-nexr-text">{h.title}</h2>
                  <p className="type-body-lg mt-6 text-nexr-text-2">{h.body}</p>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </section>

      <section id="quality" className="border-b border-nexr-hairline bg-nexr-panel py-24 lg:py-36">
        <div className="mx-auto grid max-w-page gap-12 px-inset lg:grid-cols-12">
          <SectionHeading className="lg:col-span-6" eyebrow={quality.eyebrow} title={quality.title} />
          <Reveal className="flex flex-col gap-5 lg:col-span-6 lg:pt-14">
            {quality.body.map((b) => (
              <p key={b} className="type-body-lg text-nexr-text-2">
                {b}
              </p>
            ))}
          </Reveal>
        </div>
      </section>

      <section id="certifications" className="py-20 lg:py-28">
        <div className="mx-auto max-w-page px-inset">
          <h2>
            <Eyebrow>{certifications.eyebrow}</Eyebrow>
          </h2>
          <div className="mt-8">
            <CertificationsList items={certifications.items} />
          </div>
        </div>
      </section>

      <CtaBand />
    </main>
  );
}
