import PageHero from "@/components/inner/PageHero";
import PartnerForm from "@/components/partner/PartnerForm";
import TextOrPlaceholder from "@/components/ui/TextOrPlaceholder";
import Eyebrow from "@/components/ui/Eyebrow";
import { CONTACT, SITE } from "@/content/site";
import { PARTNER } from "@/content/pages/partner";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ ...PARTNER.meta, path: "/partner" });

export default function PartnerPage() {
  const { hero, form, contact } = PARTNER;
  return (
    <main id="main">
      <PageHero eyebrow={hero.eyebrow} title={hero.title} intro={hero.intro} />
      <section id="enquiry" className="py-20 lg:py-28">
        <div className="mx-auto grid max-w-page gap-16 px-inset lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h2 className="type-h3 text-nexr-text">{form.heading}</h2>
            <div className="relative mt-10">
              <PartnerForm />
            </div>
          </div>
          <aside aria-labelledby="contact-heading" className="lg:col-span-4">
            <h2 id="contact-heading">
              <Eyebrow>{contact.heading}</Eyebrow>
            </h2>
            <address className="type-body mt-6 flex flex-col gap-3 not-italic text-nexr-text-2">
              <span className="text-nexr-text">{SITE.name}</span>
              <span>{SITE.location}</span>
              <TextOrPlaceholder value={CONTACT.address} />
              <TextOrPlaceholder value={CONTACT.email} />
              <TextOrPlaceholder value={CONTACT.phone} />
            </address>
          </aside>
        </div>
      </section>
    </main>
  );
}
