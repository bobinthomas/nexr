import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "About", description: "About at NEXR Optronics.", path: "/about" });

export default function Page() {
  return (
    <main id="main" className="mx-auto max-w-page px-inset pb-24 pt-[152px]">
      <h1 className="type-h1">About</h1>
    </main>
  );
}
