import AnchorNav from "@/components/inner/AnchorNav";
import DrawnDomainArt from "@/components/inner/DrawnDomainArt";
import PageHero from "@/components/inner/PageHero";
import CtaBand from "@/components/shared/CtaBand";
import Reveal from "@/components/ui/Reveal";
import Words from "@/components/ui/Words";
import CornerTicks from "@/components/visuals/CornerTicks";
import { PRODUCT_DOMAINS } from "@/content/pages/product-domains";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ ...PRODUCT_DOMAINS.meta, path: "/product-domains" });

const LABELS: Record<string, string> = {
  "weapon-mounted-eo": "Weapon-Mounted EO",
  "night-vision": "Night Vision",
  "laser-systems": "Laser Systems",
  surveillance: "Surveillance",
  "airborne-payloads": "Airborne Payloads",
};

export default function ProductDomainsPage() {
  const { hero, domains } = PRODUCT_DOMAINS;
  return (
    <main id="main">
      <PageHero eyebrow={hero.eyebrow} title={hero.title} intro={hero.intro}>
        <p className="type-small mt-8 w-fit border border-nexr-hairline px-4 py-3 font-mono text-nexr-text">{hero.note}</p>
      </PageHero>
      <AnchorNav items={domains.map((d) => ({ id: d.slug, label: LABELS[d.slug] }))} />

      {domains.map((d, i) => (
        <section key={d.slug} id={d.slug} className="scroll-mt-[152px] border-b border-nexr-hairline py-20 lg:py-32">
          <div className="mx-auto grid max-w-page items-center gap-10 px-inset lg:grid-cols-12">
            <div className={`relative bg-nexr-panel p-6 lg:col-span-6 lg:p-10 ${i % 2 ? "lg:order-2" : ""}`}>
              <CornerTicks />
              <DrawnDomainArt slug={d.slug} className="aspect-[4/3] w-full" />
            </div>
            <Reveal className={`lg:col-span-5 ${i % 2 ? "lg:order-1 lg:col-start-1" : "lg:col-start-8"}`}>
              <span className="type-eyebrow text-nexr-muted">{d.number}</span>
              <h2 className="type-h2 mt-4 text-nexr-text">
                <Words text={d.title} />
              </h2>
              <p className="type-body-lg mt-6 text-nexr-text">{d.body}</p>
              <p className="type-body mt-4 text-nexr-text-2">{d.context}</p>
            </Reveal>
          </div>
        </section>
      ))}

      <CtaBand />
    </main>
  );
}
