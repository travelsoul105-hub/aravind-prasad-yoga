import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import FadeIn from "@/components/ui/FadeIn";
import ClosingCTA from "@/components/sections/home/ClosingCTA";

export const metadata: Metadata = {
  title: "Work With Me | Yoga Teacher Training, Retreats & Corporate Wellness",
  description:
    "Begin your journey with Dr. Yogacharya Aravind Prasad. 200-Hour YTT, Advanced Teacher Training, Retreats, International Collaborations, and Corporate Wellness.",
  alternates: {
    canonical: "https://aravindprasadyoga.com/work-with-me",
  },
  openGraph: {
    title: "Work With Me | Dr. Yogacharya Aravind Prasad",
    description:
      "Yoga Teacher Training, Advanced Programs, Retreats, and Corporate Wellness with Dr. Aravind Prasad.",
    url: "https://aravindprasadyoga.com/work-with-me",
  },
};

const teacherOfferings = [
  "200-Hour Yoga Alliance USA Accredited Teacher Training (Hatha & Ashtanga)",
  "Advanced Teacher Training — Vedanta, Tantra & Raja Yoga",
  "Vedanta Philosophy Workshops & Retreats",
  "Pranayama & Breathwork Intensives",
  "Curated Retreats (Kashmir, Mysore, Mumbai, South Goa, International)",
];

const corporateOfferings = [
  "Indic Wisdom for Modern Leaders & Entrepreneurs",
  "Stress Transformation Through Yogic Science",
  "Conscious Leadership Workshops",
  "Mindfulness & Productivity Programs Rooted in Ancient Science",
  "Customised Half-Day & Full-Day Intensives",
];

export default function WorkWithMePage() {
  return (
    <>
      <PageHero
        label="Where to Begin"
        title="Where Would You Like to Begin?"
        subtitle="The path is waiting"
      >
        <p className="font-inter text-base text-charcoal/70 leading-relaxed max-w-2xl mx-auto mt-6">
          Whether you are a yoga teacher seeking depth, a wellness professional
          seeking authenticity, an institution seeking expertise, or a
          corporation seeking transformation — there is a path here that was
          made for you.
        </p>
      </PageHero>

      <section className="py-20 lg:py-28 bg-ivory">
        <div className="container-site space-y-20">
          {/* For Yoga Teachers */}
          <FadeIn>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
              <div className="lg:col-span-4">
                <p className="section-label mb-4">For Seekers & Teachers</p>
                <h2 className="font-cormorant text-4xl sm:text-5xl font-semibold text-forest leading-tight2 mb-4">
                  Yoga Teachers & Aspiring Teachers
                </h2>
                <div className="w-8 h-px bg-gold mb-4" />
                <p className="font-inter text-sm text-charcoal/60 leading-relaxed">
                  From foundational 200-Hour certifications to advanced
                  philosophy immersions — programs that give you not just a
                  certificate, but a living understanding.
                </p>
              </div>
              <div className="lg:col-span-8">
                <ul className="space-y-4 mb-8">
                  {teacherOfferings.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-4 py-4 border-b border-ivory-dark last:border-0"
                    >
                      <span className="w-2 h-2 rounded-full bg-gold mt-2 shrink-0" />
                      <span className="font-inter text-base text-charcoal/75">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
                <a
                  href="https://samyutyoga.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary inline-flex"
                >
                  Explore Samyut Yoga <ExternalLink size={14} />
                </a>
              </div>
            </div>
          </FadeIn>

          {/* For International Institutes */}
          <FadeIn>
            <div className="bg-ivory-dark p-8 lg:p-12">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                <div>
                  <p className="section-label mb-4">
                    For International Institutions
                  </p>
                  <h2 className="font-cormorant text-4xl font-semibold text-forest leading-tight2 mb-4">
                    Guest Teaching & Global Collaborations
                  </h2>
                  <div className="w-8 h-px bg-gold mb-5" />
                  <p className="font-inter text-sm text-charcoal/60 leading-relaxed">
                    Dr. Aravind Prasad is available for guest teaching
                    engagements, intensive workshops, and collaborative programs
                    with yoga institutes worldwide. His rare combination of
                    traditional Gurukulam training, academic credentials, and
                    15+ years of international teaching makes him a sought-after
                    voice in the global yoga community.
                  </p>
                </div>
                <div className="flex flex-col gap-4">
                  {[
                    "Guest Teaching Intensives",
                    "Collaborative Teacher Training Programs",
                    "Yoga Philosophy Masterclasses",
                    "International Retreat Facilitation",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-3 bg-ivory px-5 py-3"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-terracotta shrink-0" />
                      <span className="font-inter text-sm text-charcoal/75">
                        {item}
                      </span>
                    </div>
                  ))}
                  <Link href="/contact" className="btn-secondary mt-2">
                    Connect With Dr. Aravind Prasad <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </div>
          </FadeIn>

          {/* Corporate Wellness */}
          <FadeIn>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
              <div className="lg:col-span-4">
                <p className="section-label mb-4">For Organizations</p>
                <h2 className="font-cormorant text-4xl sm:text-5xl font-semibold text-forest leading-tight2 mb-4">
                  Corporate Wellness
                </h2>
                <div className="w-8 h-px bg-gold mb-4" />
                <p className="font-inter text-sm text-charcoal/60 leading-relaxed">
                  The corporate world is full of high performers who are
                  simultaneously exhausted, anxious, and deeply unfulfilled.
                  Ancient Indic wisdom has been solving this problem for
                  millennia. It is time to bring it to the boardroom.
                </p>
              </div>
              <div className="lg:col-span-8">
                <ul className="space-y-4 mb-8">
                  {corporateOfferings.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-4 py-4 border-b border-ivory-dark last:border-0"
                    >
                      <span className="w-2 h-2 rounded-full bg-terracotta mt-2 shrink-0" />
                      <span className="font-inter text-base text-charcoal/75">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
                <Link href="/contact" className="btn-secondary inline-flex">
                  Enquire About Corporate Programs <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      <ClosingCTA />
    </>
  );
}
