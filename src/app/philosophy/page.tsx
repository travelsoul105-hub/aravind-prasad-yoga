import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import PhilosophyDeepDive from "@/components/sections/philosophy/PhilosophyDeepDive";
import ClosingCTA from "@/components/sections/home/ClosingCTA";

export const metadata: Metadata = {
  title: "Philosophy | Vedanta, Tantra & Raja Yoga",
  description:
    "Three ancient rivers, one luminous current. Dr. Aravind Prasad's integrated philosophy of Vedanta, Tantra, and Raja Yoga — the complete science of living.",
  alternates: {
    canonical: "https://aravindprasadyoga.com/philosophy",
  },
  openGraph: {
    title:
      "Philosophy — Three Ancient Rivers, One Luminous Current | Dr. Aravind Prasad",
    description:
      "Vedanta, Tantra, and Raja Yoga — the three pillars of Samyut Yoga explained in depth.",
    url: "https://aravindprasadyoga.com/philosophy",
  },
};

export default function PhilosophyPage() {
  return (
    <>
      <PageHero
        label="The Philosophy"
        title="Three Ancient Rivers. One Luminous Current."
        subtitle="Vedanta · Tantra · Raja Yoga"
      >
        <p className="font-inter text-base text-charcoal/70 leading-relaxed max-w-2xl mx-auto mt-6">
          Samyut Yoga draws from three unbroken rivers of Indic wisdom — each
          one addressing a dimension of the human experience that the others
          cannot reach alone.
        </p>
      </PageHero>
      <PhilosophyDeepDive />
      <ClosingCTA />
    </>
  );
}
