import AboutBeams from "@/components/inner/AboutBeams";
import AtAGlanceSection from "@/components/home/AtAGlanceSection";
import LeadershipGrid from "@/components/inner/LeadershipGrid";
import PageHero from "@/components/inner/PageHero";
import ParentProfiles from "@/components/inner/ParentProfiles";
import CtaBand from "@/components/shared/CtaBand";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { ABOUT } from "@/content/pages/about";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ ...ABOUT.meta, path: "/about" });

export default function AboutPage() {
  const { hero, story, parents, leadership, mission } = ABOUT;
  return (
    <main id="main">
      <PageHero eyebrow={hero.eyebrow} title={hero.title} intro={hero.intro} />

      <section id="joint-venture" className="border-b border-nexr-hairline py-24 lg:py-36">
        <div className="mx-auto grid max-w-page gap-12 px-inset lg:grid-cols-12">
          <SectionHeading className="lg:col-span-6" eyebrow={story.eyebrow} title={story.title} />
          <Reveal className="flex flex-col gap-5 lg:col-span-6 lg:pt-14">
            {story.body.map((b) => (
              <p key={b} className="type-body-lg text-nexr-text-2">
                {b}
              </p>
            ))}
          </Reveal>
          <div className="lg:col-span-12 lg:mt-12">
            <AboutBeams />
          </div>
        </div>
      </section>

      <section id="parents" className="border-b border-nexr-hairline py-24 lg:py-36">
        <div className="mx-auto max-w-page px-inset">
          <SectionHeading eyebrow={parents.eyebrow} title={parents.title} intro={parents.intro} />
          <Reveal className="mt-14">
            <ParentProfiles />
          </Reveal>
        </div>
      </section>

      <section id="leadership" className="border-b border-nexr-hairline py-24 lg:py-36">
        <div className="mx-auto max-w-page px-inset">
          <SectionHeading eyebrow={leadership.eyebrow} title={leadership.title} intro={leadership.intro} />
          <Reveal className="mt-14">
            <LeadershipGrid leaders={leadership.leaders} />
          </Reveal>
        </div>
      </section>

      <AtAGlanceSection id="about-at-a-glance" />

      <section id="mission" className="py-24 lg:py-36">
        <div className="mx-auto grid max-w-page gap-12 px-inset lg:grid-cols-12">
          <SectionHeading className="lg:col-span-6" eyebrow={mission.eyebrow} title={mission.title} />
          <Reveal className="flex flex-col gap-5 lg:col-span-6 lg:pt-14">
            {mission.body.map((b) => (
              <p key={b} className="type-body-lg text-nexr-text-2">
                {b}
              </p>
            ))}
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </main>
  );
}
