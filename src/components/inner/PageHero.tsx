import type { ReactNode } from "react";
import Eyebrow from "@/components/ui/Eyebrow";
import Words from "@/components/ui/Words";
import MeasureGrid from "@/components/visuals/MeasureGrid";

type Props = { eyebrow: string; title: string; intro?: string; visual?: ReactNode; children?: ReactNode };

export default function PageHero({ eyebrow, title, intro, visual, children }: Props) {
  return (
    <section className="relative overflow-hidden border-b border-nexr-hairline pb-20 pt-[152px] lg:pb-28 lg:pt-[200px]">
      <MeasureGrid />
      <div className="relative mx-auto grid max-w-page gap-12 px-inset lg:grid-cols-12">
        <div className={visual ? "lg:col-span-7" : "lg:col-span-10"}>
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="type-h1 mt-6 text-nexr-text">
            <Words text={title} />
          </h1>
          {intro ? <p className="type-body-lg mt-8 max-w-[40rem] text-nexr-text-2">{intro}</p> : null}
          {children}
        </div>
        {visual ? <div className="lg:col-span-5">{visual}</div> : null}
      </div>
    </section>
  );
}
