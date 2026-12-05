import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";

export const metadata: Metadata = {
  title: "NEXR Optronics | Advanced Electro-Optic Systems",
  description:
    "Specialised electro-optic manufacturing, precision assembly, integration and testing for mission-critical defence applications.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body className="bg-nexr-canvas text-nexr-text font-sans antialiased">{children}</body>
    </html>
  );
}
