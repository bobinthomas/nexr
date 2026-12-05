import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { SITE } from "@/content/site";
import { organizationJsonLd, pageMetadata } from "@/lib/seo";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  ...pageMetadata({
    title: "Home",
    description:
      "Specialised electro-optic manufacturing, precision assembly, integration and testing for mission-critical defence applications.",
    path: "/",
  }),
};

export const viewport: Viewport = { themeColor: "#050607", colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body className="bg-nexr-canvas text-nexr-text font-sans antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd()) }} />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
