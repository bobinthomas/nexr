import LenisSync from "@/components/v2/LenisSync";
import V2Header from "@/components/v2/V2Header";
import { V2Footer } from "@/components/v2/V2LowerSections";
import {
  V2ProductDomainsGrid,
  V2ProductsFocusClosing,
  V2ProductsHero,
} from "@/components/v2/products/V2ProductsSections";
import { PRODUCTS_V2 } from "@/content/pages/products";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ ...PRODUCTS_V2.meta, path: "/products" });

export default function ProductsPage() {
  return (
    <div className="v2-theme">
      <LenisSync />
      <V2Header />
      <main id="main">
        <V2ProductsHero />
        <V2ProductDomainsGrid />
        <V2ProductsFocusClosing />
      </main>
      <V2Footer />
    </div>
  );
}
