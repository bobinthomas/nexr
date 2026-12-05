import { HOME } from "@/content/home";
import SectionHeading from "@/components/ui/SectionHeading";
import ProcessTimeline from "@/components/shared/ProcessTimeline";

export default function QualitySection() {
  const s = HOME.quality;
  return (
    <div data-pin-wrap style={{ "--pin-length": "100svh" } as React.CSSProperties}>
      <section
        id="quality"
        data-pin-stage
        className="relative flex min-h-[100svh] flex-col justify-center border-t border-nexr-hairline bg-nexr-panel py-24 lg:py-20 pin:justify-start pin:pb-6 pin:pt-[96px]"
      >
        <div className="mx-auto w-full max-w-page px-inset">
          <SectionHeading held number={s.number} eyebrow={s.eyebrow} title={s.headline} intro={s.intro} />
          <div className="mt-14 pin:mt-8">
            <ProcessTimeline stages={s.stages} pinned closingLine={s.closingLine} />
          </div>
        </div>
      </section>
    </div>
  );
}
