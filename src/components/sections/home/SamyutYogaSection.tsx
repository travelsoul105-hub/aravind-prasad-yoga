import { CheckCircle, ExternalLink } from "lucide-react";
import FadeIn from "@/components/ui/FadeIn";

const offerings = [
  "200-Hour Yoga Alliance USA Accredited Teacher Training (Hatha & Ashtanga)",
  "Advanced Yoga Philosophy & Vedanta Programs",
  "Yogic Breathwork and Pranayama Intensives",
  "Curated Retreats (Kashmir, Mysore, Mumbai, South Goa, International)",
  "Corporate Wellness Workshops",
  "One-on-One Yogic Lifestyle Mentoring",
  "Online Programs for International Students",
];

export default function SamyutYogaSection() {
  return (
    <section className="py-24 lg:py-32 bg-ivory">
      <div className="container-site">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Label */}
          <div className="lg:col-span-3">
            <FadeIn>
              <p className="section-label">The School</p>
            </FadeIn>
          </div>

          {/* Content */}
          <div className="lg:col-span-9">
            <FadeIn delay={0.1}>
              <h2 className="font-cormorant text-4xl sm:text-5xl lg:text-6xl font-semibold text-forest leading-tight2 mb-2">
                SAMYUT
              </h2>
              <p className="font-cormorant text-2xl italic text-terracotta mb-6">
                Well Unified. Well Integrated. Well Illumined.
              </p>
            </FadeIn>

            <FadeIn delay={0.2}>
              <p className="font-cormorant text-lg text-charcoal/70 italic mb-2">
                Scientific And Mystical Yoga for Universal Transformation.
              </p>
              <p className="font-inter text-base text-charcoal/70 leading-relaxed mb-10 max-w-2xl">
                In a world that sells fragments, Samyut Yoga dares to offer the
                whole tapestry. Because genuine transformation does not come
                from one thread. It comes from weaving the fragments into one
                fabric.
              </p>
            </FadeIn>

            <FadeIn delay={0.25}>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-10">
                {offerings.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle
                      size={16}
                      className="text-gold mt-0.5 flex-shrink-0"
                    />
                    <span className="font-inter text-sm text-charcoal/75">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </FadeIn>

            <FadeIn delay={0.35}>
              <a
                href="https://samyutyoga.com"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary inline-flex"
              >
                Explore Samyut Yoga <ExternalLink size={14} />
              </a>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
