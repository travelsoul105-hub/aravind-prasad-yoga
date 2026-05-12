import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import FadeIn from "@/components/ui/FadeIn";

export default function OriginStory() {
  return (
    <section className="py-24 lg:py-32 bg-ivory">
      <div className="container-site">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Label column */}
          <div className="lg:col-span-3">
            <FadeIn>
              <p className="section-label">The Story</p>
              {/* Portrait thumbnail */}
              <div className="hidden lg:block mt-8 relative">
                <div className="relative aspect-[3/4] w-full overflow-hidden">
                  <Image
                    src="https://media.assettype.com/theceo/2025-12-22/zknmxv4a/Samyut-Yoga.jpg"
                    alt="Dr. Yogacharya Aravind Prasad — The CEO Magazine"
                    fill
                    className="object-cover object-top"
                    sizes="200px"
                  />
                </div>
                <div className="absolute -bottom-3 -right-3 w-full h-full border border-gold/25 -z-10" />
              </div>
            </FadeIn>
          </div>

          {/* Content column */}
          <div className="lg:col-span-9">
            <FadeIn delay={0.1}>
              <h2 className="font-cormorant text-4xl sm:text-5xl lg:text-6xl font-semibold text-forest leading-tight2 mb-8">
                A Blessing That Sealed a Destiny
              </h2>
            </FadeIn>

            <FadeIn delay={0.2}>
              <p className="font-inter text-base text-charcoal/75 leading-relaxed mb-8 max-w-3xl">
                It was 1992. On a quiet street in Pondicherry, a seven-year-old
                boy named Aravind stood at the gates of the Sri Aurobindo
                Ashram, holding his father&apos;s hand. Before him stood M. P.
                Pundit — revered yogi, secretary to The Mother, keeper of an
                ancient flame. When the sage heard the boy&apos;s name, he
                placed a gentle hand upon his forehead. His touch felt like a
                small ignition.{" "}
                <em>&apos;A Real Prasad,&apos;</em> the sage declared.{" "}
                <em>Prasad:</em> the sacred offering returned from the divine.
                The word carries both a blessing and a prophecy. In that single
                moment, a name became a calling.
              </p>
            </FadeIn>

            {/* Pull quote */}
            <FadeIn delay={0.3}>
              <blockquote className="border-l-2 border-gold pl-8 py-2 mb-10">
                <p className="font-cormorant text-2xl sm:text-3xl italic text-forest leading-relaxed mb-4">
                  &ldquo;Humiliation, failure, and rejection have been my
                  greatest Gurus. They didn&apos;t break me. They distilled me.
                  Every wound became wisdom. Every setback became the very soil
                  from which Samyut grew.&rdquo;
                </p>
                <footer className="font-inter text-sm text-charcoal/60">
                  — Dr. Yogacharya Aravind Prasad
                </footer>
              </blockquote>
            </FadeIn>

            <FadeIn delay={0.4}>
              <Link href="/about" className="btn-secondary inline-flex">
                Read the Full Story <ArrowRight size={14} />
              </Link>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
