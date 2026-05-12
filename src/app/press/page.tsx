import type { Metadata } from "next";
import { ExternalLink, BookOpen } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import FadeIn from "@/components/ui/FadeIn";
import ClosingCTA from "@/components/sections/home/ClosingCTA";

export const metadata: Metadata = {
  title: "Press & Media | Features & Credentials",
  description:
    "Dr. Yogacharya Aravind Prasad — as featured in The CEO Magazine, Singapore Review Magazine, Insights Success, and more. Media kit and credentials.",
  alternates: {
    canonical: "https://aravindprasadyoga.com/press",
  },
  openGraph: {
    title: "Press & Media | Dr. Yogacharya Aravind Prasad",
    description:
      "Media features, credentials, and press information for Dr. Yogacharya Aravind Prasad — The Alchemist of Mysore.",
    url: "https://aravindprasadyoga.com/press",
  },
};

const pressFeatures = [
  {
    publication: "The CEO Magazine",
    type: "Cover Personality",
    date: "December 2025",
    headline: "The Alchemist of Mysore",
    description:
      "Cover feature in Vol. 11 Special Edition — Dr. Aravind Prasad is profiled as a leading voice in integrative yoga and Indic wellness.",
    href: "https://www.theceo.in/industry/healthcare/the-alchemist-of-mysore",
    featured: true,
  },
  {
    publication: "Singapore Review Magazine",
    type: "Feature Article",
    date: "December 2025",
    headline:
      "How One Man is Weaving the Mystical Science for the Modern Mind",
    description:
      "An in-depth feature exploring Dr. Aravind Prasad's integrated approach to yoga philosophy and its global impact.",
    href: "https://singaporereviewmagazine.com/the-alchemist-of-mysore-how-one-man-is-weaving-the-mystical-science-for-the-modern-mind/",
  },
  {
    publication: "Winsaa",
    type: "Yoga & Wellness Mentor Profile",
    date: "2025",
    headline: "Yogacharya Aravind Prasad — Winsaa Wiki",
    description:
      "Comprehensive profile on the Winsaa Wiki, documenting his credentials, lineage, and contributions to global yoga education.",
    href: "https://winsaa.org/wiki/Yogacharya_Aravind_Prasad",
  },
  {
    publication: "Insights Success",
    type: "Feature",
    date: "2025",
    headline: "Insights Success Magazine Feature",
    description:
      "Featured in Insights Success Magazine for his pioneering work in integrating ancient yogic wisdom with modern wellness.",
    href: "#",
  },
  {
    publication: "Asia Insights Care",
    type: "Feature Article",
    date: "2025",
    headline: "Asia Insights Care Feature",
    description:
      "Recognized by Asia Insights Care for his impactful work in yoga education and wellness across Asia.",
    href: "#",
  },
];

const credentials = [
  {
    icon: "🎓",
    title: "Honorary Doctorate in Yoga Philosophy",
    detail: "Washington Digital University, January 2025",
  },
  {
    icon: "🏅",
    title: "E-RYT 500 & YACEP",
    detail: "Yoga Alliance USA — highest international credentials",
  },
  {
    icon: "🔬",
    title: "Pioneering Research",
    detail:
      "Gayatri Mantra neurophysiology & Yogic Personality Analysis, S-VYASA University",
  },
  {
    icon: "🌍",
    title: "HOD Indian Culture",
    detail: "Guyana, South America · 2009–2012",
  },
  {
    icon: "📜",
    title: "Traditional Lineage",
    detail: "6 years, Veda Vijnana Gurukulam, Bangalore",
  },
  {
    icon: "📰",
    title: "The CEO Magazine Cover",
    detail: '"The Alchemist of Mysore" · Vol. 11, Special Edition, Dec 2025',
  },
];

export default function PressPage() {
  return (
    <>
      <PageHero
        label="Press & Media"
        title="A Voice from Mysore, Heard Around the World"
      >
        <p className="font-inter text-base text-charcoal/70 leading-relaxed max-w-2xl mx-auto mt-6">
          From cover features in international magazines to academic research
          and traditional credentials — the recognition that follows a life
          fully devoted to yoga.
        </p>
      </PageHero>

      {/* Press Features */}
      <section className="py-20 lg:py-28 bg-ivory">
        <div className="container-site">
          <FadeIn>
            <p className="section-label mb-10">Featured Articles</p>
          </FadeIn>
          <div className="space-y-4">
            {pressFeatures.map((feature, i) => (
              <FadeIn key={i} delay={i * 0.08}>
                <div
                  className={`group p-6 lg:p-8 border transition-all duration-200 hover:border-gold/40 ${
                    feature.featured
                      ? "border-gold/30 bg-charcoal/5"
                      : "border-ivory-dark bg-ivory"
                  }`}
                >
                  <div className="flex gap-5 sm:gap-6 items-start">
                    {/* Publication thumbnail */}
                    <div className={`shrink-0 w-16 h-20 sm:w-20 sm:h-24 flex flex-col items-center justify-center gap-1.5 ${feature.featured ? "bg-gold/10 border border-gold/30" : "bg-ivory-dark"}`}>
                      <BookOpen size={18} className={feature.featured ? "text-gold" : "text-charcoal/30"} />
                      <span className={`font-cormorant text-lg font-semibold leading-none text-center px-1 ${feature.featured ? "text-charcoal/70" : "text-charcoal/40"}`}>
                        {feature.publication.charAt(0)}
                      </span>
                    </div>

                    <div className="flex-1 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex flex-wrap items-center gap-3 mb-3">
                          {feature.featured && (
                            <span className="font-inter text-xs bg-gold text-charcoal px-2.5 py-1 uppercase tracking-wide font-medium">
                              Cover Story
                            </span>
                          )}
                          <span className="font-inter text-xs text-charcoal/40 uppercase tracking-wide">
                            {feature.type}
                          </span>
                          <span className="font-inter text-xs text-charcoal/30">
                            {feature.date}
                          </span>
                        </div>
                        <h3 className="font-cormorant text-2xl sm:text-3xl font-semibold text-forest mb-1">
                          {feature.publication}
                        </h3>
                        <p className="font-cormorant text-lg italic text-terracotta mb-3">
                          {feature.headline}
                        </p>
                        <p className="font-inter text-sm text-charcoal/60 leading-relaxed max-w-2xl">
                          {feature.description}
                        </p>
                      </div>
                      {feature.href !== "#" && (
                        <a
                          href={feature.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="shrink-0 inline-flex items-center gap-2 font-inter text-sm text-terracotta hover:text-charcoal transition-colors"
                        >
                          Read Article <ExternalLink size={13} />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section className="py-16 lg:py-20 bg-ivory-dark">
        <div className="container-site">
          <FadeIn>
            <p className="section-label mb-10 text-center">
              Credentials & Recognition
            </p>
          </FadeIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {credentials.map((cred, i) => (
              <FadeIn key={i} delay={i * 0.07}>
                <div className="bg-ivory p-6 h-full">
                  <div className="text-2xl mb-4">{cred.icon}</div>
                  <div className="w-8 h-px bg-gold mb-4" />
                  <h4 className="font-cormorant text-xl font-semibold text-forest mb-2">
                    {cred.title}
                  </h4>
                  <p className="font-inter text-xs text-charcoal/50">
                    {cred.detail}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <ClosingCTA />
    </>
  );
}
