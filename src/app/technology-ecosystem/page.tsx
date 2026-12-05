import { EcosystemBeam } from "@/components/home/EcosystemSection";
import PageHero from "@/components/inner/PageHero";
import CtaBand from "@/components/shared/CtaBand";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { ECOSYSTEM } from "@/content/pages/ecosystem";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ ...ECOSYSTEM.meta, path: "/technology-ecosystem" });

export default function EcosystemPage() {
  const { hero, stages, working } = ECOSYSTEM;
  return (
    <main id="main">
      <PageHero eyebrow={hero.eyebrow} title={hero.title} intro={hero.intro}>
        <p className="type-body mt-5 max-w-[40rem] text-nexr-text-2">{hero.body}</p>
      </PageHero>

      <section id="stages" className="border-b border-nexr-hairline py-24 lg:py-36">
        <div className="mx-auto max-w-page px-inset">
          <SectionHeading eyebrow={stages.eyebrow} title={stages.title} />
          <div className="mt-16 lg:mt-20">
            <EcosystemBeam stages={stages.items} />
          </div>
        </div>
      </section>

      <section id="working-together" className="py-24 lg:py-36">
        <div className="mx-auto max-w-page px-inset">
          <SectionHeading eyebrow={working.eyebrow} title={working.title} />
          <Reveal as="ol" className="mt-14 grid gap-px bg-nexr-hairline sm:grid-cols-2 lg:grid-cols-4">
            {working.steps.map((s) => (
              <li key={s.title} className="flex flex-col bg-nexr-canvas p-6 lg:p-8">
                <span className="type-eyebrow text-nexr-muted">{s.number}</span>
                <h3 className="type-h3 mt-8 text-nexr-text">{s.title}</h3>
                <p className="type-small mt-3 text-nexr-text-2">{s.body}</p>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </main>
  );
}
