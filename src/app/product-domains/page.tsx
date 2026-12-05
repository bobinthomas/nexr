import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Product Domains", description: "Product Domains at NEXR Optronics.", path: "/product-domains" });

export default function Page() {
  return (
    <main id="main" className="mx-auto max-w-page px-inset pb-24 pt-[152px]">
      <h1 className="type-h1">Product Domains</h1>
    </main>
  );
}
