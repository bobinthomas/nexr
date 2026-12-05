import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Facility", description: "Facility at NEXR Optronics.", path: "/facility" });

export default function Page() {
  return (
    <main id="main" className="mx-auto max-w-page px-inset pb-24 pt-[152px]">
      <h1 className="type-h1">Facility</h1>
    </main>
  );
}
