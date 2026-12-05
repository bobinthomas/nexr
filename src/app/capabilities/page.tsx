import PageHero from "@/components/inner/PageHero";
import CtaBand from "@/components/shared/CtaBand";
import ProcessTimeline from "@/components/shared/ProcessTimeline";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import CornerTicks from "@/components/visuals/CornerTicks";
import { CAPABILITIES } from "@/content/pages/capabilities";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ ...CAPABILITIES.meta, path: "/capabilities" });

export default function CapabilitiesPage() {
  const { hero, items, model, process } = CAPABILITIES;
  return (
    <main id="main">
      <PageHero eyebrow={hero.eyebrow} title={hero.title} intro={hero.intro} />

      <section id="core-capabilities" aria-label="Core capabilities" className="border-b border-nexr-hairline">
        <ol className="mx-auto max-w-page px-inset">
          {items.map((c) => (
            <li key={c.title} data-capability-detail className="grid gap-8 border-b border-nexr-hairline py-16 last:border-b-0 lg:grid-cols-12 lg:py-24">
              <div className="lg:col-span-5">
                <span className="type-eyebrow text-nexr-muted">{c.number}</span>
                <h2 className="type-h2 mt-4 text-nexr-text">{c.title}</h2>
              </div>
              <Reveal className="flex flex-col gap-5 lg:col-span-4">
                <p className="type-body-lg text-nexr-text">{c.body}</p>
                <p className="type-body text-nexr-text-2">{c.detail}</p>
              </Reveal>
              <Reveal as="ul" delay={120} className="relative flex flex-col self-start bg-nexr-panel p-6 lg:col-span-3">
                <CornerTicks />
                {c.list.map((l) => (
                  <li key={l} className="type-small border-b border-nexr-hairline py-3 text-nexr-text-2 last:border-b-0">
                    {l}
                  </li>
                ))}
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      <section id="build-to-print" className="border-b border-nexr-hairline py-24 lg:py-36">
        <div className="mx-auto grid max-w-page gap-12 px-inset lg:grid-cols-12">
          <SectionHeading className="lg:col-span-6" eyebrow={model.eyebrow} title={model.title} />
          <Reveal className="flex flex-col gap-5 lg:col-span-6 lg:pt-14">
            {model.body.map((b) => (
              <p key={b} className="type-body-lg text-nexr-text-2">
                {b}
              </p>
            ))}
          </Reveal>
        </div>
      </section>

      <section id="process" className="bg-nexr-panel py-24 lg:py-36">
        <div className="mx-auto max-w-page px-inset">
          <SectionHeading eyebrow={process.eyebrow} title={process.title} intro={process.intro} />
          <div className="mt-16">
            <ProcessTimeline stages={process.stages} closingLine={process.closingLine} />
          </div>
        </div>
      </section>

      <CtaBand />
    </main>
  );
}
