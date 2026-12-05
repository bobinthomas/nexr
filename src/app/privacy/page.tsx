import SectionHeading from "@/components/ui/SectionHeading";
import TextOrPlaceholder from "@/components/ui/TextOrPlaceholder";
import { PRIVACY } from "@/content/pages/privacy";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: PRIVACY.title, description: PRIVACY.description, path: "/privacy" });

export default function PrivacyPage() {
  return (
    <main id="main" className="mx-auto max-w-page px-inset pb-24 pt-[152px]">
      <SectionHeading as="h1" eyebrow="Legal" title={PRIVACY.title} />
      <p className="type-small mt-6 font-mono text-nexr-muted">{PRIVACY.draftNote}</p>
      <div className="mt-16 flex max-w-[44rem] flex-col gap-12">
        {PRIVACY.sections.map((s) => (
          <section key={s.heading}>
            <h2 className="type-h3">{s.heading}</h2>
            {s.body.map((b, i) => (
              <p key={i} className="type-body mt-4 text-nexr-text-2">
                <TextOrPlaceholder value={b} />
              </p>
            ))}
          </section>
        ))}
      </div>
    </main>
  );
}
