"use client";

import Image from "next/image";
import { ExternalLink, ArrowRight } from "lucide-react";
import FadeIn from "@/components/ui/FadeIn";
import Link from "next/link";

const WINSAA_PORTRAIT = "https://winsaa.org/images/thumb/5/57/Yogacharya_Aravind_Prasad.JPG/300px-Yogacharya_Aravind_Prasad.JPG";

const pressItems = [
  {
    publication: "The CEO Magazine",
    type: "Cover Personality",
    date: "Dec 2025",
    headline: "The Alchemist of Mysore",
    detail: "Vol. 11 Special Edition — profiled as a leading voice in integrative yoga and Indic wellness.",
    href: "https://www.theceo.in/industry/healthcare/the-alchemist-of-mysore",
    image: "https://media.assettype.com/theceo/2025-12-22/zknmxv4a/Samyut-Yoga.jpg",
    featured: true,
  },
  {
    publication: "Singapore Review",
    type: "Feature Article",
    date: "Dec 2025",
    headline: "Weaving the Mystical Science for the Modern Mind",
    detail: "An in-depth exploration of his integrated approach to yoga philosophy and its global impact.",
    href: "https://singaporereviewmagazine.com/the-alchemist-of-mysore-how-one-man-is-weaving-the-mystical-science-for-the-modern-mind/",
    image: "https://singaporereviewmagazine.com/wp-content/uploads/2025/12/THE-ALCHEMIST-OF-MYSORE.jpg",
    featured: false,
  },
  {
    publication: "Winsaa",
    type: "Mentor Profile",
    date: "2025",
    headline: "Yogacharya Aravind Prasad — Wiki",
    detail: "Comprehensive profile documenting credentials, lineage, and contributions to global yoga education.",
    href: "https://winsaa.org/wiki/Yogacharya_Aravind_Prasad",
    image: WINSAA_PORTRAIT,
    featured: false,
  },
  {
    publication: "Insights Success",
    type: "Feature",
    date: "2025",
    headline: "Pioneering Integrative Yoga",
    detail: "Recognised for pioneering work integrating ancient yogic wisdom with modern wellness.",
    href: null,
    image: WINSAA_PORTRAIT,
    featured: false,
  },
  {
    publication: "Asia Insights Care",
    type: "Feature Article",
    date: "2025",
    headline: "Yoga Education Across Asia",
    detail: "Recognised for impactful work in yoga education and wellness across the Asian continent.",
    href: null,
    image: WINSAA_PORTRAIT,
    featured: false,
  },
];

export default function PressLogos() {
  return (
    <section className="py-20 lg:py-28 border-t border-ivory-dark bg-ivory">
      <div className="container-site">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          {/* Label column */}
          <div className="lg:col-span-3">
            <FadeIn>
              <p className="section-label mb-4">As Featured In</p>
              <h2 className="font-cormorant text-3xl sm:text-4xl font-semibold text-forest leading-tight2 mb-4">
                A Voice Heard Around the World
              </h2>
              <div className="w-8 h-px bg-gold mb-6" />
              <p className="font-inter text-sm text-charcoal/60 leading-relaxed mb-8">
                From international magazine covers to academic recognition — the press that follows a life fully devoted to yoga.
              </p>
              <Link
                href="/press"
                className="inline-flex items-center gap-2 font-inter text-sm text-terracotta hover:text-charcoal transition-colors"
              >
                View All Press <ArrowRight size={13} />
              </Link>
            </FadeIn>
          </div>

          {/* Cards column */}
          <div className="lg:col-span-9">
            <div className="space-y-3">
              {pressItems.map((item, i) => (
                <FadeIn key={item.publication} delay={i * 0.08}>
                  <div
                    className={`flex items-center gap-5 p-4 border transition-all duration-200 group ${
                      item.featured
                        ? "border-gold/30 bg-charcoal/[0.03]"
                        : "border-ivory-dark bg-ivory hover:border-gold/20"
                    }`}
                  >
                    {/* Thumbnail image */}
                    <div className={`relative shrink-0 w-14 h-14 sm:w-16 sm:h-16 overflow-hidden ${item.featured ? "ring-1 ring-gold/40" : ""}`}>
                      <Image
                        src={item.image}
                        alt={`Dr. Aravind Prasad — ${item.publication}`}
                        fill
                        className="object-cover object-top"
                        sizes="64px"
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        {item.featured && (
                          <span className="font-inter text-[10px] bg-gold text-charcoal px-2 py-0.5 uppercase tracking-wide font-medium">
                            Cover Story
                          </span>
                        )}
                        <span className="font-inter text-[10px] text-charcoal/35 uppercase tracking-widest">
                          {item.type}
                        </span>
                        <span className="font-inter text-[10px] text-charcoal/25">
                          {item.date}
                        </span>
                      </div>
                      <p className="font-cormorant text-xl font-semibold text-forest mb-0.5">
                        {item.publication}
                      </p>
                      <p className="font-cormorant text-base italic text-terracotta mb-1">
                        {item.headline}
                      </p>
                      <p className="font-inter text-xs text-charcoal/55 leading-relaxed line-clamp-1 hidden sm:block">
                        {item.detail}
                      </p>
                    </div>

                    {item.href ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="shrink-0 self-center inline-flex items-center gap-1.5 font-inter text-xs text-terracotta hover:text-charcoal transition-colors whitespace-nowrap"
                      >
                        Read <ExternalLink size={11} />
                      </a>
                    ) : (
                      <span className="shrink-0 self-center font-inter text-xs text-charcoal/20 whitespace-nowrap">
                        Print
                      </span>
                    )}
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
