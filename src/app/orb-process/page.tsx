import type { Metadata } from "next";
import { Instrument_Serif } from "next/font/google";
import OrbProcessShowcase from "@/components/orb-process/OrbProcessShowcase";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Orb Process — Annnimate",
  description: "Interactive 3D fluid shader orb with GSAP orbital navigation.",
};

export default function OrbProcessPage() {
  return <OrbProcessShowcase serifClassName={instrumentSerif.className} />;
}
