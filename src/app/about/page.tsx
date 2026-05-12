import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import AboutTimeline from "@/components/sections/about/AboutTimeline";
import LanguagesSection from "@/components/sections/about/LanguagesSection";
import ClosingCTA from "@/components/sections/home/ClosingCTA";

export const metadata: Metadata = {
  title: "About Dr. Yogacharya Aravind Prasad",
  description:
    "The complete story of Dr. Yogacharya Aravind Prasad — from a sacred blessing in Pondicherry to founding Samyut Yoga and training over 2,000 yoga teachers worldwide.",
  alternates: {
    canonical: "https://aravindprasadyoga.com/about",
  },
  openGraph: {
    title: "About Dr. Yogacharya Aravind Prasad | The Alchemist of Mysore",
    description:
      "The journey from a sacred blessing in Pondicherry to Gurukulam, S-VYASA University, and founding Samyut Yoga.",
    url: "https://aravindprasadyoga.com/about",
  },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        label="The Journey"
        title="About Dr. Yogacharya Aravind Prasad"
        subtitle="The Alchemist of Mysore"
      >
        <p className="font-inter text-base text-charcoal/70 leading-relaxed max-w-2xl mx-auto mt-6">
          Dr. Yogacharya Aravind Prasad is not a yoga teacher who stumbled into
          spirituality. He is a yogi who was consecrated into it — shaped by six
          years inside an ancient Gurukulam, seasoned by S-VYASA University, and
          refined by a decade of teaching across South America, Southeast Asia,
          and India. His is a life lived in the laboratory of the Self, and
          Samyut Yoga is its most luminous offering.
        </p>
      </PageHero>
      <AboutTimeline />
      <LanguagesSection />
      <ClosingCTA />
    </>
  );
}
