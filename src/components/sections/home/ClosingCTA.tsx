import Link from "next/link";
import { ExternalLink, ArrowRight } from "lucide-react";
import FadeIn from "@/components/ui/FadeIn";

export default function ClosingCTA() {
  return (
    <section className="py-24 lg:py-32 bg-forest text-ivory">
      <div className="container-site text-center max-w-3xl mx-auto">
        <FadeIn>
          <p className="section-label text-ivory/50 mb-6">Begin Here</p>
          <h2 className="font-cormorant text-4xl sm:text-5xl lg:text-6xl font-semibold leading-tight2 mb-6">
            Your Fragments Are Not the Problem.
            <br className="hidden sm:block" />
            <span className="text-gold"> The Missing Thread Is.</span>
          </h2>
        </FadeIn>
        <FadeIn delay={0.15}>
          <p className="font-inter text-base text-ivory/70 leading-relaxed mb-10">
            You were never meant to live as a collection of disconnected parts —
            a stressed body here, a searching mind there, a soul that shows up
            only on holiday. The thread is waiting.
          </p>
        </FadeIn>
        <FadeIn delay={0.25}>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://samyutyoga.com"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary-light"
            >
              Explore Samyut Yoga <ExternalLink size={14} />
            </a>
            <Link href="/contact" className="btn-secondary-light">
              Connect With Dr. Aravind Prasad <ArrowRight size={14} />
            </Link>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
