import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Niramit } from "next/font/google";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { SITE } from "@/content/site";
import { organizationJsonLd, pageMetadata } from "@/lib/seo";
import { tokens } from "@/lib/tokens";
import { PIN_SCRIPT } from "@/lib/motion-config";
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

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-v2-display",
  display: "swap",
});

const niramit = Niramit({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-v2-body",
  display: "swap",
});

export const viewport: Viewport = { themeColor: tokens.colors.canvas, colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // data-pin is set by PIN_SCRIPT before first paint, so React must not treat it as a mismatch.
    <html
      lang="en-GB"
      className={`${GeistSans.variable} ${GeistMono.variable} ${bricolage.variable} ${niramit.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: PIN_SCRIPT }} />
      </head>
      <body className="bg-nexr-canvas text-nexr-text font-sans antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd()) }} />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
