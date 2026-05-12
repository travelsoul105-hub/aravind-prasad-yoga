import type { Metadata } from "next";
import HeroSection from "@/components/sections/home/HeroSection";
import StatStrip from "@/components/sections/home/StatStrip";
import OriginStory from "@/components/sections/home/OriginStory";
import ThreePillars from "@/components/sections/home/ThreePillars";
import SamyutYogaSection from "@/components/sections/home/SamyutYogaSection";
import PressLogos from "@/components/sections/home/PressLogos";
import Testimonials from "@/components/sections/home/Testimonials";
import ClosingCTA from "@/components/sections/home/ClosingCTA";

export const metadata: Metadata = {
  title:
    "Dr. Yogacharya Aravind Prasad | The Alchemist of Mysore | Samyut Yoga",
  description:
    "Dr. Yogacharya Aravind Prasad — E-RYT 500 Yoga Teacher, Founder of Samyut Yoga, Mysore. Teaching the integrated science of Vedanta, Tantra & Raja Yoga to 2000+ teachers across 80 countries.",
  alternates: {
    canonical: "https://aravindprasadyoga.com",
  },
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatStrip />
      <OriginStory />
      <ThreePillars />
      <SamyutYogaSection />
      <PressLogos />
      <Testimonials />
      <ClosingCTA />
    </>
  );
}
